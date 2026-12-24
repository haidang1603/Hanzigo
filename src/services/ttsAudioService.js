/**
 * =========================================================================
 * HANZIGO — LOW-LATENCY MOBILE CLIENT TTS AUDIO SERVICE
 * =========================================================================
 * 4-Layer Mobile-Optimized Chinese Pronunciation Engine:
 * 1. Synchronous AudioContext Unlock (`unlockMobileAudio`) + Singletons
 *    (1 AudioContext + 1 shared HTMLAudioElement, zero overlapping playback).
 * 2. Web Audio API (`decodeAudioData` -> `AudioBufferSourceNode`) < 50ms playback
 *    with seamless singleton `HTMLAudioElement` fallback + In-Flight Deduplication.
 * 3. 2-Tier Cache:
 *    - L1: In-Memory LRU Map (`MAX_MEMORY_CACHE_ENTRIES = 50`)
 *    - L2: Browser Cache API (`hanzigo-tts-v1`, fail-open on Private Mode/Node)
 *    + Non-blocking `prefetchTtsItems(items, { concurrency: 2 })`.
 * 4. Hardened Web Speech API fallback (`speechSynthesis.cancel()` before `speak()`).
 *
 * Integrates with Phase 31 OfflineSyncManager (`functional` storage group)
 * and supports multi-turn HSK dialogue sequences (`playDialogueSequence`).
 */

import { supabase, isSupabaseConfigured } from '../supabase/config.js';
import { getStoragePreferences } from '../core/sync/OfflineSyncManager.js';

export const TTS_CANONICAL_RATES = [0.75, 0.90, 1.00, 1.25];
export const TTS_VOICE_ALIASES = {
  female: 'female',
  male: 'male',
  dialogue: 'dialogue',
  auto: 'auto',
  female_standard: 'zh-CN-XiaoxiaoNeural',
  male_standard: 'zh-CN-YunxiNeural',
  female_news: 'zh-CN-XiaoyiNeural',
};

const AUDIO_SPEED_KEY = 'audio_speed';
const AUDIO_VOICE_KEY = 'ui_tts_voice';
const MAX_MEMORY_CACHE_ENTRIES = 50;
const MAX_BLOB_CACHE_ENTRIES = 80;
const MAX_CDN_MISS_ENTRIES = 200;
const CDN_MISS_TTL_MS = 5 * 60 * 1000;
const MAX_CLIENT_TTS_TEXT_LENGTH = 1200;
const TTS_L2_CACHE_NAME = 'hanzigo-tts-v1';

// L1 LRU cache: Map<signature, { audioBuffer, arrayBuffer, audioUrl, cacheKey, provider }>
const memoryTtsCache = new Map();
// Session LRU Blob URL cache: Map<url, blobUrl> (max 80 entries)
const audioBlobCache = new Map();
// Negative CDN-miss cache: Map<url, expiresAtMs> (5-min TTL, max 200 entries)
const cdnMissCache = new Map();
// In-flight request deduplication: Map<signature, Promise> & Map<url, Promise<string | null>>
const inFlightMap = new Map();
const inFlightBlobRequests = new Map();

let sharedAudioContext = null;
let audioContextUnlocked = false;
let activeBufferSource = null;
let sharedAudioElement = null;
let lastLoadedAudioSrc = null;
let activeObjectUrl = null;
let activeSequenceId = 0;
let activeFetchAbortController = null;
let cachedChineseVoice = null;
let cachedVoiceSynthRef = null;
let speechVoicesListenerAttached = false;
let pendingSpeechFallbackTimer = null;
let cachedAccessToken = null;
let authListenerInitialized = false;
let authSessionChecked = false;
let firstGestureWarmupInstalled = false;

function hasWindow() {
  return typeof window !== 'undefined';
}

export function normalizeClientTtsText(text = '') {
  return String(text || '').trim().replace(/\s+/g, ' ');
}

export function normalizeClientTtsRate(rateInput) {
  const parsed = Number.parseFloat(rateInput);
  if (!Number.isFinite(parsed)) return 1.00;

  let nearest = TTS_CANONICAL_RATES[0];
  let minDiff = Math.abs(parsed - nearest);

  for (let i = 1; i < TTS_CANONICAL_RATES.length; i += 1) {
    const candidate = TTS_CANONICAL_RATES[i];
    const diff = Math.abs(parsed - candidate);
    if (diff < minDiff) {
      minDiff = diff;
      nearest = candidate;
    }
  }
  return nearest;
}

export function hasDialogueSpeakerTags(text = '') {
  const clean = normalizeClientTtsText(text);
  if (!clean) return false;
  const matches = clean.match(/(?:^|\s)(男|女|A|B|甲|乙)\s*[：:]/g);
  return Boolean(matches && matches.length >= 2);
}

export function resolveClientTtsVoice(voiceInput, text = '') {
  if (!voiceInput || voiceInput === 'auto') {
    if (hasDialogueSpeakerTags(text)) return 'dialogue';
    return 'female';
  }
  const raw = String(voiceInput).trim();
  if (raw === 'zh-CN-YunxiNeural' || raw === 'male_standard' || raw === 'male') return 'male';
  if (raw === 'dialogue') return 'dialogue';
  if (raw === 'zh-CN-XiaoxiaoNeural' || raw === 'female_standard' || raw === 'female') return 'female';
  if (raw === 'zh-CN-XiaoyiNeural' || raw === 'female_news') return raw;
  return hasDialogueSpeakerTags(text) ? 'dialogue' : 'female';
}

export function buildClientTtsSignature(text, voice, _rate) {
  const cleanText = normalizeClientTtsText(text);
  const resolvedVoice = resolveClientTtsVoice(voice, cleanText);
  // Single 1.0x asset signature regardless of requested playbackRate
  return `${cleanText}|${resolvedVoice}|1.00`;
}

/**
 * Read default playback speed & preferred voice from Phase 31 `functional` storage group.
 */
export function getTtsFunctionalSettings() {
  const defaults = { voice: 'female', rate: 1.00 };
  if (!hasWindow()) return defaults;

  const prefs = getStoragePreferences();
  if (!prefs.functional) {
    return defaults;
  }

  try {
    const storedSpeed = window.localStorage.getItem(AUDIO_SPEED_KEY);
    const storedVoice = window.localStorage.getItem(AUDIO_VOICE_KEY);
    return {
      voice:
        storedVoice &&
          (TTS_VOICE_ALIASES[storedVoice] || Object.values(TTS_VOICE_ALIASES).includes(storedVoice))
          ? storedVoice
          : defaults.voice,
      rate: storedSpeed ? normalizeClientTtsRate(storedSpeed) : defaults.rate,
    };
  } catch {
    return defaults;
  }
}

