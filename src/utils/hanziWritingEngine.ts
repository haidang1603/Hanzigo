/**
 * =========================================================================
 * HANZIGO — PURE HANZI WRITING ENGINE (3-TIER PEDAGOGY · IDS RULES · MASTERY)
 * =========================================================================
 * Module thuần không phụ thuộc DOM, dùng chung cho HanziWritingStudio.tsx,
 * useHanziWriterStudio.ts và bộ unit test tự động.
 */

import { getUserStorageKey } from './gamification.js';

export type WritingDifficultyTierId = 'tier1' | 'tier2' | 'tier3';

export interface WritingDifficultyTierConfig {
  id: WritingDifficultyTierId;
  dbMode: 'guided' | 'recall' | 'dictation';
  label: string;
  shortLabel: string;
  description: string;
  showOutline: boolean;
  showCharacter: boolean;
  showHintAfterMisses: number | false;
  hidePromptHanzi: boolean;
  defaultRadicalColor: boolean;
}

export const WRITING_DIFFICULTY_TIERS: Record<
  WritingDifficultyTierId,
  WritingDifficultyTierConfig
> = Object.freeze({
  tier1: Object.freeze({
    id: 'tier1',
    dbMode: 'guided',
    label: 'Bậc 1: Tập đồ nét',
    shortLabel: 'Tập đồ',
    description: 'Hiện bóng chữ mờ, gợi ý ngay sau 1 lần sai nét',
    showOutline: true,
    showCharacter: false,
    showHintAfterMisses: 1,
    hidePromptHanzi: false,
    defaultRadicalColor: true,
  }),
  tier2: Object.freeze({
    id: 'tier2',
    dbMode: 'recall',
    label: 'Bậc 2: Nhớ nét',
    shortLabel: 'Nhớ nét',
    description: 'Ẩn bóng chữ mờ, chỉ gợi ý sau 3 lần viết sai nét',
    showOutline: false,
    showCharacter: false,
    showHintAfterMisses: 3,
    hidePromptHanzi: false,
    defaultRadicalColor: true,
  }),
  tier3: Object.freeze({
    id: 'tier3',
    dbMode: 'dictation',
    label: 'Bậc 3: Viết mù',
    shortLabel: 'Viết mù',
    description: 'Ẩn hoàn toàn mặt chữ Hán, chỉ nghe + xem Pinyin & nghĩa Việt',
    showOutline: false,
    showCharacter: false,
    showHintAfterMisses: false,
    hidePromptHanzi: true,
    defaultRadicalColor: false,
  }),
});

export const WRITING_DIFFICULTY_TIER_LIST: readonly WritingDifficultyTierConfig[] =
  Object.freeze([
    WRITING_DIFFICULTY_TIERS.tier1,
    WRITING_DIFFICULTY_TIERS.tier2,
    WRITING_DIFFICULTY_TIERS.tier3,
  ]);

