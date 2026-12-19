/**
 * =========================================================================
 * HANZI GO - YOUTUBE AUTO-TRANSCRIPT & DUAL-SUB AI HANDLER
 * =========================================================================
 * Routed via /api/ai/youtube-transcript (single Serverless Function).
 *
 * Modes:
 * - mode: 'scan' (default)
 *   1. Fetches real captionTracks from YouTube (watch page + InnerTube fallback).
 *   2. Parses exact timestamps from json3 / XML timedtext.
 *   3. Prioritizes Simplified/Traditional Chinese captions; falls back to
 *      English/Vietnamese captions if no Chinese track exists.
 *   4. Uses Gemini (server-side GEMINI_API_KEY) to produce accurate
 *      { zh, pinyin, vi } lines while preserving exact start_ms / end_ms.
 * - mode: 'enrich'
 *   Accepts user-pasted Chinese lines (with timestamps) and uses Gemini to
 *   generate tone-marked Pinyin and natural Vietnamese translation.
 * =========================================================================
 */

import { getGeminiApiKeys, markGeminiKeyRateLimited } from '../../_utils/aiProviderAdapter.js';
import { checkRateLimitAndQuota } from '../../_utils/distributedRateLimiter.js';
import {
  getSupabaseAdminClient,
  sendSafeServerError,
  verifyRequestAuth,
} from '../../_utils/supabaseServer.js';
import {
  applyCorsAllowlist,
  getTrustedClientIp,
} from '../../_utils/corsAndIp.js';
import {
  extractYouTubeVideoId,
  parseSubtitleText,
  normalizeSyncedLines,
} from '../../../src/utils/youtubeLyricsSync.ts';

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const DAILY_QUOTA_MAX_REQUESTS = 100;
const MAX_CUES = 400;
const AI_BATCH_SIZE = 40;
const FETCH_TIMEOUT_MS = 10_000;
const HANZI_CHAR_REGEX = /[\u4e00-\u9fff]/;
const NUMERIC_PINYIN_REGEX = /\b[a-zü]{1,6}[1-5]\b/i;

const ALLOWED_YT_HOSTNAMES = new Set([
  'www.youtube.com',
  'youtube.com',
  'm.youtube.com',
  'music.youtube.com',
]);

function isAiKillSwitchEnabled() {
  const flag = String(process.env.AI_TUTOR_KILL_SWITCH || '').trim().toLowerCase();
  return flag === 'true' || flag === '1' || flag === 'on';
}

function isAllowedYouTubeUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || ''));
    return parsed.protocol === 'https:' && ALLOWED_YT_HOSTNAMES.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const ANDROID_YT_UA =
  'com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip';
const ANDROID_CLIENT_VERSION = '20.10.38';

export function decodeHtmlEntities(input) {
  return String(input || '')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    });
}

