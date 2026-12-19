import { supabase, isSupabaseConfigured } from '../supabase/config.js';
import { recordLearningEvent } from './learningDataService.ts';
import { getUserStorageKey } from '../utils/gamification.js';
import { tokenizeChineseText, type ReadingToken } from '../utils/chineseTokenizer.ts';
import { saveWordToDeck, type DictionaryEntry } from './dictionaryService.ts';

export type VideoSourceType = 'youtube' | 'mp4_storage';
export type VideoSpeechSpeed = 'slow' | 'normal' | 'fast';

export interface SubtitleCueToken extends ReadingToken {
  meaning_vi?: string;
}

export interface SubtitleCue {
  cue_index: number;
  start_ms: number;
  end_ms: number;
  zh_raw: string;
  pinyin_full: string;
  vi_translation: string;
  grammar_notes?: string[];
  tokens: SubtitleCueToken[];
}

export interface VideoVocabularyItem {
  hanzi: string;
  pinyin: string;
  han_viet?: string;
  meaning_vi: string;
  hsk_level?: number;
  example_zh?: string;
}

export interface ImmersionVideo {
  id: string;
  source_type: VideoSourceType;
  external_video_id: string;
  title_zh: string;
  title_vi: string;
  channel_name: string;
  thumbnail_url: string;
  duration_seconds: number;
  hsk_level: number;
  topic_tags: string[];
  speech_speed: VideoSpeechSpeed;
  subtitles: SubtitleCue[];
  vocabulary?: VideoVocabularyItem[];
}

export interface UserVideoProgress {
  last_position_ms: number;
  saved_cues_indices: number[];
  shadowed_cues_indices: number[];
  completed: boolean;
  updated_at: string;
}

const STORAGE_VIDEO_PROGRESS_PREFIX = 'hanzigo_video_progress_';
const STORAGE_CUSTOM_VIDEOS_KEY = 'hanzigo_custom_youtube_videos_v1';

function buildSubtitleCue(
  cue_index: number,
  start_ms: number,
  end_ms: number,
  zh_raw: string,
  pinyin_full: string,
  vi_translation: string,
  grammar_notes: string[] = []
): SubtitleCue {
  const tokens = tokenizeChineseText(zh_raw).map((t) => ({
    ...t,
    meaning_vi: t.meaning_vi || '',
  }));

  const resolvedPinyin =
    pinyin_full.trim() ||
    tokens
      .map((t) => (t.is_punctuation ? t.text : t.pinyin || t.text))
      .join(' ')
      .replace(/\s+([，。！？；：、,.!?;:])/g, '$1');

  return {
    cue_index,
    start_ms,
    end_ms,
    zh_raw,
    pinyin_full: resolvedPinyin,
    vi_translation,
    grammar_notes,
    tokens,
  };
}

/**
 * Extract a valid 11-character YouTube video ID from any YouTube URL or raw ID.
 */
export function parseYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(withProtocol);
    const host = url.hostname.replace(/^www\./i, '').toLowerCase();

    let candidate: string | null = null;
    if (host === 'youtu.be') {
      candidate = url.pathname.split('/').filter(Boolean)[0] || null;
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com' || host === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') {
        candidate = url.searchParams.get('v');
      } else {
        const parts = url.pathname.split('/').filter(Boolean);
        if (parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live' || parts[0] === 'v') {
          candidate = parts[1] || null;
        }
      }
    }

    if (candidate && /^[a-zA-Z0-9_-]{11}$/.test(candidate)) {
      return candidate;
    }
  } catch {
    return null;
  }

  return null;
}

function parseTimestampToMs(raw: string): number {
  const cleaned = raw.trim().replace(',', '.');
  const parts = cleaned.split(':').map((p) => Number(p));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 3) {
    return Math.round((parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000);
  }
  if (parts.length === 2) {
    return Math.round((parts[0] * 60 + parts[1]) * 1000);
  }
  return 0;
}

/**
 * Parse SRT, WebVTT, or plain Chinese lines (optionally "中文 | Tiếng Việt") into SubtitleCue[].
 */
