import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function installBrowserAudioMocks({ speaking = false, pending = false, includeSpeech = true } = {}) {
  const createdUrls = [];
  const revokedUrls = [];
  const audioInstances = [];
  const cancelCalls = [];
  const speakCalls = [];
  const listeners = new Map();
  let getVoicesCalls = 0;

  let activeVoices = [
    { name: 'English US', lang: 'en-US' },
    { name: 'Microsoft Xiaoxiao', lang: 'zh-CN' },
  ];

  class MockAudio {
    constructor() {
      this.src = '';
      this.preload = '';
      this.currentTime = 0;
      this.playbackRate = 1.0;
      this.preservesPitch = false;
      this.webkitPreservesPitch = false;
      this.mozPreservesPitch = false;
      this.paused = true;
      this.onended = null;
      this.onerror = null;
      this.playCalls = 0;
      audioInstances.push(this);
    }
    pause() {
      this.paused = true;
    }
    async play() {
      this.paused = false;
      this.playCalls += 1;
      if (this.onended) this.onended();
    }
  }

  class MockUtterance {
    constructor(text) {
      this.text = text;
      this.lang = '';
      this.rate = 1.0;
      this.voice = null;
      this.onstart = null;
      this.onend = null;
      this.onerror = null;
    }
  }

  const speechSynthesis = includeSpeech
    ? {
        speaking,
        pending,
        getVoices() {
          getVoicesCalls += 1;
          return activeVoices;
        },
        addEventListener(evt, fn) {
          listeners.set(evt, fn);
        },
        cancel() {
          cancelCalls.push(Date.now());
          this.speaking = false;
          this.pending = false;
        },
        speak(u) {
          speakCalls.push({ text: u.text, rate: u.rate, voice: u.voice?.name || null });
          u.onstart?.();
          u.onend?.();
        },
      }
    : undefined;

  let blobCounter = 0;
  const origCreateObjectURL = globalThis.URL?.createObjectURL;
  const origRevokeObjectURL = globalThis.URL?.revokeObjectURL;

  globalThis.URL.createObjectURL = () => {
    blobCounter += 1;
    const url = `blob:https://www.hanzigo.io.vn/${blobCounter}`;
    createdUrls.push(url);
    return url;
  };
  globalThis.URL.revokeObjectURL = (url) => {
    revokedUrls.push(url);
  };

  globalThis.window = {
    Audio: MockAudio,
    localStorage: { getItem: () => null, setItem: () => {} },
    speechSynthesis,
    SpeechSynthesisUtterance: includeSpeech ? MockUtterance : undefined,
  };
  globalThis.Audio = MockAudio;
  globalThis.speechSynthesis = speechSynthesis;
  globalThis.SpeechSynthesisUtterance = includeSpeech ? MockUtterance : undefined;
  Object.defineProperty(globalThis, 'navigator', {
    value: { onLine: true },
    configurable: true,
    writable: true,
  });

  return {
    createdUrls,
    revokedUrls,
    audioInstances,
    cancelCalls,
    speakCalls,
    getGetVoicesCalls: () => getVoicesCalls,
    setVoices: (next) => {
      activeVoices = next;
    },
    triggerVoicesChanged: () => {
      const fn = listeners.get('voiceschanged');
      if (fn) fn();
    },
    restoreUrlApi: () => {
      if (origCreateObjectURL) globalThis.URL.createObjectURL = origCreateObjectURL;
      else delete globalThis.URL.createObjectURL;
      if (origRevokeObjectURL) globalThis.URL.revokeObjectURL = origRevokeObjectURL;
      else delete globalThis.URL.revokeObjectURL;
    },
  };
}