const STROKE_ORDER_RULE_TIPS: Record<string, string> = Object.freeze({
  lr: 'Quy tắc bút thuận: Trái trước, phải sau — hoàn chỉnh phần bên trái rồi mới viết phần bên phải.',
  left_right:
    'Quy tắc bút thuận: Trái trước, phải sau — hoàn chỉnh phần bên trái rồi mới viết phần bên phải.',
  tb: 'Quy tắc bút thuận: Trên trước, dưới sau — viết gọn phần đầu rồi hạ xuống phần đáy.',
  top_bottom:
    'Quy tắc bút thuận: Trên trước, dưới sau — viết gọn phần đầu rồi hạ xuống phần đáy.',
  lcr: 'Quy tắc bút thuận: Trái → Giữa → Phải (riêng nhóm đối xứng giữa lớn viết giữa trước rồi hai bên).',
  left_mid_right:
    'Quy tắc bút thuận: Trái → Giữa → Phải (riêng nhóm đối xứng giữa lớn viết giữa trước rồi hai bên).',
  tmb: 'Quy tắc bút thuận: Đi lần lượt từ trên xuống giữa rồi kết thúc ở phần dưới cùng.',
  top_mid_bottom:
    'Quy tắc bút thuận: Đi lần lượt từ trên xuống giữa rồi kết thúc ở phần dưới cùng.',
  full: 'Quy tắc bút thuận: Viết khung bao ngoài trước, điền phần bên trong rồi đóng nét đáy cuối cùng.',
  full_enclosure:
    'Quy tắc bút thuận: Viết khung bao ngoài trước, điền phần bên trong rồi đóng nét đáy cuối cùng.',
  surround:
    'Quy tắc bút thuận: Bán bao quanh — chú ý thứ tự ngoài trước trong sau (riêng bộ 辶 / 廴 viết sau cùng).',
  semi_top_left:
    'Quy tắc bút thuận: Bán bao quanh — chú ý thứ tự ngoài trước trong sau (riêng bộ 辶 / 廴 viết sau cùng).',
  semi_top_right:
    'Quy tắc bút thuận: Bán bao quanh — chú ý thứ tự ngoài trước trong sau (riêng bộ 辶 / 廴 viết sau cùng).',
  semi_bottom_left:
    'Quy tắc bút thuận: Bán bao quanh — chú ý thứ tự ngoài trước trong sau (riêng bộ 辶 / 廴 viết sau cùng).',
  semi_u:
    'Quy tắc bút thuận: Bán bao quanh — chú ý thứ tự ngoài trước trong sau (riêng bộ 辶 / 廴 viết sau cùng).',
  semi_down:
    'Quy tắc bút thuận: Bán bao quanh — chú ý thứ tự ngoài trước trong sau (riêng bộ 辶 / 廴 viết sau cùng).',
  overlay:
    'Quy tắc bút thuận: Nét ngang trước, nét sổ xuyên trục chính viết sau để giữ cân đối chữ.',
  overlapping:
    'Quy tắc bút thuận: Nét ngang trước, nét sổ xuyên trục chính viết sau để giữ cân đối chữ.',
  single:
    'Quy tắc bút thuận: Ngang trước sổ sau, phẩy trước mác sau, từ trên xuống dưới và từ trái sang phải.',
});

/**
 * Ánh xạ mã cấu trúc IDS sang 1 dòng mẹo bút thuận tiếng Việt chuẩn xác.
 */
export function getStrokeOrderRuleTip(structureCode?: string | null): string {
  const key = String(structureCode || '')
    .trim()
    .toLowerCase();
  if (key && STROKE_ORDER_RULE_TIPS[key]) {
    return STROKE_ORDER_RULE_TIPS[key];
  }
  return STROKE_ORDER_RULE_TIPS.single;
}

const CJK_SINGLE_CHAR_REGEX = /^[\u4e00-\u9fff]$/;

export interface QueueSourceItem {
  hanzi?: string;
  character?: string;
  word?: string;
  pinyin?: string;
  meaning?: string;
  meaningVi?: string;
  vocabId?: string | null;
}

export interface NormalizedHanziQueueEntry {
  character: string;
  word: string;
  pinyin: string;
  meaning: string;
  vocabId: string | null;
}

export interface ExtractHanziQueueOptions {
  maxChars?: number;
  preserveWordOrder?: boolean;
}

/**
 * Trích xuất và chuẩn hóa hàng đợi chữ Hán từ chuỗi tự nhập, mảng từ bài học
 * hoặc mảng từ hay quên SRS.
 * - Chỉ giữ ký tự CJK [\u4e00-\u9fff].
 * - Khi preserveWordOrder = false (mặc định): khử trùng lặp theo thứ tự xuất hiện.
 * - Khi preserveWordOrder = true: giữ nguyên thứ tự chữ trong từ ghép (ví dụ 谢谢).
 * - Giới hạn tối đa maxChars (mặc định 30).
 */