export function setTtsFunctionalSettings({ voice, rate } = {}) {
  if (!hasWindow()) return getTtsFunctionalSettings();
  const prefs = getStoragePreferences();
  if (!prefs.functional) return getTtsFunctionalSettings();

  try {
    if (voice) {
      window.localStorage.setItem(AUDIO_VOICE_KEY, String(voice));
    }
    if (rate !== undefined) {
      window.localStorage.setItem(AUDIO_SPEED_KEY, normalizeClientTtsRate(rate).toFixed(2));
    }
  } catch {
    // Ignore storage quota errors
  }

  return getTtsFunctionalSettings();
}

function getAudioContextConstructor() {
  if (hasWindow()) {
    return window.AudioContext || window.webkitAudioContext || null;
  }
  if (typeof globalThis !== 'undefined') {
    return globalThis.AudioContext || globalThis.webkitAudioContext || null;
  }
  return null;
}

export function getSharedAudioContext() {
  const AudioCtx = getAudioContextConstructor();
  if (typeof AudioCtx !== 'function') return null;
  if (!sharedAudioContext) {
    try {
      sharedAudioContext = new AudioCtx();
    } catch {
      return null;
    }
  }
  return sharedAudioContext;
}

function getSharedAudioElement() {
  const AudioCtor = hasWindow() ? window.Audio : globalThis?.Audio;
  if (typeof AudioCtor !== 'function') return null;
  if (!sharedAudioElement) {
    sharedAudioElement = new AudioCtor();
    sharedAudioElement.preload = 'auto';
  }
  return sharedAudioElement;
}

function revokeObjectUrlSafely(url) {
  if (!url || typeof url !== 'string' || !url.startsWith('blob:')) return;
  try {
    if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(url);
    }
  } catch {
    // Ignore revoke errors
  }
}

function revokeActiveObjectUrl() {
  if (!activeObjectUrl) return;
  revokeObjectUrlSafely(activeObjectUrl);
  activeObjectUrl = null;
}

// ---------------------------------------------------------------------------
// Session LRU Blob URL Cache (max 80 entries) + In-Flight Deduplication
// ---------------------------------------------------------------------------
export function getCachedBlobUrl(url) {
  if (!url || !audioBlobCache.has(url)) return null;
  const cached = audioBlobCache.get(url);
  audioBlobCache.delete(url);
  audioBlobCache.set(url, cached);
  return cached;
}

function setCachedBlobUrl(url, blobUrl) {
  if (!url || !blobUrl) return blobUrl;
  if (audioBlobCache.has(url)) {
    const prev = audioBlobCache.get(url);
    if (prev && prev !== blobUrl) {
      revokeObjectUrlSafely(prev);
    }
    audioBlobCache.delete(url);
  }
  while (audioBlobCache.size >= MAX_BLOB_CACHE_ENTRIES) {
    const oldestKey = audioBlobCache.keys().next().value;
    if (oldestKey === undefined) break;
    const oldestUrl = audioBlobCache.get(oldestKey);
    audioBlobCache.delete(oldestKey);
    if (oldestUrl && oldestUrl !== blobUrl) {
      revokeObjectUrlSafely(oldestUrl);
    }
  }
  audioBlobCache.set(url, blobUrl);
  return blobUrl;
}

function isKnownCdnMiss(url) {
  if (!url || !cdnMissCache.has(url)) return false;
  const expiresAt = cdnMissCache.get(url);
  if (typeof expiresAt !== 'number' || expiresAt <= Date.now()) {
    cdnMissCache.delete(url);
    return false;
  }
  return true;
}

function markCdnMiss(url) {
  if (!url) return;
  if (cdnMissCache.has(url)) {
    cdnMissCache.delete(url);
  }
  while (cdnMissCache.size >= MAX_CDN_MISS_ENTRIES) {
    const oldestKey = cdnMissCache.keys().next().value;
    if (oldestKey === undefined) break;
    cdnMissCache.delete(oldestKey);
  }
  cdnMissCache.set(url, Date.now() + CDN_MISS_TTL_MS);
}

function clearCdnMiss(url) {
  if (url) cdnMissCache.delete(url);
}

export function clearCdnMissCache() {
  cdnMissCache.clear();
}

export function clearAudioBlobCache() {
  for (const blobUrl of audioBlobCache.values()) {
    revokeObjectUrlSafely(blobUrl);
  }
  audioBlobCache.clear();
  inFlightBlobRequests.clear();
}

export function getAudioBlobCacheStats() {
  return {
    size: audioBlobCache.size,
    max: MAX_BLOB_CACHE_ENTRIES,
    inFlightCount: inFlightBlobRequests.size,
  };
}

function isPreloadableAudioUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.includes('/api/audio/tts')) return false;
  return /^https?:\/\//i.test(trimmed);
}

/**
 * Safely preload an audio URL (never `/api/audio/tts`) into the LRU Blob URL cache
 * with in-flight deduplication across simultaneous preload + play requests.
 */
export async function preloadAudioUrl(url, { fetchImpl, timeoutMs = 4000, signal, signature } = {}) {
  const cleanUrl = typeof url === 'string' ? url.trim() : '';
  if (!isPreloadableAudioUrl(cleanUrl)) return null;

  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  if (isOffline) return null;

  const cached = getCachedBlobUrl(cleanUrl);
  if (cached) return cached;

  if (isKnownCdnMiss(cleanUrl)) return null;

  if (inFlightBlobRequests.has(cleanUrl)) {
    return inFlightBlobRequests.get(cleanUrl);
  }

  const fetchFn = fetchImpl || (typeof fetch === 'function' ? fetch : null);
  if (!fetchFn) return null;

  const task = (async () => {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller && timeoutMs > 0 ? setTimeout(() => controller.abort(), timeoutMs) : null;
    const onAbort = () => controller?.abort();
    if (signal && controller) {
      if (signal.aborted) controller.abort();
      else signal.addEventListener?.('abort', onAbort, { once: true });
    }

    try {
      const response = await fetchFn(cleanUrl, {
        method: 'GET',
        signal: controller?.signal,
      });
      if (!response?.ok) {
        if (response?.status === 404 || response?.status === 400) {
          markCdnMiss(cleanUrl);
        }
        return null;
      }

      let arrayBuffer = null;
      let blob = null;
      if (typeof response.arrayBuffer === 'function') {
        arrayBuffer = await response.arrayBuffer();
        if (arrayBuffer && typeof Blob !== 'undefined') {
          blob = new Blob([arrayBuffer], { type: 'audio/mpeg' });
        }
      } else if (typeof response.blob === 'function') {
        blob = await response.blob();
      }

      if (signature && arrayBuffer) {
        void writeL2Cache(signature, arrayBuffer, {
          audioUrl: cleanUrl,
          provider: 'supabase_cdn',
        });
      }

      if (blob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
        const objectUrl = URL.createObjectURL(blob);
        return setCachedBlobUrl(cleanUrl, objectUrl);
      }

      return setCachedBlobUrl(cleanUrl, cleanUrl);
    } catch {
      return null;
    } finally {
      if (timer !== null) clearTimeout(timer);
      if (signal && controller) {
        signal.removeEventListener?.('abort', onAbort);
      }
    }
  })().finally(() => {
    inFlightBlobRequests.delete(cleanUrl);
  });

  inFlightBlobRequests.set(cleanUrl, task);
  return task;
}