test('Scenario 1: LRU Blob Cache reuses cached URL (1 fetch) and revokes oldest entry past 80 items', async () => {
  const mocks = installBrowserAudioMocks();
  try {
    const mod = await import('../src/services/ttsAudioService.js');
    mod.resetAudioEngineForTesting();

    let fetchCount = 0;
    const mockFetch = async () => {
      fetchCount += 1;
      return {
        ok: true,
        async blob() {
          return new Blob(['mp3-data'], { type: 'audio/mpeg' });
        },
      };
    };

    const url0 = 'https://cdn.example.supabase.co/storage/v1/object/public/hsk-audio/v1/female/aa/0.mp3';
    const r1 = await mod.playCdnAudioUrl(url0, { rate: 1.0, fetchImpl: mockFetch });
    const r2 = await mod.playCdnAudioUrl(url0, { rate: 1.25, fetchImpl: mockFetch });

    assert.equal(r1.ok, true);
    assert.equal(r2.ok, true);
    assert.equal(fetchCount, 1, 'Replay of preloaded/cached CDN URL must hit Blob cache (0 extra fetches)');

    for (let i = 1; i <= 80; i += 1) {
      const nextUrl = `https://cdn.example.supabase.co/storage/v1/object/public/hsk-audio/v1/female/aa/${i}.mp3`;
      await mod.preloadAudioUrl(nextUrl, { fetchImpl: mockFetch });
    }

    const stats = mod.getAudioBlobCacheStats();
    assert.equal(stats.size, 80, 'Blob LRU cache size must be capped at 80');
    assert.ok(mocks.revokedUrls.length >= 1, 'Evicting oldest blob entry must call URL.revokeObjectURL');
    assert.equal(mocks.revokedUrls[0], mocks.createdUrls[0]);
  } finally {
    mocks.restoreUrlApi();
  }
});

test('Scenario 2: In-Flight Deduplication merges concurrent preload/play requests into 1 network fetch', async () => {
  const mocks = installBrowserAudioMocks();
  try {
    const mod = await import('../src/services/ttsAudioService.js');
    mod.resetAudioEngineForTesting();

    let fetchCount = 0;
    let release;
    const slowFetch = () => {
      fetchCount += 1;
      return new Promise((resolve) => {
        release = () =>
          resolve({
            ok: true,
            async blob() {
              return new Blob(['mp3'], { type: 'audio/mpeg' });
            },
          });
      });
    };

    const targetUrl = 'https://cdn.example.supabase.co/storage/v1/object/public/hsk-audio/v1/female/bb/dedup.mp3';
    const pPreload = mod.preloadAudioUrl(targetUrl, { fetchImpl: slowFetch });
    const pPlay = mod.playCdnAudioUrl(targetUrl, { rate: 1.0, fetchImpl: slowFetch });

    await new Promise((r) => setTimeout(r, 10));
    assert.equal(fetchCount, 1, 'Simultaneous preload + play for the same URL must trigger only 1 fetch');

    release();
    const [b1, resPlay] = await Promise.all([pPreload, pPlay]);
    assert.ok(b1?.startsWith('blob:'));
    assert.equal(resPlay.ok, true);
    assert.equal(fetchCount, 1);
  } finally {
    mocks.restoreUrlApi();
  }
});

test('Scenario 3: Safe Preload Boundary blocks `/api/audio/tts` and HSK lookahead never calls bulk TTS API', async () => {
  const mocks = installBrowserAudioMocks();
  try {
    const mod = await import('../src/services/ttsAudioService.js');
    mod.resetAudioEngineForTesting();

    let fetchCalled = false;
    const guardFetch = async () => {
      fetchCalled = true;
      return { ok: true };
    };

    const resRelative = await mod.preloadAudioUrl('/api/audio/tts?format=url', { fetchImpl: guardFetch });
    const resAbsolute = await mod.preloadAudioUrl('https://www.hanzigo.io.vn/api/audio/tts', { fetchImpl: guardFetch });
    assert.equal(resRelative, null);
    assert.equal(resAbsolute, null);
    assert.equal(fetchCalled, false, 'preloadAudioUrl must never send requests to /api/audio/tts');

    const hskCtrlSrc = fs.readFileSync(
      path.resolve('src/components/hsk/hooks/useHskAudioController.js'),
      'utf8'
    );
    assert.equal(hskCtrlSrc.includes('prefetchTtsItems'), false, 'HSK lookahead must use CDN-only preload instead of prefetchTtsItems');
    assert.ok(hskCtrlSrc.includes('preloadCdnForTexts'));
    assert.ok(hskCtrlSrc.includes('preloadAudioUrl'));
  } finally {
    mocks.restoreUrlApi();
  }
});