export function extractHanziQueue(
  input: string | Array<string | QueueSourceItem> | null | undefined,
  maxCharsOrOptions: number | ExtractHanziQueueOptions = 30
): NormalizedHanziQueueEntry[] {
  const opts: ExtractHanziQueueOptions =
    typeof maxCharsOrOptions === 'number'
      ? { maxChars: maxCharsOrOptions, preserveWordOrder: false }
      : maxCharsOrOptions || {};

  const maxChars = Math.max(1, Math.min(30, Math.trunc(Number(opts.maxChars ?? 30) || 30)));
  const preserveWordOrder = Boolean(opts.preserveWordOrder);
  const seen = new Set<string>();
  const result: NormalizedHanziQueueEntry[] = [];

  const pushCharsFromText = (
    text: string,
    meta: { word?: string; pinyin?: string; meaning?: string; vocabId?: string | null } = {}
  ) => {
    const cleanWord = String(meta.word || text || '').trim();
    for (const ch of Array.from(String(text || ''))) {
      if (result.length >= maxChars) return;
      if (!CJK_SINGLE_CHAR_REGEX.test(ch)) continue;
      if (!preserveWordOrder && seen.has(ch)) continue;
      seen.add(ch);
      result.push({
        character: ch,
        word: cleanWord || ch,
        pinyin: String(meta.pinyin || '').trim(),
        meaning: String(meta.meaning || '').trim(),
        vocabId: meta.vocabId ?? null,
      });
    }
  };

  if (typeof input === 'string') {
    pushCharsFromText(input, { word: input.trim() });
    return result;
  }

  if (Array.isArray(input)) {
    for (const item of input) {
      if (result.length >= maxChars) break;
      if (typeof item === 'string') {
        pushCharsFromText(item, { word: item.trim() });
      } else if (item && typeof item === 'object') {
        const text = String(item.hanzi || item.character || item.word || '').trim();
        if (!text) continue;
        pushCharsFromText(text, {
          word: String(item.word || item.hanzi || item.character || '').trim(),
          pinyin: item.pinyin || '',
          meaning: item.meaningVi || item.meaning || '',
          vocabId: item.vocabId ?? null,
        });
      }
    }
  }

  return result;
}

export interface WritingAttemptScoreInput {
  correctStrokes: number;
  totalMistakes: number;
  tier?: WritingDifficultyTierId;
  usedPeek?: boolean;
}

export interface WritingAttemptScoreResult {
  accuracyPct: number;
  correctStrokes: number;
  totalMistakes: number;
  shouldRecordMistake: boolean;
  tier: WritingDifficultyTierId;
  usedPeek: boolean;
  grantedTier3Mastery: boolean;
  badgeLabel: string;
}

/**
 * Tính điểm chính xác lượt viết & quyết định đẩy vào Sổ lỗi sai (>= 3 lỗi).
 */
export function computeWritingAttemptScore(
  input: WritingAttemptScoreInput
): WritingAttemptScoreResult {
  const correctStrokes = Math.max(0, Math.trunc(Number(input.correctStrokes) || 0));
  const totalMistakes = Math.max(0, Math.trunc(Number(input.totalMistakes) || 0));
  const tier: WritingDifficultyTierId = input.tier || 'tier1';
  const usedPeek = Boolean(input.usedPeek);

  const denominator = Math.max(1, correctStrokes + totalMistakes);
  const rawPct = Math.round((correctStrokes / denominator) * 100);
  const accuracyPct = Math.max(0, Math.min(100, rawPct));
  const shouldRecordMistake = totalMistakes >= 3;
  const grantedTier3Mastery = tier === 'tier3' && !usedPeek;

  let badgeLabel = 'Tập đồ';
  if (tier === 'tier3') {
    badgeLabel = usedPeek ? 'Viết mù (có xem nhanh)' : 'Thành thạo viết mù';
  } else if (tier === 'tier2') {
    badgeLabel = accuracyPct >= 85 ? 'Nhớ nét vững' : 'Nhớ nét';
  }

  return {
    accuracyPct,
    correctStrokes,
    totalMistakes,
    shouldRecordMistake,
    tier,
    usedPeek,
    grantedTier3Mastery,
    badgeLabel,
  };
}