function cleanCaptionLine(raw) {
  return decodeHtmlEntities(String(raw || ''))
    .replace(/<[^>]+>/g, '')
    .replace(/\u200b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isNoiseOnlyLine(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return true;
  if (/^[\[(（【]\s*(music|音乐|音樂|âm nhạc|applause|掌声|laughter|笑声|♪|♫|\s)+\s*[\])）】]$/i.test(trimmed)) {
    return true;
  }
  if (/^[♪♫♬♩\s.,!?，。！？、…—-]+$/.test(trimmed)) return true;
  return false;
}

/**
 * Safely extracts JSON object starting at a given opening brace index.
 */
function extractBalancedJson(source, startIndex) {
  if (startIndex < 0 || source[startIndex] !== '{') return null;
  let depth = 0;
  let inString = false;
  let escapeNext = false;

  for (let i = startIndex; i < source.length; i += 1) {
    const ch = source[i];
    if (inString) {
      if (escapeNext) {
        escapeNext = false;
      } else if (ch === '\\') {
        escapeNext = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        return source.slice(startIndex, i + 1);
      }
    }
  }
  return null;
}

export function extractCaptionTracksFromHtml(html) {
  const source = String(html || '');
  const marker = 'ytInitialPlayerResponse';
  const idx = source.indexOf(marker);
  if (idx !== -1) {
    const braceIdx = source.indexOf('{', idx);
    const jsonText = extractBalancedJson(source, braceIdx);
    if (jsonText) {
      try {
        const parsed = JSON.parse(jsonText);
        const tracks = parsed?.captions?.playerCaptionsTracklistRenderer?.captionTracks;
        if (Array.isArray(tracks) && tracks.length > 0) {
          return tracks;
        }
      } catch {
        // fall through to captionTracks direct scan
      }
    }
  }

  const directIdx = source.indexOf('"captionTracks":[');
  if (directIdx !== -1) {
    const arrStart = source.indexOf('[', directIdx);
    let depth = 0;
    let inString = false;
    let escapeNext = false;
    for (let i = arrStart; i < source.length; i += 1) {
      const ch = source[i];
      if (inString) {
        if (escapeNext) escapeNext = false;
        else if (ch === '\\') escapeNext = true;
        else if (ch === '"') inString = false;
        continue;
      }
      if (ch === '"') inString = true;
      else if (ch === '[') depth += 1;
      else if (ch === ']') {
        depth -= 1;
        if (depth === 0) {
          try {
            const parsed = JSON.parse(source.slice(arrStart, i + 1));
            if (Array.isArray(parsed)) return parsed;
          } catch {
            return [];
          }
          break;
        }
      }
    }
  }

  return [];
}

function scoreCaptionTrack(track) {
  const lang = String(track?.languageCode || '').toLowerCase();
  const isAsr = track?.kind === 'asr';
  let score = 0;

  if (lang === 'zh-hans' || lang === 'zh-cn' || lang === 'zh') score = 100;
  else if (lang === 'zh-hant' || lang === 'zh-tw' || lang === 'zh-hk') score = 92;
  else if (lang.startsWith('zh')) score = 88;
  else if (lang.startsWith('vi')) score = 60;
  else if (lang.startsWith('en')) score = 50;
  else score = 20;

  if (!isAsr) score += 8;
  return score;
}

export function pickBestCaptionTrack(tracks) {
  if (!Array.isArray(tracks) || tracks.length === 0) return null;
  const valid = tracks.filter((t) => typeof t?.baseUrl === 'string' && t.baseUrl.startsWith('https://'));
  if (valid.length === 0) return null;
  return [...valid].sort((a, b) => scoreCaptionTrack(b) - scoreCaptionTrack(a))[0];
}

export function parseYouTubeJson3Events(jsonData) {
  const events = Array.isArray(jsonData?.events) ? jsonData.events : [];
  const cues = [];

  for (const ev of events) {
    if (!Array.isArray(ev?.segs) || ev.segs.length === 0) continue;
    const text = cleanCaptionLine(ev.segs.map((s) => s?.utf8 || '').join(''));
    if (isNoiseOnlyLine(text)) continue;

    const startMs = Math.max(0, Math.round(Number(ev.tStartMs || 0)));
    const durationMs = Math.max(800, Math.round(Number(ev.dDurationMs || 2800)));
    cues.push({
      start_ms: startMs,
      end_ms: startMs + durationMs,
      text,
    });
  }

  return normalizeCueTimings(cues);
}

export function parseYouTubeXmlEvents(xmlText) {
  const source = String(xmlText || '');
  const cues = [];

  // Format 3 / srv3 XML: <p t="1200" d="2160">...</p> (milliseconds)
  const pTagRegex = /<p\s+([^>]*?)>([\s\S]*?)<\/p>/gi;
  let pMatch = pTagRegex.exec(source);
  while (pMatch !== null) {
    const attrs = pMatch[1];
    const body = cleanCaptionLine(pMatch[2]);
    if (!isNoiseOnlyLine(body)) {
      const tMatch = attrs.match(/\bt="([\d.]+)"/i);
      const dMatch = attrs.match(/\bd="([\d.]+)"/i);
      if (tMatch) {
        const startMs = Math.max(0, Math.round(Number(tMatch[1] || 0)));
        const durMs = Math.max(800, Math.round(Number(dMatch?.[1] || 2800)));
        cues.push({
          start_ms: startMs,
          end_ms: startMs + durMs,
          text: body,
        });
      }
    }
    pMatch = pTagRegex.exec(source);
  }

  if (cues.length > 0) {
    return normalizeCueTimings(cues);
  }

  // Legacy timedtext XML: <text start="0.5" dur="2.1">...</text> (seconds)
  const tagRegex = /<text\s+([^>]*?)>([\s\S]*?)<\/text>/gi;
  let match = tagRegex.exec(source);

  while (match !== null) {
    const attrs = match[1];
    const body = cleanCaptionLine(match[2]);
    if (!isNoiseOnlyLine(body)) {
      const startMatch = attrs.match(/start="([\d.]+)"/i);
      const durMatch = attrs.match(/dur="([\d.]+)"/i);
      const startMs = Math.max(0, Math.round(Number(startMatch?.[1] || 0) * 1000));
      const durMs = Math.max(800, Math.round(Number(durMatch?.[1] || 2.8) * 1000));
      cues.push({
        start_ms: startMs,
        end_ms: startMs + durMs,
        text: body,
      });
    }
    match = tagRegex.exec(source);
  }

  return normalizeCueTimings(cues);
}

export function mergeShortCaptionCues(cues) {
  if (!Array.isArray(cues) || cues.length <= 1) return cues || [];
  const merged = [];

  for (const cue of cues) {
    const prev = merged[merged.length - 1];
    if (
      prev &&
      prev.text === cue.text &&
      Math.abs(cue.start_ms - prev.start_ms) < 2500
    ) {
      prev.end_ms = Math.max(prev.end_ms, cue.end_ms);
      continue;
    }

    const gapMs = prev ? cue.start_ms - prev.end_ms : Infinity;
    const isShortFragment =
      prev &&
      HANZI_CHAR_REGEX.test(prev.text) &&
      HANZI_CHAR_REGEX.test(cue.text) &&
      prev.text.length < 10 &&
      prev.text.length + cue.text.length <= 22 &&
      gapMs >= -200 &&
      gapMs <= 350 &&
      !/[。！？.!?]$/.test(prev.text);

    if (isShortFragment) {
      prev.text = `${prev.text}${cue.text}`;
      prev.end_ms = Math.max(prev.end_ms, cue.end_ms);
    } else {
      merged.push({ ...cue });
    }
  }

  return merged;
}

function normalizeCueTimings(rawCues) {
  const sorted = [...rawCues].sort((a, b) => a.start_ms - b.start_ms);
  const merged = mergeShortCaptionCues(sorted);

  for (let i = 0; i < merged.length; i += 1) {
    const cur = merged[i];
    const next = merged[i + 1];
    if (next && cur.end_ms > next.start_ms) {
      cur.end_ms = Math.max(cur.start_ms + 400, next.start_ms);
    } else if (cur.end_ms <= cur.start_ms) {
      cur.end_ms = cur.start_ms + 2000;
    }
  }

  return merged.slice(0, MAX_CUES);
}

async function fetchWithTimeout(url, options = {}, timeoutMs = FETCH_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCaptionTracksViaWatchPage(videoId) {
  const url = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}&hl=zh-CN`;
  const res = await fetchWithTimeout(url, {
    headers: {
      'User-Agent': BROWSER_UA,
      'Accept-Language': 'zh-CN,zh;q=0.9,vi;q=0.8,en;q=0.7',
    },
  });
  if (!res.ok) return { tracks: [], meta: null };
  const html = await res.text();
  const tracks = extractCaptionTracksFromHtml(html);

  let title = '';
  let author = '';
  const apiKeyMatch = html.match(/"INNERTUBE_API_KEY":"([^"]+)"/);
  const apiKey = apiKeyMatch ? apiKeyMatch[1] : '';
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (titleMatch) {
    title = decodeHtmlEntities(titleMatch[1]).replace(/\s*-\s*YouTube\s*$/i, '').trim();
  }
  const authorMatch = html.match(/"author":"([^"]+)"/);
  if (authorMatch) {
    try {
      author = JSON.parse(`"${authorMatch[1]}"`);
    } catch {
      author = authorMatch[1];
    }
  }

  return { tracks, meta: { title, author }, apiKey };
}

async function fetchCaptionTracksViaInnerTube(videoId, apiKey = '') {
  const endpoint = apiKey
    ? `https://www.youtube.com/youtubei/v1/player?key=${encodeURIComponent(apiKey)}`
    : 'https://www.youtube.com/youtubei/v1/player?prettyPrint=false';

  const res = await fetchWithTimeout(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': ANDROID_YT_UA,
    },
    body: JSON.stringify({
      videoId,
      context: {
        client: {
          clientName: 'ANDROID',
          clientVersion: ANDROID_CLIENT_VERSION,
          hl: 'zh-CN',
        },
      },
    }),
  });
  if (!res.ok) return { tracks: [], meta: null };
  const data = await res.json();
  const tracks = data?.captions?.playerCaptionsTracklistRenderer?.captionTracks;
  const meta = {
    title: typeof data?.videoDetails?.title === 'string' ? data.videoDetails.title : '',
    author: typeof data?.videoDetails?.author === 'string' ? data.videoDetails.author : '',
  };
  return { tracks: Array.isArray(tracks) ? tracks : [], meta };
}