test('Scenario 4: Vercel Singapore region (sin1), HTML preconnect, lean <=48kbps mono MP3 & CDN Cache-Control', async () => {
  const vercelCfg = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
  assert.deepEqual(vercelCfg.regions, ['sin1'], 'vercel.json must configure Singapore region sin1');

  const indexHtml = fs.readFileSync(path.resolve('index.html'), 'utf8');
  assert.match(indexHtml, /<link\s+rel="preconnect"\s+href="https:\/\/[^"]+\.supabase\.co"\s+crossorigin>/i);
  assert.match(indexHtml, /<link\s+rel="dns-prefetch"\s+href="https:\/\/[^"]+\.supabase\.co">/i);

  const { AZURE_OUTPUT_FORMAT } = await import('../api/_utils/azureTtsSsml.js');
  assert.equal(AZURE_OUTPUT_FORMAT, 'audio-24khz-48kbitrate-mono-mp3');

  const ttsHandlerSrc = fs.readFileSync(path.resolve('api/audio/tts.js'), 'utf8');
  assert.match(ttsHandlerSrc, /public, max-age=86400, s-maxage=31536000, immutable/);
  assert.match(ttsHandlerSrc, /Promise\.allSettled/);
});

test('Scenario 5: Web Speech voice warm-up caches zh-CN voice, refreshes on voiceschanged & handles missing API safely', async () => {
  const mocks = installBrowserAudioMocks({ speaking: false, pending: false, includeSpeech: true });
  try {
    const mod = await import('../src/services/ttsAudioService.js');
    mod.resetAudioEngineForTesting();

    const voice1 = mod.warmUpSpeechVoices();
    assert.equal(voice1?.name, 'Microsoft Xiaoxiao');
    assert.equal(mocks.getGetVoicesCalls(), 1);

    // Subsequent cache reads do not rescan getVoices()
    const voice2 = mod.getCachedChineseVoice();
    assert.equal(voice2?.name, 'Microsoft Xiaoxiao');
    assert.equal(mocks.getGetVoicesCalls(), 1);

    // voiceschanged refreshes cached voice cleanly
    mocks.setVoices([{ name: 'Google Mandarin HQ', lang: 'zh-CN' }]);
    mocks.triggerVoicesChanged();
    assert.equal(mod.getCachedChineseVoice()?.name, 'Google Mandarin HQ');

    // Idle synthesis does NOT trigger redundant cancel(), avoids stutter
    await mod.playChineseTts('你好', {
      rate: 1.0,
      fetchImpl: async () => ({
        ok: true,
        async json() {
          return { status: 'client_fallback_required', fallbackToWebSpeech: true };
        },
      }),
    });
    assert.equal(mocks.cancelCalls.length, 0, 'Idle speechSynthesis must not issue redundant cancel()');
    assert.equal(mocks.speakCalls.length, 1);
    assert.equal(mocks.speakCalls[0].voice, 'Google Mandarin HQ');
  } finally {
    mocks.restoreUrlApi();
  }

  // Unsupported speechSynthesis fails safely without throwing
  const noSpeechMocks = installBrowserAudioMocks({ includeSpeech: false });
  try {
    const mod = await import('../src/services/ttsAudioService.js');
    mod.resetAudioEngineForTesting();
    assert.equal(mod.warmUpSpeechVoices(), null);
    const res = await mod.playChineseTts('12345', { rate: 1.0 });
    assert.equal(res.ok, false);
    assert.equal(res.mode, 'unsupported');
  } finally {
    noSpeechMocks.restoreUrlApi();
  }
});

test('Scenario 6: Singleton <audio> reuses 1 element across 0.75/1.0/1.25 playbackRates and cleans up on stop', async () => {
  const mocks = installBrowserAudioMocks();
  try {
    const mod = await import('../src/services/ttsAudioService.js');
    mod.resetAudioEngineForTesting();

    const mockFetch = async () => ({
      ok: true,
      async blob() {
        return new Blob(['audio'], { type: 'audio/mpeg' });
      },
    });

    const cdnUrl = 'https://cdn.example.supabase.co/storage/v1/object/public/hsk-audio/v1/female/cc/singleton.mp3';
    for (const rate of [0.75, 1.0, 1.25]) {
      const res = await mod.playCdnAudioUrl(cdnUrl, { rate, fetchImpl: mockFetch });
      assert.equal(res.ok, true);
      assert.equal(mocks.audioInstances.length, 1, 'Must reuse a single HTMLAudioElement across all plays');
      assert.equal(mocks.audioInstances[0].playbackRate, rate);
      assert.equal(mocks.audioInstances[0].preservesPitch, true);
    }

    mocks.audioInstances[0].currentTime = 4.2;
    mocks.audioInstances[0].paused = false;
    mod.stopCurrentAudio();
    assert.equal(mocks.audioInstances[0].paused, true);
    assert.equal(mocks.audioInstances[0].currentTime, 0);
  } finally {
    mocks.restoreUrlApi();
  }
});