export interface CharacterTierMasteryProgress {
  character: string;
  bestAccuracy: number;
  totalAttempts: number;
  totalMistakes: number;
  tiersPassed: {
    tier1: boolean;
    tier2: boolean;
    tier3: boolean;
  };
  isMastered: boolean;
  masteryStatusLabel: string;
  lastPracticedAt: string;
}

/**
 * Hợp nhất tiến độ 3 bậc thành thạo của 1 chữ Hán mà không làm mất cờ đã đạt trước đó.
 */
export function mergeCharacterMastery(
  prev: Partial<CharacterTierMasteryProgress> | null | undefined,
  attempt: {
    character: string;
    tier: WritingDifficultyTierId;
    accuracyPct: number;
    totalMistakes: number;
    usedPeek?: boolean;
    timestamp?: string;
  }
): CharacterTierMasteryProgress {
  const prevTiers = prev?.tiersPassed || { tier1: false, tier2: false, tier3: false };
  const tier1Passed = Boolean(prevTiers.tier1) || attempt.tier === 'tier1';
  const tier2Passed = Boolean(prevTiers.tier2) || attempt.tier === 'tier2';
  const tier3Passed =
    Boolean(prevTiers.tier3) || (attempt.tier === 'tier3' && !attempt.usedPeek);

  const bestAccuracy = Math.max(
    Number(prev?.bestAccuracy || 0),
    Math.max(0, Math.min(100, Math.round(Number(attempt.accuracyPct) || 0)))
  );
  const totalAttempts = Math.max(0, Number(prev?.totalAttempts || 0)) + 1;
  const totalMistakes =
    Math.max(0, Number(prev?.totalMistakes || 0)) +
    Math.max(0, Math.trunc(Number(attempt.totalMistakes) || 0));

  const isBlindMastered = tier3Passed;
  const isRecallStrong = tier2Passed && bestAccuracy >= 85;
  const isMastered = isBlindMastered || isRecallStrong;

  const masteryStatusLabel = isBlindMastered
    ? 'Thành thạo viết mù'
    : isRecallStrong
      ? 'Đang nhớ nét'
      : 'Đang rèn luyện';

  return {
    character: attempt.character,
    bestAccuracy,
    totalAttempts,
    totalMistakes,
    tiersPassed: {
      tier1: tier1Passed,
      tier2: tier2Passed,
      tier3: tier3Passed,
    },
    isMastered,
    masteryStatusLabel,
    lastPracticedAt: attempt.timestamp || new Date().toISOString(),
  };
}

export const WRITING_TIER_MASTERY_STORAGE_BASE = 'hanzigo_writing_tier_mastery_v1';

export function getWritingTierMasteryStorageKey(
  user?: { id?: string | null; uid?: string | null } | null
): string {
  return getUserStorageKey(WRITING_TIER_MASTERY_STORAGE_BASE, user);
}

export function readUserTierMasteryMap(
  user?: { id?: string | null; uid?: string | null } | null
): Record<string, CharacterTierMasteryProgress> {
  if (typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(getWritingTierMasteryStorageKey(user));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, CharacterTierMasteryProgress>)
      : {};
  } catch {
    return {};
  }
}

export function writeUserTierMasteryMap(
  user: { id?: string | null; uid?: string | null } | null | undefined,
  map: Record<string, CharacterTierMasteryProgress>
): boolean {
  if (typeof localStorage === 'undefined') return false;
  try {
    localStorage.setItem(getWritingTierMasteryStorageKey(user), JSON.stringify(map));
    return true;
  } catch {
    return false;
  }
}

export type WritingDeepLinkSource = 'lesson' | 'vocabulary' | 'srs' | 'video_studio' | 'grammar' | 'constellation';

export interface WritingPracticeHashOptions {
  chars?: string | null;
  lessonId?: string | null;
  source?: WritingDeepLinkSource | string | null;
  returnTo?: string | null;
}

export interface ParsedWritingPracticeHash {
  chars: string;
  charList: string[];
  lessonId: string | null;
  source: WritingDeepLinkSource | null;
  returnTo: string | null;
}

export const ALLOWED_RETURN_HASH_ROUTES = new Set<string>([
  'lesson',
  'vocabulary',
  'grammar',
  'roadmap',
  'hsk',
  'reader',
  'listening',
  'listening-studio',
  'conversation',
  'practice',
  'video-studio',
  'constellation',
]);