export function parseSubtitlesInput(rawText: string): SubtitleCue[] {
  const normalized = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!normalized) return [];

  const timeRangeRegex =
    /(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d{1,3})?)\s*-->\s*(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d{1,3})?)/;

  if (timeRangeRegex.test(normalized)) {
    const blocks = normalized
      .replace(/^WEBVTT[^\n]*\n*/i, '')
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .filter(Boolean);

    const cues: SubtitleCue[] = [];
    for (const block of blocks) {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      const timeLineIdx = lines.findIndex((l) => timeRangeRegex.test(l));
      if (timeLineIdx === -1) continue;

      const match = lines[timeLineIdx].match(timeRangeRegex);
      if (!match) continue;

      const startMs = parseTimestampToMs(match[1]);
      const endMs = Math.max(startMs + 500, parseTimestampToMs(match[2]));
      const textLines = lines.slice(timeLineIdx + 1).map((l) => l.replace(/<[^>]+>/g, '').trim()).filter(Boolean);
      if (textLines.length === 0) continue;

      const zhRaw = textLines[0];
      const viTranslation = textLines.length >= 2 ? textLines[textLines.length - 1] : '';
      const pinyinFull = textLines.length >= 3 ? textLines[1] : '';

      cues.push(
        buildSubtitleCue(cues.length, startMs, endMs, zhRaw, pinyinFull, viTranslation)
      );
    }
    return cues;
  }

  // Fallback: plain lines ("中文 | Nghĩa tiếng Việt" or just "中文")
  const plainLines = normalized
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  return plainLines.map((line, idx) => {
    const [zhPart, viPart = ''] = line.split('|').map((s) => s.trim());
    const startMs = idx * 5000;
    const endMs = startMs + 5000;
    return buildSubtitleCue(idx, startMs, endMs, zhPart, '', viPart);
  });
}