async function fetchAndParseTrackCues(baseUrl) {
  if (!isAllowedYouTubeUrl(baseUrl)) return [];
  const sep = baseUrl.includes('?') ? '&' : '?';
  const json3Url = baseUrl.includes('fmt=') ? baseUrl : `${baseUrl}${sep}fmt=json3`;

  const res = await fetchWithTimeout(json3Url, {
    headers: { 'User-Agent': ANDROID_YT_UA },
  });
  if (!res.ok) return [];

  const body = await res.text();
  if (!body.trim()) return [];

  if (body.trimStart().startsWith('{')) {
    try {
      return parseYouTubeJson3Events(JSON.parse(body));
    } catch {
      return [];
    }
  }

  return parseYouTubeXmlEvents(body);
}

function sanitizePinyinValue(raw) {
  const cleaned = cleanCaptionLine(raw);
  if (!cleaned || NUMERIC_PINYIN_REGEX.test(cleaned)) return '';
  return cleaned;
}

function toDualPayload(lines, fallbackTitle = '') {
  const normalized = normalizeSyncedLines(lines);
  return {
    lines: normalized,
    cues: normalized.map((l) => ({
      start_ms: Math.round(l.start * 1000),
      end_ms: Math.round(l.end * 1000),
      zh_raw: l.hanzi,
      pinyin_full: l.pinyin,
      vi_translation: l.vi,
    })),
    title: fallbackTitle,
  };
}