/**
 * Lọc tuyến hash nội bộ an toàn cho tham số returnTo, chặn open-redirect/XSS.
 */
export function sanitizeInternalReturnHash(returnTo?: string | null): string | null {
  const trimmed = String(returnTo || '').trim();
  if (!trimmed || !trimmed.startsWith('#')) return null;
  if (/[\s<>"'`\\]/.test(trimmed)) return null;
  if (trimmed.includes('//')) return null;
  if (/(javascript|data|vbscript|https?):/i.test(trimmed)) return null;

  const withoutHash = trimmed.slice(1).replace(/^\/+/, '');
  const [pathPart = ''] = withoutHash.split('?');
  const [routeKey = ''] = pathPart.split('/').filter(Boolean);
  if (!ALLOWED_RETURN_HASH_ROUTES.has(routeKey.toLowerCase())) {
    return null;
  }
  return trimmed;
}

/**
 * Tạo deep-link an toàn sang phòng tập viết `#writing?chars=...`.
 */
export function buildWritingPracticeHash(options: WritingPracticeHashOptions = {}): string {
  const cleanChars = extractHanziQueue(options.chars || '', {
    maxChars: 30,
    preserveWordOrder: true,
  })
    .map((entry) => entry.character)
    .join('');
  const cleanLessonId = String(options.lessonId || '').trim();

  if (!cleanChars && !cleanLessonId) {
    return '#writing';
  }

  const params = new URLSearchParams();
  if (cleanChars) {
    params.set('chars', cleanChars);
  }
  if (cleanLessonId) {
    params.set('lessonId', cleanLessonId);
  }

  const rawSource = String(options.source || '')
    .trim()
    .toLowerCase();
  if (rawSource === 'lesson' || rawSource === 'vocabulary' || rawSource === 'srs' || rawSource === 'video_studio' || rawSource === 'grammar' || rawSource === 'constellation') {
    params.set('source', rawSource);
  }

  const safeReturn = sanitizeInternalReturnHash(options.returnTo);
  if (safeReturn) {
    params.set('returnTo', safeReturn);
  }

  return `#writing?${params.toString()}`;
}

/**
 * Đọc và lọc sạch tham số từ hash `#writing?chars=...&lessonId=...&source=...&returnTo=...`.
 */
export function parseWritingPracticeHash(rawHash?: string | null): ParsedWritingPracticeHash {
  const fallbackHash = typeof window !== 'undefined' ? window.location.hash : '';
  const sourceHash = String(rawHash !== undefined ? rawHash || '' : fallbackHash || '').trim();
  const emptyResult: ParsedWritingPracticeHash = {
    chars: '',
    charList: [],
    lessonId: null,
    source: null,
    returnTo: null,
  };

  if (!sourceHash) return emptyResult;
  const [pathPart = '', queryPart = ''] = sourceHash.split('?');
  const routeSegment = pathPart.replace(/^#\/?/, '').split('/')[0]?.toLowerCase() || '';
  if (routeSegment !== 'writing' || !queryPart) {
    return emptyResult;
  }

  const params = new URLSearchParams(queryPart);
  const rawChars = params.get('chars') || '';
  const charList = extractHanziQueue(rawChars, {
    maxChars: 30,
    preserveWordOrder: true,
  }).map((entry) => entry.character);
  const chars = charList.join('');

  const lessonId = String(params.get('lessonId') || '').trim() || null;
  const rawSource = String(params.get('source') || '')
    .trim()
    .toLowerCase();
  const source: WritingDeepLinkSource | null =
    rawSource === 'lesson' || rawSource === 'vocabulary' || rawSource === 'srs' || rawSource === 'video_studio' || rawSource === 'grammar' || rawSource === 'constellation'
      ? rawSource
      : null;
  const returnTo = sanitizeInternalReturnHash(params.get('returnTo'));

  return {
    chars,
    charList,
    lessonId,
    source,
    returnTo,
  };
}