export async function fetchYouTubeOEmbedMeta(videoId: string): Promise<{
  title?: string;
  author_name?: string;
  thumbnail_url?: string;
} | null> {
  if (typeof fetch === 'undefined') return null;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 4000) : null;
  try {
    const targetUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(targetUrl)}&format=json`,
      controller ? { signal: controller.signal } : undefined
    );
    if (!res.ok) return null;
    const data = await res.json();
    return {
      title: typeof data?.title === 'string' ? data.title : undefined,
      author_name: typeof data?.author_name === 'string' ? data.author_name : undefined,
      thumbnail_url: typeof data?.thumbnail_url === 'string' ? data.thumbnail_url : undefined,
    };
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export function getCustomYouTubeVideos(
  user?: { id?: string | null; uid?: string | null } | null
): ImmersionVideo[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const scopedKey = getUserStorageKey(STORAGE_CUSTOM_VIDEOS_KEY, user);
    const raw = localStorage.getItem(scopedKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ImmersionVideo[]) : [];
  } catch {
    return [];
  }
}

function persistCustomYouTubeVideos(
  videos: ImmersionVideo[],
  user?: { id?: string | null; uid?: string | null } | null
): ImmersionVideo[] {
  try {
    if (typeof localStorage !== 'undefined') {
      const scopedKey = getUserStorageKey(STORAGE_CUSTOM_VIDEOS_KEY, user);
      localStorage.setItem(scopedKey, JSON.stringify(videos));
    }
  } catch {
    // ignore storage errors
  }
  return videos;
}

export interface AiTranscriptCueInput {
  start_ms: number;
  end_ms: number;
  zh_raw: string;
  pinyin_full?: string;
  vi_translation?: string;
}

export interface AutoTranscriptResult {
  ok: boolean;
  code?: string;
  cached?: boolean;
  sourceLang?: string;
  sourceMode?: string;
  isAsr?: boolean;
  aiEnriched?: boolean;
  requiresAuth?: boolean;
  error?: string;
  message?: string;
  meta?: { title?: string; author?: string };
  cues: SubtitleCue[];
  vocabulary?: VideoVocabularyItem[];
}

export function buildSubtitleCuesFromAiItems(items: AiTranscriptCueInput[]): SubtitleCue[] {
  return items
    .filter((item) => typeof item?.zh_raw === 'string' && item.zh_raw.trim().length > 0)
    .map((item, idx) =>
      buildSubtitleCue(
        idx,
        Math.max(0, Math.round(Number(item.start_ms || 0))),
        Math.max(
          Math.round(Number(item.start_ms || 0)) + 500,
          Math.round(Number(item.end_ms || (idx + 1) * 3500))
        ),
        item.zh_raw.trim(),
        String(item.pinyin_full || '').trim(),
        String(item.vi_translation || '').trim()
      )
    );
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  try {
    if (isSupabaseConfigured && supabase?.auth?.getSession) {
      const { data } = await supabase.auth.getSession();
      const token = data?.session?.access_token;
      if (token) headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // ignore auth lookup errors and proceed without Bearer token
  }
  return headers;
}

export async function fetchYouTubeAutoSubtitles(params: {
  videoId: string;
  title?: string;
  channelName?: string;
  pastedSubtitleText?: string;
}): Promise<AutoTranscriptResult> {
  if (typeof fetch === 'undefined') {
    return { ok: false, error: 'NO_FETCH', message: 'Môi trường không hỗ trợ tải phụ đề.', cues: [] };
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 55_000) : null;

  try {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/ai/youtube-transcript', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        mode: 'scan',
        videoId: params.videoId,
        videoInput: params.videoId,
        title: params.title || '',
        channelName: params.channelName || '',
        ...(params.pastedSubtitleText ? { pastedSubtitleText: params.pastedSubtitleText } : {}),
      }),
      signal: controller?.signal,
    });

    const data = await res.json().catch(() => null);
    if (!data || typeof data !== 'object') {
      return {
        ok: false,
        code: `HTTP_${res.status}`,
        error: `HTTP_${res.status}`,
        message: 'Không nhận được phản hồi hợp lệ từ máy chủ quét phụ đề.',
        cues: [],
      };
    }

    const rawList = Array.isArray(data.cues)
      ? data.cues
      : Array.isArray(data.lines)
        ? data.lines.map((l: { start?: number; end?: number; hanzi?: string; pinyin?: string; vi?: string }) => ({
            start_ms: Math.round(Number(l.start || 0) * 1000),
            end_ms: Math.round(Number(l.end || 0) * 1000),
            zh_raw: String(l.hanzi || ''),
            pinyin_full: String(l.pinyin || ''),
            vi_translation: String(l.vi || ''),
          }))
        : [];

    if (!data.ok || rawList.length === 0) {
      return {
        ok: false,
        code: typeof data.code === 'string' ? data.code : typeof data.error === 'string' ? data.error : 'CAPTION_UNAVAILABLE',
        error: typeof data.error === 'string' ? data.error : 'CAPTION_UNAVAILABLE',
        message:
          typeof data.message === 'string'
            ? data.message
            : 'Video này tắt phụ đề CC hoặc YouTube tạm chặn tự động. Hãy dán phụ đề .SRT/.VTT hoặc bản chép lời YouTube vào ô bên dưới.',
        meta: data.meta,
        cues: buildSubtitleCuesFromAiItems(rawList as AiTranscriptCueInput[]),
      };
    }

    return {
      ok: true,
      cached: Boolean(data.cached),
      sourceLang: typeof data.sourceLang === 'string' ? data.sourceLang : undefined,
      sourceMode: typeof data.sourceMode === 'string' ? data.sourceMode : undefined,
      isAsr: Boolean(data.isAsr),
      aiEnriched: Boolean(data.aiEnriched),
      requiresAuth: Boolean(data.requiresAuth),
      meta: data.meta,
      cues: buildSubtitleCuesFromAiItems(rawList as AiTranscriptCueInput[]),
      vocabulary: Array.isArray(data.vocabulary) ? (data.vocabulary as VideoVocabularyItem[]) : undefined,
    };
  } catch {
    return {
      ok: false,
      error: 'NETWORK_ERROR',
      message: 'Kết nối quét phụ đề bị gián đoạn. Bạn có thể bấm Quét lại hoặc dán phụ đề thủ công.',
      cues: [],
    };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function enrichSubtitlesWithAi(params: {
  cues: SubtitleCue[];
  title?: string;
}): Promise<AutoTranscriptResult> {
  if (typeof fetch === 'undefined' || params.cues.length === 0) {
    return { ok: false, error: 'EMPTY_CUES', message: 'Chưa có câu thoại để AI bổ sung Pinyin & nghĩa.', cues: [] };
  }

  try {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/ai/youtube-transcript', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        mode: 'enrich',
        title: params.title || '',
        cues: params.cues.map((c) => ({
          start_ms: c.start_ms,
          end_ms: c.end_ms,
          zh_raw: c.zh_raw,
        })),
      }),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok || !Array.isArray(data.cues)) {
      return {
        ok: false,
        error: typeof data?.error === 'string' ? data.error : `HTTP_${res.status}`,
        message:
          typeof data?.message === 'string'
            ? data.message
            : 'Không thể tạo Pinyin & nghĩa bằng AI lúc này.',
        requiresAuth: res.status === 401,
        cues: [],
      };
    }

    return {
      ok: true,
      aiEnriched: true,
      cues: buildSubtitleCuesFromAiItems(data.cues as AiTranscriptCueInput[]),
    };
  } catch {
    return {
      ok: false,
      error: 'NETWORK_ERROR',
      message: 'Mất kết nối khi gọi AI tạo Pinyin & nghĩa.',
      cues: [],
    };
  }
}

export function createCustomYouTubeVideo(params: {
  videoId: string;
  title?: string;
  channelName?: string;
  thumbnailUrl?: string;
  hskLevel?: number;
  rawSubtitles?: string;
  cues?: SubtitleCue[];
}): ImmersionVideo {
  const subtitles =
    Array.isArray(params.cues) && params.cues.length > 0
      ? params.cues
      : params.rawSubtitles
        ? parseSubtitlesInput(params.rawSubtitles)
        : [];
  const lastCueEndSec =
    subtitles.length > 0 ? Math.ceil(subtitles[subtitles.length - 1].end_ms / 1000) : 600;
  const cleanTitle = params.title?.trim() || `YouTube (${params.videoId})`;

  return {
    id: `yt-${params.videoId}-${Date.now()}`,
    source_type: 'youtube',
    external_video_id: params.videoId,
    title_zh: cleanTitle,
    title_vi: cleanTitle,
    channel_name: params.channelName?.trim() || 'YouTube',
    thumbnail_url:
      params.thumbnailUrl?.trim() || `https://i.ytimg.com/vi/${params.videoId}/hqdefault.jpg`,
    duration_seconds: Math.max(60, lastCueEndSec),
    hsk_level: params.hskLevel ?? 3,
    topic_tags: ['YouTube'],
    speech_speed: 'normal',
    subtitles,
  };
}