// ---------------------------------------------------------------------------
// Web Speech API Voice Warm-up & Cache
// ---------------------------------------------------------------------------
function pickBestChineseVoice(voices = []) {
  if (!Array.isArray(voices) || voices.length === 0) return null;
  return (
    voices.find((v) => v?.lang?.toLowerCase() === 'zh-cn') ||
    voices.find((v) => {
      const l = v?.lang?.toLowerCase() || '';
      return l === 'zh-sg' || l === 'cmn-hans-cn';
    }) ||
    voices.find((v) => v?.lang?.toLowerCase().startsWith('zh')) ||
    voices.find((v) => {
      const name = String(v?.name || '');
      return name.includes('Chinese') || name.includes('Mandarin') || name.includes('Putonghua');
    }) ||
    null
  );
}

export function warmUpSpeechVoices(synthArg = null) {
  const synth = synthArg || (hasWindow() ? window.speechSynthesis : globalThis?.speechSynthesis);
  if (!synth || typeof synth.getVoices !== 'function') return null;

  if (cachedVoiceSynthRef !== synth) {
    cachedVoiceSynthRef = synth;
    cachedChineseVoice = null;
    speechVoicesListenerAttached = false;
  }

  try {
    const picked = pickBestChineseVoice(synth.getVoices() || []);
    if (picked) {
      cachedChineseVoice = picked;
    }
  } catch {
    // Ignore getVoices failures on locked mobile contexts
  }

  if (!speechVoicesListenerAttached) {
    speechVoicesListenerAttached = true;
    const refreshVoice = () => {
      try {
        const updated = pickBestChineseVoice(synth.getVoices?.() || []);
        if (updated) cachedChineseVoice = updated;
      } catch {
        // Ignore voiceschanged refresh errors
      }
    };
    try {
      if (typeof synth.addEventListener === 'function') {
        synth.addEventListener('voiceschanged', refreshVoice);
      } else if ('onvoiceschanged' in synth || typeof synth === 'object') {
        synth.onvoiceschanged = refreshVoice;
      }
    } catch {
      // Ignore listener attachment errors
    }
  }

  return cachedChineseVoice;
}

export function getCachedChineseVoice(synthArg = null) {
  const synth = synthArg || (hasWindow() ? window.speechSynthesis : globalThis?.speechSynthesis);
  if (cachedVoiceSynthRef === synth && cachedChineseVoice) {
    return cachedChineseVoice;
  }
  return warmUpSpeechVoices(synth);
}

function installFirstGestureAudioWarmup() {
  if (firstGestureWarmupInstalled || !hasWindow() || typeof window.addEventListener !== 'function') {
    return;
  }
  firstGestureWarmupInstalled = true;
  const events = ['pointerdown', 'touchstart', 'keydown'];
  const onFirstGesture = () => {
    for (const evt of events) {
      try {
        window.removeEventListener?.(evt, onFirstGesture, { capture: true });
      } catch {
        // ignore cleanup errors
      }
    }
    unlockMobileAudio();
    warmUpSpeechVoices();
  };
  for (const evt of events) {
    try {
      window.addEventListener(evt, onFirstGesture, { once: true, passive: true, capture: true });
    } catch {
      // ignore unsupported listener options
    }
  }
}

if (hasWindow() && window.speechSynthesis) {
  warmUpSpeechVoices(window.speechSynthesis);
}
if (hasWindow() && typeof window.addEventListener === 'function') {
  installFirstGestureAudioWarmup();
}

/**
 * Synchronous Mobile Audio Unlock for iOS Safari & Android Chrome.
 * MUST execute synchronously inside user gesture before any `await`.
 */
export function unlockMobileAudio() {
  let unlocked = false;
  const ctx = getSharedAudioContext();

  if (ctx) {
    try {
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        const resumeResult = ctx.resume();
        if (resumeResult && typeof resumeResult.catch === 'function') {
          resumeResult.catch(() => { });
        }
      }

      if (!audioContextUnlocked && typeof ctx.createBuffer === 'function' && typeof ctx.createBufferSource === 'function') {
        const silentBuffer = ctx.createBuffer(1, 1, 22050);
        const source = ctx.createBufferSource();
        source.buffer = silentBuffer;
        if (ctx.destination && typeof source.connect === 'function') {
          source.connect(ctx.destination);
        }
        if (typeof source.start === 'function') {
          source.start(0);
        }
        audioContextUnlocked = true;
      }
      unlocked = true;
    } catch {
      // Ignore AudioContext unlock errors on restricted environments
    }
  }

  // Ensure singleton audio element is initialized during user gesture
  const audioEl = getSharedAudioElement();
  if (audioEl) {
    unlocked = true;
  }

  return unlocked;
}

// ---------------------------------------------------------------------------
// L1 LRU Cache Helpers (max 50 entries)
// ---------------------------------------------------------------------------
function getL1Entry(signature) {
  if (!signature || !memoryTtsCache.has(signature)) return null;
  const entry = memoryTtsCache.get(signature);
  // Refresh LRU recency
  memoryTtsCache.delete(signature);
  memoryTtsCache.set(signature, entry);
  return entry;
}

function setL1Entry(signature, entry) {
  if (!signature || !entry) return;
  if (memoryTtsCache.has(signature)) {
    memoryTtsCache.delete(signature);
  }
  while (memoryTtsCache.size >= MAX_MEMORY_CACHE_ENTRIES) {
    const oldestKey = memoryTtsCache.keys().next().value;
    if (oldestKey !== undefined) {
      memoryTtsCache.delete(oldestKey);
    } else {
      break;
    }
  }
  memoryTtsCache.set(signature, entry);
}

export function getCachedTtsAudioUrl(signature) {
  return memoryTtsCache.get(signature)?.audioUrl || null;
}

export function getTtsCacheStats() {
  return {
    l1Size: memoryTtsCache.size,
    l1Max: MAX_MEMORY_CACHE_ENTRIES,
    inFlightCount: inFlightMap.size,
    l1Keys: Array.from(memoryTtsCache.keys()),
  };
}

export function clearTtsMemoryCache() {
  memoryTtsCache.clear();
  inFlightMap.clear();
  clearAudioBlobCache();
  clearCdnMissCache();
  revokeActiveObjectUrl();
}

