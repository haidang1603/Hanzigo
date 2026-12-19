/**
 * Pure, DOM-free helpers for YouTube Lyrics Sync in Video Studio (#video-studio).
 */

export interface RawSubtitleLine {
  index: number;
  start: number; // seconds
  end: number;   // seconds
  hanzi: string;
}

export interface SyncedLyricLine extends RawSubtitleLine {
  pinyin: string;
  vi: string;
}

export const MAX_SUBTITLE_LINES = 400;
const YOUTUBE_VIDEO_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;
const TIME_RANGE_REGEX =
  /(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d{1,3})?)\s*-->\s*(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d{1,3})?)/;
const YOUTUBE_PASTE_TIMESTAMP_REGEX = /^(\d{1,2}:\d{2}(?::\d{2})?)$/;

function stripControlCharsAndTags(raw: string): string {
  return String(raw || '')
    .replace(/<[^>]+>/g, '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\u200B/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseClockToSeconds(raw: string): number {
  const cleaned = String(raw || '').trim().replace(',', '.');
  const parts = cleaned.split(':').map((p) => Number(p));
  if (parts.some((n) => !Number.isFinite(n) || n < 0)) return 0;
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

/**
 * Extract and strictly validate an 11-character YouTube video ID.
 * Returns null for invalid URLs, wrong lengths, or suspicious inputs.
 */
export function extractYouTubeVideoId(input?: string | null): string | null {
  const trimmed = String(input || '').trim();
  if (!trimmed) return null;

  if (YOUTUBE_VIDEO_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(withProtocol);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;

    const host = url.hostname.replace(/^www\./i, '').toLowerCase();
    let candidate: string | null = null;

    if (host === 'youtu.be') {
      candidate = url.pathname.split('/').filter(Boolean)[0] || null;
    } else if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      if (url.pathname === '/watch') {
        candidate = url.searchParams.get('v');
      } else {
        const parts = url.pathname.split('/').filter(Boolean);
        if (parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live' || parts[0] === 'v') {
          candidate = parts[1] || null;
        }
      }
    }

    if (candidate && YOUTUBE_VIDEO_ID_REGEX.test(candidate)) {
      return candidate;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Parse SRT, WebVTT, or YouTube copy-pasted transcript into normalized { index, start, end, hanzi }[].
 * Limits safely to MAX_SUBTITLE_LINES (400).
 */
export function parseSubtitleText(rawText?: string | null): RawSubtitleLine[] {
  const normalized = String(rawText || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim();
  if (!normalized) return [];

  // Format 1 & 2: SRT / WebVTT
  if (TIME_RANGE_REGEX.test(normalized)) {
    const blocks = normalized
      .replace(/^WEBVTT[^\n]*\n*/i, '')
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .filter(Boolean);

    const parsed: RawSubtitleLine[] = [];
    for (const block of blocks) {
      if (parsed.length >= MAX_SUBTITLE_LINES) break;
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      const timeIdx = lines.findIndex((l) => TIME_RANGE_REGEX.test(l));
      if (timeIdx === -1) continue;

      const match = lines[timeIdx].match(TIME_RANGE_REGEX);
      if (!match) continue;

      const start = Math.max(0, parseClockToSeconds(match[1]));
      const rawEnd = parseClockToSeconds(match[2]);
      const end = rawEnd > start ? rawEnd : start + 2;

      const textLines = lines
        .slice(timeIdx + 1)
        .map((l) => stripControlCharsAndTags(l))
        .filter(Boolean);
      if (textLines.length === 0) continue;

      parsed.push({
        index: parsed.length,
        start,
        end,
        hanzi: textLines.join(' '),
      });
    }

    return normalizeSyncedLines(
      parsed.map((l) => ({ ...l, pinyin: '', vi: '' }))
    ).map(({ index, start, end, hanzi }) => ({ index, start, end, hanzi }));
  }

  // Format 3: YouTube Transcript copy-paste (alternating "0:12" / "1:05:22" and text lines)
  const rawLines = normalized.split('\n').map((l) => l.trim()).filter(Boolean);
  const ytEntries: Array<{ start: number; textParts: string[] }> = [];
  let current: { start: number; textParts: string[] } | null = null;

  for (const line of rawLines) {
    const tsMatch = line.match(YOUTUBE_PASTE_TIMESTAMP_REGEX);
    if (tsMatch) {
      if (current && current.textParts.length > 0) {
        ytEntries.push(current);
      }
      if (ytEntries.length >= MAX_SUBTITLE_LINES) {
        current = null;
        break;
      }
      current = {
        start: Math.max(0, parseClockToSeconds(tsMatch[1])),
        textParts: [],
      };
      continue;
    }

    const cleaned = stripControlCharsAndTags(line);
    if (!cleaned) continue;
    if (current) {
      current.textParts.push(cleaned);
    }
  }
  if (current && current.textParts.length > 0 && ytEntries.length < MAX_SUBTITLE_LINES) {
    ytEntries.push(current);
  }

  if (ytEntries.length > 0) {
    const built = ytEntries.map((entry, idx) => {
      const next = ytEntries[idx + 1];
      const start = entry.start;
      const end = next && next.start > start ? next.start : start + 4;
      return {
        index: idx,
        start,
        end,
        hanzi: entry.textParts.join(' '),
      };
    });
    return normalizeSyncedLines(
      built.map((l) => ({ ...l, pinyin: '', vi: '' }))
    ).map(({ index, start, end, hanzi }) => ({ index, start, end, hanzi }));
  }

  // Fallback: plain lines (4s per line)
  const plain: RawSubtitleLine[] = rawLines
    .slice(0, MAX_SUBTITLE_LINES)
    .map((line, idx) => {
      const cleaned = stripControlCharsAndTags(line.split('|')[0] || '');
      return cleaned
        ? {
            index: idx,
            start: idx * 4,
            end: (idx + 1) * 4,
            hanzi: cleaned,
          }
        : null;
    })
    .filter((item): item is RawSubtitleLine => item !== null)
    .map((item, idx) => ({ ...item, index: idx }));

  return plain;
}

/**
 * Normalize line timings (start >= 0, end > start, non-overlapping) and preserve hanzi/pinyin/vi.
 */
export function normalizeSyncedLines(
  rawLines?: Array<Partial<SyncedLyricLine>> | null
): SyncedLyricLine[] {
  if (!Array.isArray(rawLines) || rawLines.length === 0) return [];

  const sanitized = rawLines
    .map((item, idx) => {
      const hanzi = stripControlCharsAndTags(String(item?.hanzi || ''));
      if (!hanzi) return null;
      const startNum = Number(item?.start);
      const start = Number.isFinite(startNum) && startNum >= 0 ? startNum : idx * 4;
      const endNum = Number(item?.end);
      const end = Number.isFinite(endNum) && endNum > start ? endNum : start + 3;
      return {
        index: idx,
        start: Math.round(start * 1000) / 1000,
        end: Math.round(end * 1000) / 1000,
        hanzi,
        pinyin: stripControlCharsAndTags(String(item?.pinyin || '')),
        vi: stripControlCharsAndTags(String(item?.vi || '')),
      };
    })
    .filter((item): item is SyncedLyricLine => item !== null)
    .sort((a, b) => a.start - b.start)
    .slice(0, MAX_SUBTITLE_LINES);

  for (let i = 0; i < sanitized.length; i += 1) {
    const cur = sanitized[i];
    const next = sanitized[i + 1];
    cur.index = i;
    if (next && cur.end > next.start) {
      cur.end = Math.max(cur.start + 0.1, next.start);
    }
    if (cur.end <= cur.start) {
      cur.end = cur.start + 0.5;
    }
  }

  return sanitized;
}

/**
 * Binary search O(log N) over sorted lines to find the active cue index.
 * Returns -1 when before the first line, inside a silence gap, or after the last line.
 */
export function findActiveLineIndex(
  lines: ReadonlyArray<{ start: number; end: number }>,
  currentTime: number
): number {
  if (!Array.isArray(lines) || lines.length === 0 || !Number.isFinite(currentTime)) {
    return -1;
  }

  let low = 0;
  let high = lines.length - 1;

  while (low <= high) {
    const mid = (low + high) >> 1;
    const line = lines[mid];

    if (currentTime >= line.start && currentTime < line.end) {
      return mid;
    }
    if (currentTime < line.start) {
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  return -1;
}
