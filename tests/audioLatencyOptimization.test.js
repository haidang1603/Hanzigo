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

test('Scenario 7: CDN 404 negative cache suppresses duplicate 404 fetches and resets cleanly', async () => {
  const mocks = installBrowserAudioMocks();
  try {
    const mod = await import('../src/services/ttsAudioService.js');
    mod.resetAudioEngineForTesting();

    let fetchCount = 0;
    const missFetch = async () => {
      fetchCount += 1;
      return { ok: false, status: 404 };
    };

    const missingUrl = 'https://cdn.example.supabase.co/storage/v1/object/public/hsk-audio/v1/female/ff/missing404.mp3';
    const r1 = await mod.preloadAudioUrl(missingUrl, { fetchImpl: missFetch });
    const r2 = await mod.preloadAudioUrl(missingUrl, { fetchImpl: missFetch });

    assert.equal(r1, null);
    assert.equal(r2, null);
    assert.equal(fetchCount, 1, 'Second preload for known 404 CDN URL must skip network in 0ms');

    mod.clearCdnMissCache();
    await mod.preloadAudioUrl(missingUrl, { fetchImpl: missFetch });
    assert.equal(fetchCount, 2, 'clearCdnMissCache() must allow retrying the CDN URL');
  } finally {
    mocks.restoreUrlApi();
  }
});

test('Scenario 8: Same-URL zero-reload instant replay sets audio.src only once', async () => {
  const mocks = installBrowserAudioMocks();
  try {
    const mod = await import('../src/services/ttsAudioService.js');
    mod.resetAudioEngineForTesting();

    let srcAssignments = 0;
    const mockFetch = async () => ({
      ok: true,
      async blob() {
        return new Blob(['mp3-bytes'], { type: 'audio/mpeg' });
      },
    });

    const url = 'https://cdn.example.supabase.co/storage/v1/object/public/hsk-audio/v1/female/dd/replay.mp3';
    const first = await mod.playCdnAudioUrl(url, { rate: 1.0, fetchImpl: mockFetch });
    assert.equal(first.ok, true);

    const el = mocks.audioInstances[0];
    let currentSrc = el.src;
    Object.defineProperty(el, 'src', {
      configurable: true,
      get: () => currentSrc,
      set: (val) => {
        srcAssignments += 1;
        currentSrc = val;
      },
    });
    el.readyState = 4;

    const second = await mod.playCdnAudioUrl(url, { rate: 1.0, fetchImpl: mockFetch });
    assert.equal(second.ok, true);
    assert.equal(srcAssignments, 0, 'Replay of same loaded URL must not reassign audio.src');
    assert.equal(el.currentTime, 0);
    assert.equal(el.playCalls, 2);
  } finally {
    mocks.restoreUrlApi();
  }
});

test('Scenario 9: Rapid-click race guard cancels stale slow request when a newer click arrives', async () => {
  const mocks = installBrowserAudioMocks();
  try {
    const mod = await import('../src/services/ttsAudioService.js');
    mod.resetAudioEngineForTesting();

    let releaseFirst;
    const slowFetch = async (_url, opts) => {
      const body = JSON.parse(opts.body);
      if (body.text === '你好') {
        return new Promise((resolve) => {
          releaseFirst = () =>
            resolve({
              ok: true,
              headers: { get: () => 'application/json' },
              async json() {
                return {
                  status: 'hit',
                  url: 'https://cdn.example.supabase.co/storage/v1/object/public/hsk-audio/v1/female/11/nihao.mp3',
                };
              },
            });
        });
      }
      return {
        ok: true,
        headers: { get: () => 'application/json' },
        async json() {
          return {
            status: 'hit',
            url: 'https://cdn.example.supabase.co/storage/v1/object/public/hsk-audio/v1/female/22/xiexie.mp3',
          };
        },
      };
    };

    const p1 = mod.playChineseTts('你好', { rate: 1.0, fetchImpl: slowFetch });
    while (typeof releaseFirst !== 'function') {
      await new Promise((r) => setTimeout(r, 5));
    }
    const p2 = mod.playChineseTts('谢谢', { rate: 1.0, fetchImpl: slowFetch });
    const r2 = await p2;
    assert.equal(r2.ok, true);

    releaseFirst();
    const r1 = await p1;
    assert.equal(r1.ok, false);
    assert.equal(r1.cancelled, true, 'Stale first click must be cancelled instead of hijacking newer click');
    assert.equal(mocks.audioInstances[0].playCalls, 1);
  } finally {
    mocks.restoreUrlApi();
  }
});