export function resetAudioEngineForTesting() {
  stopCurrentAudio();
  clearTtsMemoryCache();
  sharedAudioContext = null;
  audioContextUnlocked = false;
  sharedAudioElement = null;
  lastLoadedAudioSrc = null;
  cachedChineseVoice = null;
  cachedVoiceSynthRef = null;
  speechVoicesListenerAttached = false;
  cachedAccessToken = null;
  authListenerInitialized = false;
  authSessionChecked = false;
}

export function stopCurrentAudio() {
  activeSequenceId += 1;

  if (activeFetchAbortController) {
    try {
      activeFetchAbortController.abort();
    } catch {
      // Ignore abort errors
    }
    activeFetchAbortController = null;
  }

  if (pendingSpeechFallbackTimer !== null) {
    clearTimeout(pendingSpeechFallbackTimer);
    pendingSpeechFallbackTimer = null;
  }

  if (activeBufferSource) {
    try {
      activeBufferSource.onended = null;
      if (typeof activeBufferSource.stop === 'function') {
        activeBufferSource.stop(0);
      }
      if (typeof activeBufferSource.disconnect === 'function') {
        activeBufferSource.disconnect();
      }
    } catch {
      // Ignore already-stopped source errors
    }
    activeBufferSource = null;
  }

  if (sharedAudioElement) {
    try {
      sharedAudioElement.onended = null;
      sharedAudioElement.onerror = null;
      sharedAudioElement.pause();
      sharedAudioElement.currentTime = 0;
    } catch {
      // Ignore audio element reset errors
    }
  }

  const synth = hasWindow() ? window.speechSynthesis : globalThis?.speechSynthesis;
  if (synth && typeof synth.cancel === 'function') {
    const shouldCancel =
      Boolean(synth.speaking || synth.pending) ||
      (synth.speaking === undefined && synth.pending === undefined);
    if (shouldCancel) {
      try {
        synth.cancel();
      } catch {
        // Ignore speechSynthesis cancel errors
      }
    }
  }
}

export function stopChineseAudio() {
  stopCurrentAudio();
}

// ---------------------------------------------------------------------------
// L2 Cache API Helpers (fail-open on Private Mode / Node)
// ---------------------------------------------------------------------------
function buildL2CacheRequestUrl(signature) {
  return `https://hanzigo-tts.local/v1/${encodeURIComponent(signature)}`;
}

async function readL2Cache(signature) {
  try {
    const cacheStorage = typeof caches !== 'undefined' ? caches : globalThis?.caches;
    if (!cacheStorage || typeof cacheStorage.open !== 'function') return null;

    const cache = await cacheStorage.open(TTS_L2_CACHE_NAME);
    if (!cache || typeof cache.match !== 'function') return null;

    const matched = await cache.match(buildL2CacheRequestUrl(signature));
    if (!matched) return null;

    const audioUrl = matched.headers?.get?.('X-Audio-Url') || null;
    const cacheKey = matched.headers?.get?.('X-Cache-Key') || null;
    const provider = matched.headers?.get?.('X-Tts-Provider') || null;
    const arrayBuffer =
      typeof matched.arrayBuffer === 'function' ? await matched.arrayBuffer() : null;

    if (!arrayBuffer && !audioUrl) return null;
    return { arrayBuffer, audioUrl, cacheKey, provider };
  } catch {
    return null;
  }
}