async function readCachedTranscriptFromDb(videoId) {
  try {
    const admin = getSupabaseAdminClient();
    if (!admin) return null;
    const { data, error } = await admin
      .from('immersion_videos')
      .select('title_zh, title_vi, channel_name, transcript_lines')
      .eq('source_type', 'youtube')
      .eq('external_video_id', videoId)
      .limit(1)
      .maybeSingle();

    if (error || !data || !Array.isArray(data.transcript_lines) || data.transcript_lines.length === 0) {
      return null;
    }

    const lines = normalizeSyncedLines(data.transcript_lines);
    const hasRichLines = lines.length > 0 && lines.some((l) => l.pinyin && l.vi);
    if (!hasRichLines) return null;

    return {
      title: data.title_zh || data.title_vi || videoId,
      author: data.channel_name || 'YouTube',
      lines,
    };
  } catch {
    return null;
  }
}

async function saveCachedTranscriptToDb({ videoId, title, author, lines }) {
  try {
    const admin = getSupabaseAdminClient();
    if (!admin || !Array.isArray(lines) || lines.length === 0) return;

    const { data: existing } = await admin
      .from('immersion_videos')
      .select('id')
      .eq('source_type', 'youtube')
      .eq('external_video_id', videoId)
      .limit(1)
      .maybeSingle();

    const lastEndSec = Math.max(60, Math.ceil(lines[lines.length - 1].end || 60));
    const safeTitle = String(title || `YouTube (${videoId})`).slice(0, 180);

    if (existing?.id) {
      await admin
        .from('immersion_videos')
        .update({
          title_zh: safeTitle,
          title_vi: safeTitle,
          channel_name: String(author || 'YouTube').slice(0, 120),
          duration_seconds: lastEndSec,
          transcript_lines: lines,
        })
        .eq('id', existing.id);
    } else {
      await admin.from('immersion_videos').insert({
        source_type: 'youtube',
        external_video_id: videoId,
        title_zh: safeTitle,
        title_vi: safeTitle,
        channel_name: String(author || 'YouTube').slice(0, 120),
        thumbnail_url: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        duration_seconds: lastEndSec,
        hsk_level: 3,
        topic_tags: ['YouTube'],
        speech_speed: 'normal',
        subtitles: [],
        transcript_lines: lines,
      });
    }
  } catch {
    // non-fatal if migration not yet applied or DB offline
  }
}