export function saveCustomYouTubeVideo(
  video: ImmersionVideo,
  user?: { id?: string | null; uid?: string | null } | null
): ImmersionVideo[] {
  const existing = getCustomYouTubeVideos(user).filter(
    (v) => v.external_video_id !== video.external_video_id && v.id !== video.id
  );
  return persistCustomYouTubeVideos([video, ...existing], user);
}

export function updateCustomYouTubeVideoCues(
  videoId: string,
  subtitles: SubtitleCue[],
  user?: { id?: string | null; uid?: string | null } | null,
  vocabulary?: VideoVocabularyItem[]
): ImmersionVideo[] {
  const existing = getCustomYouTubeVideos(user);
  const updated = existing.map((v) => {
    if (v.id !== videoId) return v;
    const lastCueEndSec =
      subtitles.length > 0 ? Math.ceil(subtitles[subtitles.length - 1].end_ms / 1000) : v.duration_seconds;
    return {
      ...v,
      duration_seconds: Math.max(v.duration_seconds, lastCueEndSec),
      subtitles,
      ...(Array.isArray(vocabulary) && vocabulary.length > 0 ? { vocabulary } : {}),
    };
  });
  return persistCustomYouTubeVideos(updated, user);
}

/**
 * Save an extracted vocabulary item directly into the user's SRS deck.
 */