async function writeL2Cache(signature, arrayBuffer, meta = {}) {
  try {
    const cacheStorage = typeof caches !== 'undefined' ? caches : globalThis?.caches;
    if (!cacheStorage || typeof cacheStorage.open !== 'function') return false;
    if (!arrayBuffer || typeof Response === 'undefined') return false;

    const cache = await cacheStorage.open(TTS_L2_CACHE_NAME);
    if (!cache || typeof cache.put !== 'function') return false;

    const headers = new Headers({
      'Content-Type': 'audio/mpeg',
    });
    if (meta.audioUrl) headers.set('X-Audio-Url', String(meta.audioUrl));
    if (meta.cacheKey) headers.set('X-Cache-Key', String(meta.cacheKey));
    if (meta.provider) headers.set('X-Tts-Provider', String(meta.provider));

    const resp = new Response(arrayBuffer.slice(0), { status: 200, headers });
    await cache.put(buildL2CacheRequestUrl(signature), resp);
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Base64 -> ArrayBuffer & Web Audio Decode Helpers
// ---------------------------------------------------------------------------
function base64ToArrayBuffer(base64) {
  if (!base64 || typeof base64 !== 'string') return null;
  try {
    const clean = base64.replace(/^data:[^;]+;base64,/, '');
    if (typeof atob === 'function') {
      const binary = atob(clean);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      return bytes.buffer;
    }
    if (typeof Buffer !== 'undefined') {
      const buf = Buffer.from(clean, 'base64');
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
    }
  } catch {
    return null;
  }
  return null;
}

async function tryDecodeAudioBuffer(arrayBuffer) {
  if (!arrayBuffer) return null;
  const ctx = getSharedAudioContext();
  if (!ctx || typeof ctx.decodeAudioData !== 'function') return null;
  try {
    // Always pass a sliced copy because decodeAudioData detaches the buffer
    return await ctx.decodeAudioData(arrayBuffer.slice(0));
  } catch {
    return null;
  }
}

function speakWithWebSpeechFallback(text, { rate = 0.90, onStart, onEnd, onError } = {}) {
  return new Promise((resolve) => {
    const synth = hasWindow() ? window.speechSynthesis : globalThis?.speechSynthesis;
    const UtteranceCtor = hasWindow()
      ? window.SpeechSynthesisUtterance
      : globalThis?.SpeechSynthesisUtterance;

    if (!synth || typeof synth.speak !== 'function' || typeof UtteranceCtor !== 'function') {
      if (onEnd) onEnd();
      resolve({ ok: false, mode: 'unsupported', text });
      return;
    }

    try {
      const isMockWithoutState = synth.speaking === undefined && synth.pending === undefined;
      const wasActive = Boolean(synth.speaking || synth.pending);
      if ((wasActive || isMockWithoutState) && typeof synth.cancel === 'function') {
        synth.cancel();
      }

      const utterance = new UtteranceCtor(text);
      utterance.lang = 'zh-CN';
      utterance.rate = Math.max(0.5, Math.min(2.0, Number(rate) || 0.90));

      try {
        const zhVoice = getCachedChineseVoice(synth);
        if (zhVoice) {
          utterance.voice = zhVoice;
        }
      } catch {
        // Safe fail-open if voices list is not ready on iOS
      }

      utterance.onstart = () => {
        if (onStart) onStart();
      };
      utterance.onend = () => {
        if (onEnd) onEnd();
        resolve({ ok: true, mode: 'web_speech', text });
      };
      utterance.onerror = (err) => {
        if (onError) onError(err);
        if (onEnd) onEnd();
        resolve({ ok: false, mode: 'web_speech_error', text });
      };

      const startSpeaking = () => {
        pendingSpeechFallbackTimer = null;
        try {
          synth.speak(utterance);
        } catch (err) {
          if (onError) onError(err);
          if (onEnd) onEnd();
          resolve({ ok: false, mode: 'web_speech_error', text });
        }
      };

      if (wasActive && !isMockWithoutState) {
        if (pendingSpeechFallbackTimer !== null) clearTimeout(pendingSpeechFallbackTimer);
        pendingSpeechFallbackTimer = setTimeout(startSpeaking, 35);
      } else {
        startSpeaking();
      }
    } catch (err) {
      if (onError) onError(err);
      if (onEnd) onEnd();
      resolve({ ok: false, mode: 'web_speech_error', text });
    }
  });
}

function applyElementPlaybackRate(audio, rate = 1.0) {
  if (!audio) return;
  const safeRate = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
  audio.preservesPitch = true;
  audio.webkitPreservesPitch = true;
  audio.mozPreservesPitch = true;
  audio.playbackRate = safeRate;
}

export function setActiveAudioPlaybackRate(rate = 1.0) {
  const safeRate = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
  if (sharedAudioElement) {
    try {
      applyElementPlaybackRate(sharedAudioElement, safeRate);
    } catch {
      // ignore playbackRate errors
    }
  }
  if (activeBufferSource?.playbackRate) {
    try {
      activeBufferSource.playbackRate.value = safeRate;
    } catch {
      // ignore
    }
  }
  return safeRate;
}

function playDecodedAudioBuffer(audioBuffer, { rate = 1.0, onStart, onEnd } = {}) {
  return new Promise((resolve, reject) => {
    const ctx = getSharedAudioContext();
    if (!ctx || typeof ctx.createBufferSource !== 'function' || !audioBuffer) {
      reject(new Error('Web Audio playback unavailable'));
      return;
    }

    try {
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      if (source.playbackRate) {
        source.playbackRate.value = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
      }
      if (ctx.destination && typeof source.connect === 'function') {
        source.connect(ctx.destination);
      }

      activeBufferSource = source;
      let settled = false;

      source.onended = () => {
        if (activeBufferSource === source) {
          activeBufferSource = null;
        }
        if (!settled) {
          settled = true;
          if (onEnd) onEnd();
          resolve({ ok: true });
        }
      };

      if (onStart) onStart();
      source.start(0);
    } catch (err) {
      activeBufferSource = null;
      reject(err);
    }
  });
}

function resolveObjectUrlFromArrayBuffer(arrayBuffer) {
  if (!arrayBuffer || typeof Blob === 'undefined' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    return null;
  }
  try {
    revokeActiveObjectUrl();
    const blob = new Blob([arrayBuffer], { type: 'audio/mpeg' });
    activeObjectUrl = URL.createObjectURL(blob);
    return activeObjectUrl;
  } catch {
    return null;
  }
}

function playUrlOnSharedElement(audioUrl, { rate = 1.0, onStart, onEnd } = {}) {
  return new Promise((resolve, reject) => {
    const audio = getSharedAudioElement();
    if (!audio || !audioUrl) {
      reject(new Error('HTMLAudioElement unavailable'));
      return;
    }

    audio.onended = () => {
      audio.onended = null;
      audio.onerror = null;
      if (onEnd) onEnd();
      resolve({ ok: true });
    };

    audio.onerror = () => {
      audio.onended = null;
      audio.onerror = null;
      if (lastLoadedAudioSrc === audioUrl) {
        lastLoadedAudioSrc = null;
      }
      reject(new Error('Audio playback failed'));
    };

    const canReuseLoadedSrc =
      lastLoadedAudioSrc === audioUrl &&
      audio.src === audioUrl &&
      (audio.readyState === undefined || audio.readyState >= 2);

    audio.pause();
    if (!canReuseLoadedSrc) {
      audio.src = audioUrl;
      lastLoadedAudioSrc = audioUrl;
    }
    audio.currentTime = 0;
    applyElementPlaybackRate(audio, rate);

    if (onStart) onStart();
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        audio.onended = null;
        audio.onerror = null;
        reject(err);
      });
    }
  });
}

async function playCachedOrResolvedEntry(entry, options = {}) {
  const rate = options.rate !== undefined ? options.rate : 1.0;

  // At 1.0x speed, Web Audio decoded buffer plays fastest (<5ms, zero pitch distortion)
  if (Math.abs(rate - 1.0) < 0.01 && entry?.audioBuffer && getSharedAudioContext()) {
    try {
      await playDecodedAudioBuffer(entry.audioBuffer, { ...options, rate });
      return { ok: true, transport: 'web_audio' };
    } catch {
      // Fallback seamlessly to singleton HTMLAudioElement
    }
  }

  const cachedBlobUrl = entry?.audioUrl ? getCachedBlobUrl(entry.audioUrl) : null;
  const preferredUrl = cachedBlobUrl || entry?.audioUrl || null;
  const isDirectElementUrl = Boolean(preferredUrl && /^(https?:|blob:)/i.test(preferredUrl));

  // Prefer native HTMLAudioElement for CDN/Blob URLs (supports preservesPitch + zero-reload replay)
  if (isDirectElementUrl && getSharedAudioElement()) {
    try {
      await playUrlOnSharedElement(preferredUrl, { ...options, rate });
      return { ok: true, transport: 'html_audio' };
    } catch {
      // Fallback to Web Audio if decoded buffer exists
    }
  }

  if (entry?.audioBuffer && getSharedAudioContext()) {
    try {
      await playDecodedAudioBuffer(entry.audioBuffer, { ...options, rate });
      return { ok: true, transport: 'web_audio' };
    } catch {
      // Fallback seamlessly to singleton HTMLAudioElement
    }
  }

  let playableUrl = preferredUrl;
  if (!playableUrl && entry?.arrayBuffer) {
    playableUrl = resolveObjectUrlFromArrayBuffer(entry.arrayBuffer);
  }
  if (!playableUrl) {
    throw new Error('No playable audio source available');
  }

  await playUrlOnSharedElement(playableUrl, { ...options, rate });
  return { ok: true, transport: 'html_audio' };
}

function ensureAuthTokenListener() {
  if (authListenerInitialized || !supabase?.auth || typeof supabase.auth.onAuthStateChange !== 'function') {
    return;
  }
  authListenerInitialized = true;
  try {
    supabase.auth.onAuthStateChange((_event, session) => {
      cachedAccessToken = session?.access_token || null;
      authSessionChecked = true;
    });
  } catch {
    // ignore listener errors
  }
}

async function getAuthHeaders() {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  if (supabase && isSupabaseConfigured) {
    ensureAuthTokenListener();
    if (authSessionChecked) {
      if (cachedAccessToken) {
        headers.Authorization = `Bearer ${cachedAccessToken}`;
      }
      return headers;
    }

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      cachedAccessToken = session?.access_token || null;
      authSessionChecked = true;
      if (cachedAccessToken) {
        headers.Authorization = `Bearer ${cachedAccessToken}`;
      }
    } catch {
      // Proceed without bearer token; endpoint will reject or fallback gracefully
    }
  }

  return headers;
}