test('Scenario 10: Server skipCdnCheck skips storage.list() and returns inline audioBase64 on cache miss', async () => {
  const { default: handler } = await import('../api/audio/tts.js');
  const { setSupabaseAdminClientForTesting } = await import('../api/_utils/supabaseServer.js');

  let listCalls = 0;
  let uploadCalls = 0;
  const oldKey = process.env.AZURE_SPEECH_KEY;
  const oldUrl = process.env.SUPABASE_URL;
  process.env.AZURE_SPEECH_KEY = 'dummy-azure-key';
  process.env.SUPABASE_URL = 'https://cdn.example.supabase.co';

  const mp3Bytes = Buffer.from('fake-mp3-content-48kbps');

  setSupabaseAdminClientForTesting({
    storage: {
      from() {
        return {
          async list() {
            listCalls += 1;
            return { data: [], error: null };
          },
          async upload() {
            uploadCalls += 1;
            return { error: null };
          },
          getPublicUrl(p) {
            return { data: { publicUrl: `https://cdn.example.supabase.co/storage/v1/object/public/hsk-audio/${p}` } };
          },
        };
      },
    },
  });

  try {
    const req = {
      method: 'POST',
      headers: { 'x-user-id': 'test-user-id', accept: 'application/json' },
      query: { format: 'url' },
      body: { text: '你好世界测试', voice: 'female', skipCdnCheck: true },
      _fetchImpl: async () => ({
        ok: true,
        async arrayBuffer() {
          return mp3Bytes.buffer.slice(mp3Bytes.byteOffset, mp3Bytes.byteOffset + mp3Bytes.byteLength);
        },
      }),
    };
    const res = {
      statusCode: 200,
      headers: {},
      data: null,
      status(code) { this.statusCode = code; return this; },
      setHeader(k, v) { this.headers[k] = v; return this; },
      json(payload) { this.data = payload; return this; },
    };

    await handler(req, res);
    assert.equal(listCalls, 0, 'skipCdnCheck: true must skip redundant storage.list() call');
    assert.equal(uploadCalls, 1, 'Cache miss must still persist synthesized MP3 to hsk-audio');
    assert.equal(res.statusCode, 200);
    assert.equal(res.headers['X-TTS-Cache'], 'MISS');
    assert.ok(res.data.url, 'Must return public CDN URL');
    assert.equal(res.data.audioBase64, mp3Bytes.toString('base64'), 'Must inline audioBase64 to eliminate extra download RTT');
    assert.equal(res.data.contentType, 'audio/mpeg');
  } finally {
    setSupabaseAdminClientForTesting(null);
    if (oldKey !== undefined) process.env.AZURE_SPEECH_KEY = oldKey;
    else delete process.env.AZURE_SPEECH_KEY;
    if (oldUrl !== undefined) process.env.SUPABASE_URL = oldUrl;
    else delete process.env.SUPABASE_URL;
  }
});

test('Scenario 11: Shared AudioContext unification & zero-delay AudioButton click order', () => {
  const audioUtilSrc = fs.readFileSync(path.resolve('src/utils/audio.js'), 'utf8');
  assert.ok(audioUtilSrc.includes('getSharedAudioContext'));
  assert.equal(/new AudioContext\(/.test(audioUtilSrc), false, 'audio.js must not create a duplicate AudioContext');

  const btnSrc = fs.readFileSync(path.resolve('src/components/AudioButton.jsx'), 'utf8');
  assert.ok(btnSrc.includes('unlockMobileAudio()'), 'AudioButton must unlock audio on pointerdown');
  assert.ok(btnSrc.includes('onFocus='), 'AudioButton must preload on keyboard focus');
  const speakPos = btnSrc.indexOf('speakChinese(text');
  const clickPos = btnSrc.indexOf('playClickSound()');
  assert.ok(speakPos > 0 && clickPos > 0 && speakPos < clickPos, 'speakChinese must fire before playClickSound on click');
});