export async function saveVideoVocabToSRS(params: {
  item: VideoVocabularyItem;
  video: ImmersionVideo;
  user?: { id?: string | null } | null;
}): Promise<void> {
  const { item, video, user } = params;
  const entry: DictionaryEntry = {
    id: `vidvoc_${item.hanzi}_${video.external_video_id}`,
    simplified: item.hanzi,
    traditional: item.hanzi,
    pinyin_display: item.pinyin || '',
    pinyin_numeric: item.pinyin || '',
    pinyin_clean: (item.pinyin || item.hanzi).replace(/[^a-zA-Z0-9]/g, '').toLowerCase(),
    han_viet: item.han_viet || '',
    hsk_2_level: item.hsk_level && item.hsk_level <= 6 ? item.hsk_level : null,
    hsk_3_level: item.hsk_level || null,
    frequency_rank: 5000,
    pos_meanings: [
      {
        pos: 'n',
        definitions_vi: [item.meaning_vi || 'Từ vựng trích xuất từ video YouTube'],
        definitions_en: [],
        collocations: [],
      },
    ],
    decomposition: null,
    measure_words: [],
    synonyms_antonyms: { synonyms: [], antonyms: [] },
    examples: item.example_zh
      ? [{ hanzi: item.example_zh, pinyin: '', vi: '', hsk_level: item.hsk_level || video.hsk_level }]
      : [],
  };
  await saveWordToDeck(entry, user);
}

export function updateCustomYouTubeVideoSubtitles(
  videoId: string,
  rawSubtitles: string,
  user?: { id?: string | null; uid?: string | null } | null
): ImmersionVideo[] {
  const subtitles = parseSubtitlesInput(rawSubtitles);
  return updateCustomYouTubeVideoCues(videoId, subtitles, user);
}

export function deleteCustomYouTubeVideo(
  videoId: string,
  user?: { id?: string | null; uid?: string | null } | null
): ImmersionVideo[] {
  const filtered = getCustomYouTubeVideos(user).filter((v) => v.id !== videoId);
  return persistCustomYouTubeVideos(filtered, user);
}

const BUILT_IN_VIDEOS: ImmersionVideo[] = [];

export function getBuiltInVideos(): ImmersionVideo[] {
  return BUILT_IN_VIDEOS;
}

export async function listImmersionVideos(
  user?: { id?: string | null; uid?: string | null } | null
): Promise<ImmersionVideo[]> {
  const customVideos = getCustomYouTubeVideos(user);
  if (!isSupabaseConfigured || !supabase) {
    return customVideos;
  }

  try {
    const uid = user?.id || user?.uid || null;
    const { data, error } = await supabase
      .from('immersion_videos')
      .select('*')
      .order('hsk_level', { ascending: true });

    if (error || !Array.isArray(data) || data.length === 0) {
      return customVideos;
    }

    const remoteVideos = data
      .filter((row) => {
        const owner = row.user_id || row.created_by;
        if (!owner) return true;
        return Boolean(uid && owner === uid);
      })
      .map((row) => ({
        id: String(row.id),
        source_type: (row.source_type as VideoSourceType) || 'youtube',
        external_video_id: String(row.external_video_id),
        title_zh: String(row.title_zh),
        title_vi: String(row.title_vi),
        channel_name: String(row.channel_name || ''),
        thumbnail_url: String(row.thumbnail_url || ''),
        duration_seconds: Number(row.duration_seconds || 60),
        hsk_level: Number(row.hsk_level || 3),
        topic_tags: Array.isArray(row.topic_tags) ? (row.topic_tags as string[]) : [],
        speech_speed: (row.speech_speed as VideoSpeechSpeed) || 'normal',
        subtitles: Array.isArray(row.subtitles) ? (row.subtitles as SubtitleCue[]) : [],
      }));

    return [...customVideos, ...remoteVideos];
  } catch {
    return customVideos;
  }
}

/**
 * Binary Search on subtitles by current time in milliseconds: O(log n).
 */