/**
 * Compute deterministic Supabase CDN URL matching `api/_utils/azureTtsSsml.js`
 * so pre-generated MP3 assets play directly with 0 serverless calls.
 */
export async function computeClientCdnAudioUrl(cleanText, voiceProfile) {
  try {
    if (!isSupabaseConfigured || !supabase?.supabaseUrl) return null;
    const subtle = typeof globalThis !== 'undefined' ? globalThis.crypto?.subtle : null;
    if (!subtle || typeof TextEncoder === 'undefined') return null;

    const textNoCtrl = String(cleanText || '')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim()
      .replace(/\s+/g, ' ');
    if (!textNoCtrl) return null;

    const payload = `v1|${voiceProfile}|${textNoCtrl}`;
    const hashBuffer = await subtle.digest('SHA-256', new TextEncoder().encode(payload));
    const hashHex = Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
      .slice(0, 32);

    const safeProfile =
      voiceProfile === 'male' || voiceProfile === 'dialogue' ? voiceProfile : 'female';
    const base = String(supabase.supabaseUrl).replace(/\/+$/, '');
    return `${base}/storage/v1/object/public/hsk-audio/v1/${safeProfile}/${hashHex.slice(0, 2)}/${hashHex}.mp3`;
  } catch {
    return null;
  }
}

/**
 * Resolve & cache a TTS entry via L2 Cache API + direct 1-RTT CDN Blob preload + `/api/audio/tts`,
 * deduplicating concurrent requests sharing the same signature in `inFlightMap`.
 */
async function resolveTtsAsset(signature, { cleanText, resolvedVoice, normalizedRate, fetchFn, hasCustomFetch = false, preferWebAudio = true, signal }) {
  if (inFlightMap.has(signature)) {
    return inFlightMap.get(signature);
  }

  const task = (async () => {
    const activeFetch = fetchFn || fetch;
    const canTryDirectCdn = !hasCustomFetch && isSupabaseConfigured;

    // Run L2 Cache lookup and deterministic CDN URL hash in parallel
    const [l2Hit, directCdnUrl] = await Promise.all([
      readL2Cache(signature),
      canTryDirectCdn ? computeClientCdnAudioUrl(cleanText, resolvedVoice) : Promise.resolve(null),
    ]);

    // Tier 2 (L2): Persistent Browser Cache API
    if (l2Hit) {
      const audioBuffer = await tryDecodeAudioBuffer(l2Hit.arrayBuffer);
      const entry = {
        audioBuffer,
        arrayBuffer: l2Hit.arrayBuffer || null,
        audioUrl: l2Hit.audioUrl || null,
        cacheKey: l2Hit.cacheKey || null,
        provider: l2Hit.provider || 'cache_api',
      };
      setL1Entry(signature, entry);
      return { ok: true, mode: 'cache_api', entry };
    }

    // Tier 2.5: Direct Public Supabase Storage CDN single-RTT fetch -> Blob cache (zero serverless cost)
    let hadCdnMiss = false;
    if (canTryDirectCdn && directCdnUrl) {
      if (isKnownCdnMiss(directCdnUrl)) {
        hadCdnMiss = true;
      } else {
        const blobOrCdnUrl = await preloadAudioUrl(directCdnUrl, {
          fetchImpl: activeFetch,
          timeoutMs: 1400,
          signature,
          signal,
        });
        if (blobOrCdnUrl) {
          const entry = {
            audioBuffer: null,
            arrayBuffer: null,
            audioUrl: blobOrCdnUrl,
            cdnUrl: directCdnUrl,
            cacheKey: null,
            provider: 'supabase_cdn',
          };
          setL1Entry(signature, entry);
          return { ok: true, mode: 'cdn_cache_hit', entry };
        }
        hadCdnMiss = true;
      }
    }

    // Tier 3: Network fetch -> `/api/audio/tts?format=url` (always 1.0x canonical CDN file)
    const headers = await getAuthHeaders();
    // Guest zero-wait skip: avoid guaranteed 401 RTT when no auth token exists
    if (!hasCustomFetch && isSupabaseConfigured && !headers.Authorization) {
      return { ok: false, fallback: true };
    }

    const reqController = !hasCustomFetch && !signal && typeof AbortController !== 'undefined'
      ? new AbortController()
      : null;
    const reqTimer = reqController ? setTimeout(() => reqController.abort(), 4500) : null;
    let response;
    try {
      response = await activeFetch('/api/audio/tts?format=url', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          text: cleanText,
          voice: resolvedVoice,
          rate: 1.0,
          format: 'url',
          ...(hadCdnMiss ? { skipCdnCheck: true } : {}),
        }),
        ...(signal || reqController ? { signal: signal || reqController.signal } : {}),
      });
    } finally {
      if (reqTimer !== null) clearTimeout(reqTimer);
    }

    if (!response || !response.ok) {
      return { ok: false, fallback: true };
    }

    const contentType = String(response.headers?.get?.('content-type') || '').toLowerCase();
    let arrayBuffer = null;
    let audioUrl = null;
    let cacheKey = null;
    let provider = null;
    let payloadStatus = null;

    if (contentType.includes('audio/') || typeof response.json !== 'function') {
      if (typeof response.arrayBuffer === 'function') {
        arrayBuffer = await response.arrayBuffer();
      }
      payloadStatus = 'binary_stream';
    } else {
      const payload = await response.json();
      if (payload?.status === 'client_fallback_required' || payload?.fallbackToWebSpeech) {
        return { ok: false, fallback: true };
      }

      payloadStatus = payload?.status || null;
      cacheKey = payload?.hash || payload?.cacheKey || null;
      provider = payload?.provider || null;
      audioUrl = payload?.url || payload?.audioUrl || null;

      if (audioUrl) clearCdnMiss(audioUrl);
      if (directCdnUrl) clearCdnMiss(directCdnUrl);

      if (payload?.audioBase64) {
        arrayBuffer = base64ToArrayBuffer(payload.audioBase64);
        // Immediately cache local blob URL keyed by CDN url so HTMLAudioElement avoids extra download RTT
        if (
          arrayBuffer &&
          audioUrl &&
          typeof Blob !== 'undefined' &&
          typeof URL !== 'undefined' &&
          typeof URL.createObjectURL === 'function'
        ) {
          try {
            const inlineBlobUrl = URL.createObjectURL(
              new Blob([arrayBuffer], { type: payload.contentType || 'audio/mpeg' })
            );
            setCachedBlobUrl(audioUrl, inlineBlobUrl);
          } catch {
            // ignore blob URL errors
          }
        }
        if (!audioUrl) {
          audioUrl = `data:${payload.contentType || 'audio/mpeg'};base64,${payload.audioBase64}`;
        }
      } else if (audioUrl && !/^https?:\/\//i.test(audioUrl) && preferWebAudio && getSharedAudioContext()) {
        // Fetch local/non-CDN audio buffer when Web Audio decoding is needed
        try {
          const binaryRes = await activeFetch(audioUrl);
          if (binaryRes?.ok && typeof binaryRes.arrayBuffer === 'function') {
            arrayBuffer = await binaryRes.arrayBuffer();
          }
        } catch {
          // Keep audioUrl for singleton HTMLAudioElement playback
        }
      }
    }

    if (!arrayBuffer && !audioUrl) {
      return { ok: false, fallback: true };
    }

    const audioBuffer = await tryDecodeAudioBuffer(arrayBuffer);
    const entry = {
      audioBuffer,
      arrayBuffer,
      audioUrl,
      cacheKey,
      provider,
    };

    setL1Entry(signature, entry);

    if (arrayBuffer) {
      void writeL2Cache(signature, arrayBuffer, { audioUrl, cacheKey, provider });
    }

    const mode =
      payloadStatus === 'hit'
        ? 'cdn_cache_hit'
        : payloadStatus === 'binary_stream'
          ? 'web_audio_stream'
          : 'cdn_synthesized';

    return { ok: true, mode, entry };
  })().finally(() => {
    inFlightMap.delete(signature);
  });

  inFlightMap.set(signature, task);
  return task;
}