async function callGeminiEnrichBatch(cues, sourceLang, title) {
  const apiKeys = getGeminiApiKeys();
  if (apiKeys.length === 0) {
    throw new Error('NO_GEMINI_KEY');
  }

  const geminiModel = String(process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').replace(
    /^models\//,
    ''
  );
  const isChineseSource = String(sourceLang || '').toLowerCase().startsWith('zh') ||
    cues.some((c) => HANZI_CHAR_REGEX.test(c.text));

  const systemInstruction = isChineseSource
    ? `Bạn là chuyên gia ngôn ngữ học tiếng Trung – Việt của HanziGo.
Nhiệm vụ: Nhận mảng các câu thoại tiếng Trung (có index) từ video "${String(title || '').slice(0, 80)}".
Với mỗi câu, hãy trả về JSON array đúng số lượng phần tử và đúng thứ tự index:
[{"i": 0, "zh": "chữ Hán Giản thể đã chuẩn hóa dấu câu", "pinyin": "Pinyin có dấu thanh điệu Unicode chuẩn (KHÔNG dùng số)", "vi": "Bản dịch tiếng Việt tự nhiên, sát ngữ cảnh"}]
Quy tắc bắt buộc:
- Giữ nguyên ý nghĩa và đúng số lượng phần tử.
- Chuyển chữ Phồn thể sang Giản thể chuẩn nếu có.
- Pinyin phải có dấu thanh chuẩn (ví dụ: nǐ hǎo), tuyệt đối KHÔNG dùng ni3 hao3.
- Chỉ trả về JSON array hợp lệ, không kèm giải thích.`
    : `Bạn là chuyên gia ngôn ngữ học tiếng Trung – Việt của HanziGo.
Nhiệm vụ: Nhận mảng các câu thoại phụ đề (ngôn ngữ gốc: ${sourceLang || 'auto'}) từ video "${String(title || '').slice(0, 80)}".
Hãy chuyển ngữ từng câu sang tiếng Trung Giản thể tự nhiên kèm Pinyin dấu thanh và nghĩa tiếng Việt.
Trả về JSON array đúng số lượng và đúng thứ tự index:
[{"i": 0, "zh": "câu tiếng Trung Giản thể tự nhiên", "pinyin": "Pinyin có dấu thanh Unicode chuẩn (KHÔNG dùng số)", "vi": "nghĩa tiếng Việt tự nhiên"}]
Chỉ trả về JSON array hợp lệ, không kèm giải thích.`;

  const inputPayload = cues.map((cue, idx) => ({ i: idx, t: cue.text }));
  const payload = {
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents: [{ role: 'user', parts: [{ text: JSON.stringify(inputPayload) }] }],
    generationConfig: {
      temperature: 0.1,
      responseMimeType: 'application/json',
    },
  };

  let response = null;
  for (const currentKey of apiKeys) {
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${currentKey}`;
    response = await fetchWithTimeout(
      geminiUrl,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      20_000
    );

    if (response.ok || response.status === 400) break;
    if (response.status === 429 || response.status === 403) {
      markGeminiKeyRateLimited(currentKey);
    }
  }

  if (!response || !response.ok) {
    throw new Error(`GEMINI_ERROR_${response?.status || 500}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
  const parsed = JSON.parse(cleaned);
  return Array.isArray(parsed) ? parsed : [];
}

export function parseFlexibleTimestampMs(val, fallbackMs = 0) {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return Math.max(0, Math.round(val));
  }
  const str = String(val || '').trim().replace(',', '.');
  if (!str) return Math.max(0, Math.round(fallbackMs));
  if (/^\d+(\.\d+)?$/.test(str)) {
    return Math.max(0, Math.round(Number(str)));
  }
  const parts = str.split(':').map((p) => Number(p));
  if (parts.some((n) => !Number.isFinite(n))) return Math.max(0, Math.round(fallbackMs));
  if (parts.length === 3) {
    return Math.max(0, Math.round((parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000));
  }
  if (parts.length === 2) {
    return Math.max(0, Math.round((parts[0] * 60 + parts[1]) * 1000));
  }
  return Math.max(0, Math.round(fallbackMs));
}

export function normalizeGeminiYouTubeOutput(parsed) {
  const rawCues = Array.isArray(parsed?.cues)
    ? parsed.cues
    : Array.isArray(parsed)
      ? parsed
      : [];

  const cues = rawCues
    .map((item, idx) => {
      const zhRaw = cleanCaptionLine(item?.zh || item?.zh_raw || item?.text || '');
      if (!zhRaw) return null;
      const startMs = parseFlexibleTimestampMs(item?.start_ms ?? item?.start, idx * 4000);
      const rawEndMs = parseFlexibleTimestampMs(item?.end_ms ?? item?.end, startMs + 3500);
      const endMs = rawEndMs > startMs ? rawEndMs : startMs + 3000;
      return {
        start_ms: startMs,
        end_ms: endMs,
        zh_raw: zhRaw,
        pinyin_full: cleanCaptionLine(item?.pinyin || item?.pinyin_full || ''),
        vi_translation: cleanCaptionLine(item?.vi || item?.vi_translation || ''),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.start_ms - b.start_ms)
    .slice(0, MAX_CUES);

  for (let i = 0; i < cues.length; i += 1) {
    const next = cues[i + 1];
    if (next && cues[i].end_ms > next.start_ms) {
      cues[i].end_ms = Math.max(cues[i].start_ms + 400, next.start_ms);
    }
  }

  const rawVocab = Array.isArray(parsed?.vocabulary) ? parsed.vocabulary : [];
  const seen = new Set();
  const vocabulary = rawVocab
    .map((v) => {
      const hanzi = cleanCaptionLine(v?.hanzi || v?.word || '');
      if (!hanzi || seen.has(hanzi) || !HANZI_CHAR_REGEX.test(hanzi)) return null;
      seen.add(hanzi);
      const hskNum = Number(v?.hsk_level || 0);
      return {
        hanzi,
        pinyin: cleanCaptionLine(v?.pinyin || ''),
        han_viet: cleanCaptionLine(v?.han_viet || ''),
        meaning_vi: cleanCaptionLine(v?.meaning_vi || v?.vi || ''),
        hsk_level: hskNum >= 1 && hskNum <= 9 ? Math.round(hskNum) : undefined,
        example_zh: cleanCaptionLine(v?.example_zh || ''),
      };
    })
    .filter(Boolean)
    .slice(0, 40);

  return { cues, vocabulary };
}

async function callGeminiTranscribeYouTubeUrl({ videoId, title }) {
  const apiKeys = getGeminiApiKeys();
  if (apiKeys.length === 0) {
    throw new Error('NO_GEMINI_KEY');
  }

  const geminiModel = String(process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').replace(
    /^models\//,
    ''
  );
  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;

  const prompt = `Hãy nghe kỹ lời thoại / âm thanh trong video YouTube này (tiêu đề: "${String(title || '').slice(0, 100)}").
Nhiệm vụ:
1. Chép lời thoại thành từng câu ngắn giống lyrics nhạc kèm mốc thời gian start_ms và end_ms (tính bằng mili-giây).
   - Nếu video nói tiếng Trung: ghi chữ Hán Giản thể chuẩn, Pinyin dấu thanh Unicode (KHÔNG dùng số), nghĩa tiếng Việt tự nhiên.
   - Nếu video nói ngôn ngữ khác: dịch từng câu sang tiếng Trung Giản thể tự nhiên, kèm Pinyin dấu thanh Unicode và nghĩa tiếng Việt.
2. Trích xuất 10–25 từ vựng tiếng Trung quan trọng nhất xuất hiện trong video (ưu tiên từ hữu ích theo chuẩn HSK 1–9).

Chỉ trả về JSON hợp lệ theo đúng cấu trúc sau:
{
  "cues": [
    { "start_ms": 0, "end_ms": 3500, "zh": "...", "pinyin": "...", "vi": "..." }
  ],
  "vocabulary": [
    { "hanzi": "...", "pinyin": "...", "han_viet": "...", "meaning_vi": "...", "hsk_level": 3, "example_zh": "..." }
  ]
}`;

  const payload = {
    contents: [
      {
        role: 'user',
        parts: [
          {
            fileData: {
              fileUri: youtubeUrl,
              mimeType: 'video/*',
            },
          },
          { text: prompt },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.1,
      responseMimeType: 'application/json',
    },
  };

  let response = null;
  for (const currentKey of apiKeys) {
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${currentKey}`;
    response = await fetchWithTimeout(
      geminiUrl,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      45_000
    );

    if (response.ok || response.status === 400) break;
    if (response.status === 429 || response.status === 403) {
      markGeminiKeyRateLimited(currentKey);
    }
  }

  if (!response || !response.ok) {
    const details = response ? await response.text().catch(() => '') : '';
    throw new Error(`GEMINI_YOUTUBE_ERROR_${response?.status || 500}:${details.slice(0, 180)}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
  const parsed = JSON.parse(cleaned);
  return normalizeGeminiYouTubeOutput(parsed);
}

async function enrichCuesWithGemini(rawCues, sourceLang, title) {
  const output = rawCues.map((cue, idx) => ({
    index: idx,
    start: Math.round((cue.start_ms / 1000) * 1000) / 1000,
    end: Math.round((cue.end_ms / 1000) * 1000) / 1000,
    start_ms: cue.start_ms,
    end_ms: cue.end_ms,
    zh_raw: cue.text,
    hanzi: cue.text,
    pinyin_full: '',
    pinyin: '',
    vi_translation: '',
    vi: '',
  }));

  for (let offset = 0; offset < rawCues.length; offset += AI_BATCH_SIZE) {
    const slice = rawCues.slice(offset, offset + AI_BATCH_SIZE);
    try {
      const enriched = await callGeminiEnrichBatch(slice, sourceLang, title);
      for (let j = 0; j < slice.length; j += 1) {
        const item = enriched.find((e) => Number(e?.i ?? e?.index) === j) || enriched[j];
        if (!item) continue;
        const target = output[offset + j];
        if (typeof item.zh === 'string' && item.zh.trim()) {
          target.zh_raw = item.zh.trim();
          target.hanzi = item.zh.trim();
        }
        const safePinyin = sanitizePinyinValue(item.pinyin);
        if (safePinyin) {
          target.pinyin_full = safePinyin;
          target.pinyin = safePinyin;
        }
        if (typeof item.vi === 'string' && item.vi.trim()) {
          target.vi_translation = item.vi.trim();
          target.vi = item.vi.trim();
        }
      }
    } catch {
      // Partial batch failure degrades gracefully without discarding other batches
    }
  }

  return output;
}

export default async function handler(req, res) {
  if (applyCorsAllowlist(req, res, 'POST, OPTIONS')) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Chỉ chấp nhận POST' });

  try {
    const auth = await verifyRequestAuth(req);
    const clientIp = getTrustedClientIp(req);
    const rateKey = auth?.authenticated && auth?.user?.id
      ? `yt_sub:u:${auth.user.id}`
      : `yt_sub:ip:${clientIp}`;

    const limitCheck = await checkRateLimitAndQuota({
      clientKey: rateKey,
      windowMs: RATE_LIMIT_WINDOW_MS,
      maxRequests: RATE_LIMIT_MAX_REQUESTS,
      dailyQuotaMax: DAILY_QUOTA_MAX_REQUESTS,
      prefix: 'hanzigo:ytsub',
    });

    if (!limitCheck.allowed) {
      return res.status(429).json({
        ok: false,
        error: 'RATE_LIMITED',
        message: 'Bạn thao tác hơi nhanh. Vui lòng thử lại sau ít giây.',
      });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const mode = body.mode === 'enrich' ? 'enrich' : 'scan';
    const title = String(body.title || '').slice(0, 120);
    const pastedSubtitleText = typeof body.pastedSubtitleText === 'string'
      ? body.pastedSubtitleText.trim()
      : '';

    if (mode === 'enrich') {
      if (isAiKillSwitchEnabled()) {
        return res.status(503).json({
          ok: false,
          code: 'AI_KILL_SWITCH',
          error: 'AI_KILL_SWITCH',
          message: 'Tính năng AI dịch phụ đề đang tạm bảo trì. Bạn vẫn có thể xem phụ đề gốc.',
        });
      }
      if (!auth?.authenticated) {
        return res.status(401).json({
          ok: false,
          error: 'AUTH_REQUIRED',
          message: 'Vui lòng đăng nhập để dùng AI tạo Pinyin & dịch nghĩa tiếng Việt.',
        });
      }

      const incoming = Array.isArray(body.cues) ? body.cues.slice(0, MAX_CUES) : [];
      const sanitized = incoming
        .map((c, idx) => ({
          start_ms: Math.max(0, Math.round(Number(c?.start_ms ?? idx * 4000))),
          end_ms: Math.max(
            Math.round(Number(c?.start_ms ?? idx * 4000)) + 500,
            Math.round(Number(c?.end_ms ?? (idx + 1) * 4000))
          ),
          text: cleanCaptionLine(c?.zh_raw || c?.hanzi || c?.text || ''),
        }))
        .filter((c) => c.text.length > 0);

      if (sanitized.length === 0) {
        return res.status(400).json({
          ok: false,
          error: 'EMPTY_CUES',
          message: 'Không có dòng phụ đề hợp lệ để AI xử lý.',
        });
      }

      const enrichedCues = await enrichCuesWithGemini(sanitized, 'zh', title);
      const dual = toDualPayload(enrichedCues, title);
      return res.status(200).json({
        ok: true,
        mode: 'enrich',
        aiEnriched: true,
        cached: false,
        lines: dual.lines,
        cues: dual.cues,
      });
    }

    const videoId = extractYouTubeVideoId(body.videoInput || body.videoId || '');
    if (!videoId) {
      return res.status(400).json({
        ok: false,
        code: 'INVALID_VIDEO_ID',
        error: 'INVALID_VIDEO_ID',
        message: 'Link hoặc mã video YouTube không hợp lệ (cần đúng 11 ký tự).',
      });
    }

    // 1. Cache-First on Supabase (0 AI token, works even when AI_TUTOR_KILL_SWITCH is ON)
    if (!pastedSubtitleText) {
      const cached = await readCachedTranscriptFromDb(videoId);
      if (cached) {
        const dual = toDualPayload(cached.lines, cached.title);
        return res.status(200).json({
          ok: true,
          videoId,
          title: cached.title,
          cached: true,
          aiEnriched: true,
          meta: { title: cached.title, author: cached.author },
          lines: dual.lines,
          cues: dual.cues,
        });
      }
    }

    // 2. If user provided pastedSubtitleText (.SRT/.VTT/YouTube copy-paste), parse immediately
    if (pastedSubtitleText) {
      const parsedRaw = parseSubtitleText(pastedSubtitleText).slice(0, MAX_CUES);
      if (parsedRaw.length === 0) {
        return res.status(400).json({
          ok: false,
          code: 'EMPTY_PASTED_SUBTITLE',
          message: 'Không đọc được dòng phụ đề nào. Hãy kiểm tra lại định dạng .SRT / .VTT hoặc bản chép lời YouTube.',
        });
      }

      const rawCuesForAi = parsedRaw.map((l) => ({
        start_ms: Math.round(l.start * 1000),
        end_ms: Math.round(l.end * 1000),
        text: l.hanzi,
      }));

      const hasGeminiKey = getGeminiApiKeys().length > 0;
      if (isAiKillSwitchEnabled()) {
        const dual = toDualPayload(parsedRaw.map((l) => ({ ...l, pinyin: '', vi: '' })), title || videoId);
        return res.status(503).json({
          ok: false,
          code: 'AI_KILL_SWITCH',
          message: 'AI dịch phụ đề đang tạm bảo trì. Hệ thống đã nạp phụ đề gốc để bạn xem trước.',
          lines: dual.lines,
          cues: dual.cues,
        });
      }

      if (Boolean(auth?.authenticated) && hasGeminiKey) {
        const enriched = await enrichCuesWithGemini(rawCuesForAi, 'zh', title || videoId);
        const dual = toDualPayload(enriched, title || videoId);
        await saveCachedTranscriptToDb({ videoId, title: title || videoId, author: 'YouTube', lines: dual.lines });
        return res.status(200).json({
          ok: true,
          videoId,
          title: title || videoId,
          cached: false,
          aiEnriched: true,
          lines: dual.lines,
          cues: dual.cues,
        });
      }

      const dual = toDualPayload(parsedRaw.map((l) => ({ ...l, pinyin: '', vi: '' })), title || videoId);
      return res.status(200).json({
        ok: true,
        videoId,
        title: title || videoId,
        cached: false,
        aiEnriched: false,
        requiresAuth: !auth?.authenticated,
        lines: dual.lines,
        cues: dual.cues,
      });
    }

    // 3. Enforce kill-switch before calling external AI for uncached YouTube videos
    if (isAiKillSwitchEnabled()) {
      return res.status(503).json({
        ok: false,
        code: 'AI_KILL_SWITCH',
        message: 'Tính năng tự dịch phụ đề AI đang tạm bảo trì. Hãy dán phụ đề có sẵn hoặc thử lại sau.',
      });
    }

    let foundTracks = [];
    let videoMeta = { title: '', author: '' };
    let innerTubeApiKey = '';
    let watchTracks = [];

    try {
      const watchResult = await fetchCaptionTracksViaWatchPage(videoId);
      watchTracks = watchResult.tracks;
      innerTubeApiKey = watchResult.apiKey || '';
      if (watchResult.meta?.title) videoMeta.title = watchResult.meta.title;
      if (watchResult.meta?.author) videoMeta.author = watchResult.meta.author;
    } catch {
      // continue to InnerTube attempt without key
    }

    try {
      const innerResult = await fetchCaptionTracksViaInnerTube(videoId, innerTubeApiKey);
      foundTracks = innerResult.tracks;
      if (!videoMeta.title && innerResult.meta?.title) videoMeta.title = innerResult.meta.title;
      if (!videoMeta.author && innerResult.meta?.author) videoMeta.author = innerResult.meta.author;
    } catch {
      // fall back to watchTracks
    }

    if (foundTracks.length === 0 && watchTracks.length > 0) {
      foundTracks = watchTracks;
    }

    const bestTrack = pickBestCaptionTrack(foundTracks);
    const hasGeminiKey = getGeminiApiKeys().length > 0;
    const isAuthenticated = Boolean(auth?.authenticated);
    const resolvedTitle = title || videoMeta.title || videoId;

    if (!bestTrack) {
      return res.status(422).json({
        ok: false,
        code: 'CAPTION_UNAVAILABLE',
        error: 'CAPTION_UNAVAILABLE',
        message:
          'Video này tắt phụ đề CC hoặc YouTube tạm chặn tự động. Hãy dán phụ đề .SRT/.VTT hoặc bản chép lời YouTube vào ô bên dưới.',
        meta: videoMeta,
      });
    }

    const rawCues = await fetchAndParseTrackCues(bestTrack.baseUrl);
    if (rawCues.length === 0) {
      return res.status(422).json({
        ok: false,
        code: 'CAPTION_UNAVAILABLE',
        error: 'CAPTION_UNAVAILABLE',
        message:
          'Video này tắt phụ đề CC hoặc YouTube tạm chặn tự động. Hãy dán phụ đề .SRT/.VTT hoặc bản chép lời YouTube vào ô bên dưới.',
        meta: videoMeta,
      });
    }

    const sourceLang = String(bestTrack.languageCode || 'zh');
    const isAsr = bestTrack.kind === 'asr';
    const canRunAi = isAuthenticated && hasGeminiKey;

    if (canRunAi) {
      const enrichedCues = await enrichCuesWithGemini(rawCues, sourceLang, resolvedTitle);
      const dual = toDualPayload(enrichedCues, resolvedTitle);
      await saveCachedTranscriptToDb({
        videoId,
        title: resolvedTitle,
        author: videoMeta.author || 'YouTube',
        lines: dual.lines,
      });
      return res.status(200).json({
        ok: true,
        videoId,
        title: resolvedTitle,
        sourceLang,
        isAsr,
        cached: false,
        aiEnriched: true,
        requiresAuth: false,
        meta: videoMeta,
        lines: dual.lines,
        cues: dual.cues,
      });
    }

    const dual = toDualPayload(
      rawCues.map((c) => ({
        start: c.start_ms / 1000,
        end: c.end_ms / 1000,
        hanzi: c.text,
        pinyin: '',
        vi: '',
      })),
      resolvedTitle
    );

    return res.status(200).json({
      ok: true,
      videoId,
      title: resolvedTitle,
      sourceLang,
      isAsr,
      cached: false,
      aiEnriched: false,
      requiresAuth: !isAuthenticated,
      meta: videoMeta,
      lines: dual.lines,
      cues: dual.cues,
    });
  } catch (err) {
    return sendSafeServerError(res, 'Không thể quét phụ đề YouTube lúc này.', err);
  }
}