export function findActiveSubtitleCueIndex(
  subtitles: SubtitleCue[],
  currentTimeMs: number
): number {
  if (subtitles.length === 0) return -1;
  let low = 0;
  let high = subtitles.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const cue = subtitles[mid];

    if (currentTimeMs >= cue.start_ms && currentTimeMs < cue.end_ms) {
      return mid;
    }

    if (currentTimeMs < cue.start_ms) {
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  // Fallback: If in a gap between two cues, find nearest upcoming or active
  for (let i = 0; i < subtitles.length; i += 1) {
    if (currentTimeMs >= subtitles[i].start_ms && currentTimeMs < subtitles[i].end_ms) {
      return i;
    }
  }

  return -1;
}

/**
 * Mine a video subtitle sentence into the user's SRS Vocabulary Workspace.
 */
export async function mineVideoSentenceToSRS(params: {
  video: ImmersionVideo;
  cue: SubtitleCue;
  token: SubtitleCueToken;
  user?: { id?: string | null } | null;
}): Promise<void> {
  const { video, cue, token, user } = params;

  const entry: DictionaryEntry = {
    id: `vidsrs_${token.text}_${cue.start_ms}`,
    simplified: token.text,
    traditional: token.text,
    pinyin_display: token.pinyin || '',
    pinyin_numeric: token.pinyin || '',
    pinyin_clean: (token.pinyin || token.text).replace(/[^a-zA-Z0-9]/g, '').toLowerCase(),
    han_viet: token.han_viet || '',
    hsk_2_level: token.hsk_level && token.hsk_level <= 6 ? token.hsk_level : null,
    hsk_3_level: token.hsk_level || null,
    frequency_rank: 5000,
    pos_meanings: [
      {
        pos: 'n',
        definitions_vi: [token.meaning_vi || 'Từ vựng lưu từ phụ đề video'],
        definitions_en: [],
        collocations: [],
      },
    ],
    decomposition: null,
    measure_words: [],
    synonyms_antonyms: { synonyms: [], antonyms: [] },
    examples: [
      {
        hanzi: cue.zh_raw,
        pinyin: cue.pinyin_full,
        vi: cue.vi_translation,
        hsk_level: video.hsk_level,
      },
    ],
  };

  await saveWordToDeck(entry, user);

  void recordLearningEvent({
    userId: user?.id ?? null,
    sourceModule: 'srs_review',
    hskLevel: video.hsk_level,
    skillDomain: 'vocabulary',
    itemId: token.text,
    isCorrect: true,
    scoreEarned: 100,
    scoreMax: 100,
    durationMs: 3000,
    payload: {
      sourceType: 'video',
      videoId: video.id,
      cueIndex: cue.cue_index,
      timestampMs: cue.start_ms,
    },
  }).catch(() => {});
}

export async function saveVideoProgress(params: {
  user?: { id?: string | null } | null;
  videoId: string;
  positionMs: number;
  savedCueIndex?: number;
  shadowedCueIndex?: number;
  completed?: boolean;
}): Promise<void> {
  const { user = null, videoId, positionMs, savedCueIndex, shadowedCueIndex, completed = false } = params;
  const key = getUserStorageKey(`${STORAGE_VIDEO_PROGRESS_PREFIX}${videoId}`, user);

  try {
    if (typeof localStorage !== 'undefined') {
      const existingRaw = localStorage.getItem(key);
      const existing: UserVideoProgress = existingRaw
        ? JSON.parse(existingRaw)
        : {
            last_position_ms: 0,
            saved_cues_indices: [],
            shadowed_cues_indices: [],
            completed: false,
            updated_at: new Date().toISOString(),
          };

      if (typeof savedCueIndex === 'number' && !existing.saved_cues_indices.includes(savedCueIndex)) {
        existing.saved_cues_indices.push(savedCueIndex);
      }
      if (typeof shadowedCueIndex === 'number' && !existing.shadowed_cues_indices.includes(shadowedCueIndex)) {
        existing.shadowed_cues_indices.push(shadowedCueIndex);
      }

      existing.last_position_ms = positionMs;
      existing.completed = existing.completed || completed;
      existing.updated_at = new Date().toISOString();

      localStorage.setItem(key, JSON.stringify(existing));
    }
  } catch {
    // ignore local storage error
  }

  if (isSupabaseConfigured && supabase && user?.id) {
    try {
      await supabase.from('user_video_progress').upsert({
        user_id: user.id,
        video_id: videoId,
        last_position_ms: positionMs,
        completed,
        updated_at: new Date().toISOString(),
      });
    } catch {
      // non-fatal
    }
  }
}