/**
 * Play Chinese text through the 4-layer low-latency TTS pipeline.
 */
export async function playChineseTts(text, options = {}) {
  // MUST run synchronously before any `await` to unlock iOS Safari AudioContext
  unlockMobileAudio();

  const cleanText = normalizeClientTtsText(text);
  if (!cleanText) {
    return { ok: false, mode: 'empty' };
  }

  const functionalSettings = getTtsFunctionalSettings();
  const voice = options.voice || functionalSettings.voice;
  const resolvedVoice = resolveClientTtsVoice(voice, cleanText);
  const normalizedRate = normalizeClientTtsRate(
    options.rate !== undefined ? options.rate : functionalSettings.rate
  );

  if (!options._preserveSequence) {
    stopCurrentAudio();
  }
  const mySequenceId = activeSequenceId;

  const signature = buildClientTtsSignature(cleanText, resolvedVoice, normalizedRate);

  // Layer 1 (L1): In-Memory LRU Cache
  const l1Entry = getL1Entry(signature);
  if (l1Entry) {
    try {
      options.onPlaybackMode?.('cdn');
      await playCachedOrResolvedEntry(l1Entry, { ...options, rate: normalizedRate });
      return { ok: true, mode: 'memory_cache', audioUrl: l1Entry.audioUrl || null };
    } catch {
      memoryTtsCache.delete(signature);
    }
  }

  // Offline or non-Hanzi fast fallback to Web Speech API
  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  const hasHanzi = /[\u4e00-\u9fa5]/.test(cleanText);
  if (isOffline || !hasHanzi || cleanText.length > MAX_CLIENT_TTS_TEXT_LENGTH) {
    options.onPlaybackMode?.('device');
    return speakWithWebSpeechFallback(cleanText, {
      ...options,
      rate: normalizedRate,
    });
  }

  try {
    const resolved = await resolveTtsAsset(signature, {
      cleanText,
      resolvedVoice,
      normalizedRate,
      fetchFn: options.fetchImpl || fetch,
      hasCustomFetch: Boolean(options.fetchImpl),
      preferWebAudio: options.preferWebAudio !== false,
      signal: options.signal,
    });

    if (!options._preserveSequence && activeSequenceId !== mySequenceId) {
      return { ok: false, cancelled: true };
    }

    if (!resolved?.ok || !resolved.entry) {
      options.onPlaybackMode?.('device');
      return speakWithWebSpeechFallback(cleanText, {
        ...options,
        rate: normalizedRate,
      });
    }

    options.onPlaybackMode?.('cdn');
    await playCachedOrResolvedEntry(resolved.entry, { ...options, rate: normalizedRate });

    return {
      ok: true,
      mode: resolved.mode,
      audioUrl: resolved.entry.audioUrl || null,
      cacheKey: resolved.entry.cacheKey || null,
      provider: resolved.entry.provider || null,
    };
  } catch {
    options.onPlaybackMode?.('device');
    return speakWithWebSpeechFallback(cleanText, {
      ...options,
      rate: normalizedRate,
    });
  }
}

/**
 * Prefetch upcoming TTS items into L1/L2 cache with capped background concurrency (default: 2).
 * Completely fail-open on Private Mode / offline / unsupported browsers.
 */
export async function prefetchTtsItems(items = [], options = {}) {
  if (!Array.isArray(items) || items.length === 0) {
    return { prefetched: 0, skipped: 0, failed: 0 };
  }

  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  if (isOffline) {
    return { prefetched: 0, skipped: items.length, failed: 0 };
  }

  const functionalSettings = getTtsFunctionalSettings();
  const limit = Math.max(1, Math.min(2, Number(options.concurrency) || 2));
  const fetchFn = options.fetchImpl || (typeof fetch === 'function' ? fetch : null);
  if (!fetchFn) {
    return { prefetched: 0, skipped: items.length, failed: 0 };
  }

  const queue = [];
  const seenSignatures = new Set();
  let skipped = 0;

  for (const rawItem of items) {
    const item = typeof rawItem === 'string' ? { text: rawItem } : rawItem || {};
    const cleanText = normalizeClientTtsText(item.text);
    if (!cleanText || !/[\u4e00-\u9fa5]/.test(cleanText) || cleanText.length > MAX_CLIENT_TTS_TEXT_LENGTH) {
      skipped += 1;
      continue;
    }
    const resolvedVoice = resolveClientTtsVoice(item.voice || options.voice || functionalSettings.voice, cleanText);
    const normalizedRate = normalizeClientTtsRate(
      item.rate !== undefined
        ? item.rate
        : options.rate !== undefined
          ? options.rate
          : functionalSettings.rate
    );
    const signature = buildClientTtsSignature(cleanText, resolvedVoice, normalizedRate);

    if (memoryTtsCache.has(signature) || seenSignatures.has(signature)) {
      skipped += 1;
      continue;
    }
    seenSignatures.add(signature);
    queue.push({ signature, cleanText, resolvedVoice, normalizedRate });
  }

  let prefetched = 0;
  let failed = 0;
  let cursor = 0;

  async function worker() {
    while (cursor < queue.length) {
      const idx = cursor;
      cursor += 1;
      const task = queue[idx];
      try {
        const res = await resolveTtsAsset(task.signature, {
          cleanText: task.cleanText,
          resolvedVoice: task.resolvedVoice,
          normalizedRate: task.normalizedRate,
          fetchFn,
          hasCustomFetch: Boolean(options.fetchImpl),
          preferWebAudio: options.preferWebAudio !== false,
        });
        if (res?.ok) {
          prefetched += 1;
        } else {
          failed += 1;
        }
      } catch {
        failed += 1;
      }
    }
  }

  const workerCount = Math.min(limit, queue.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  return { prefetched, skipped, failed };
}

/**
 * Resolve speaker tag ('男' | '女' | 'male' | 'female') to Azure voice ID.
 */
export function resolveDialogueSpeakerVoice(speaker = '') {
  const normalized = String(speaker || '').trim().toLowerCase();
  if (normalized === '男' || normalized === 'male' || normalized === 'm' || normalized === 'nam') {
    return TTS_VOICE_ALIASES.male_standard;
  }
  return TTS_VOICE_ALIASES.female_standard;
}

/**
 * Play multi-turn Chinese dialogue sequence sequentially with automatic
 * Male ('男') / Female ('女') voice switching.
 */
export async function playDialogueSequence(turns = [], options = {}) {
  if (!Array.isArray(turns) || turns.length === 0) {
    return { ok: false, playedTurns: 0, reason: 'empty_sequence' };
  }

  unlockMobileAudio();
  stopCurrentAudio();
  const mySequenceId = activeSequenceId;
  let playedTurns = 0;

  for (let index = 0; index < turns.length; index += 1) {
    if (activeSequenceId !== mySequenceId) {
      return { ok: false, cancelled: true, playedTurns };
    }

    const turn = turns[index] || {};
    const turnText = normalizeClientTtsText(turn.text);
    if (!turnText) continue;

    const turnVoice = turn.voice || resolveDialogueSpeakerVoice(turn.speaker);
    const turnRate = turn.rate !== undefined ? turn.rate : options.rate;

    if (options.onTurnStart) {
      options.onTurnStart({ index, turn, voice: turnVoice });
    }

    await playChineseTts(turnText, {
      voice: turnVoice,
      rate: turnRate,
      fetchImpl: options.fetchImpl,
      _preserveSequence: true,
    });

    if (activeSequenceId !== mySequenceId) {
      return { ok: false, cancelled: true, playedTurns };
    }

    playedTurns += 1;
    if (options.onTurnEnd) {
      options.onTurnEnd({ index, turn, voice: turnVoice });
    }
  }

  if (options.onComplete) {
    options.onComplete({ playedTurns });
  }

  return { ok: true, playedTurns };
}

/**
 * Play a known CDN audio URL through the singleton HTMLAudioElement and LRU Blob cache.
 * Falls back cleanly to caller onError handler if playback or preload fails.
 */
export async function playCdnAudioUrl(url, { rate = 1.0, onStart, onEnd, onError, fetchImpl } = {}) {
  unlockMobileAudio();
  stopCurrentAudio();

  const cleanUrl = typeof url === 'string' ? url.trim() : '';
  if (!cleanUrl) {
    const err = new Error('Empty audio URL');
    onError?.(err);
    return { ok: false, mode: 'empty_url' };
  }

  const mySequenceId = activeSequenceId;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  activeFetchAbortController = controller;

  let playableUrl = getCachedBlobUrl(cleanUrl);
  if (!playableUrl) {
    playableUrl = await preloadAudioUrl(cleanUrl, {
      fetchImpl,
      signal: controller?.signal,
    });
  }

  if (activeFetchAbortController === controller) {
    activeFetchAbortController = null;
  }

  if (activeSequenceId !== mySequenceId) {
    return { ok: false, cancelled: true };
  }

  if (!playableUrl) {
    const err = new Error('CDN audio preload failed');
    onError?.(err);
    return { ok: false, mode: 'cdn_error' };
  }

  try {
    await playUrlOnSharedElement(playableUrl, { rate, onStart, onEnd });
    return { ok: true, mode: 'cdn_blob', audioUrl: playableUrl };
  } catch (err) {
    onError?.(err);
    return { ok: false, mode: 'cdn_error' };
  }
}

/**
 * Safely preload a single phrase from the static `hsk-audio` CDN only (0 calls to `/api/audio/tts`).
 */
export async function preloadCdnForText(text, { voice, fetchImpl } = {}) {
  const cleanText = normalizeClientTtsText(text);
  if (!cleanText || !/[\u4e00-\u9fa5]/.test(cleanText) || cleanText.length > MAX_CLIENT_TTS_TEXT_LENGTH) {
    return null;
  }

  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  if (isOffline) return null;

  const functionalSettings = getTtsFunctionalSettings();
  const resolvedVoice = resolveClientTtsVoice(voice || functionalSettings.voice, cleanText);
  const signature = buildClientTtsSignature(cleanText, resolvedVoice, 1.0);
  if (memoryTtsCache.has(signature)) {
    return memoryTtsCache.get(signature)?.audioUrl || null;
  }

  const directCdnUrl = await computeClientCdnAudioUrl(cleanText, resolvedVoice);
  if (!directCdnUrl) return null;

  const blobOrCdnUrl = await preloadAudioUrl(directCdnUrl, {
    fetchImpl,
    timeoutMs: 2500,
    signature,
  });
  if (blobOrCdnUrl) {
    setL1Entry(signature, {
      audioBuffer: null,
      arrayBuffer: null,
      audioUrl: blobOrCdnUrl,
      cdnUrl: directCdnUrl,
      cacheKey: null,
      provider: 'supabase_cdn',
    });
  }
  return blobOrCdnUrl;
}

/**
 * Lookahead CDN-only preload for a small list (e.g. N and N+1) with concurrency cap 2.
 */
export async function preloadCdnForTexts(texts = [], { voice, concurrency = 2, fetchImpl } = {}) {
  if (!Array.isArray(texts) || texts.length === 0) {
    return { prefetched: 0, skipped: 0 };
  }

  const uniqueTexts = Array.from(
    new Set(
      texts
        .map((t) => normalizeClientTtsText(typeof t === 'string' ? t : t?.text))
        .filter((t) => Boolean(t && /[\u4e00-\u9fa5]/.test(t) && t.length <= MAX_CLIENT_TTS_TEXT_LENGTH))
    )
  );

  if (uniqueTexts.length === 0) {
    return { prefetched: 0, skipped: texts.length };
  }

  const limit = Math.max(1, Math.min(2, Number(concurrency) || 2));
  let cursor = 0;
  let prefetched = 0;

  async function worker() {
    while (cursor < uniqueTexts.length) {
      const idx = cursor;
      cursor += 1;
      const res = await preloadCdnForText(uniqueTexts[idx], { voice, fetchImpl });
      if (res) prefetched += 1;
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, uniqueTexts.length) }, () => worker()));
  return { prefetched, skipped: uniqueTexts.length - prefetched };
}
