import { supabase, isSupabaseConfigured } from '../supabase/config.js';
import { recordLearningEvent } from './learningDataService.ts';
import { getUserStorageKey } from '../utils/gamification.js';
import { markOnboardingStepDone } from './onboardingGuideService.js';

export type SrsState = 'new' | 'learning' | 'review' | 'relearning';
export type ReviewRating = 1 | 2 | 3 | 4; // 1: Again, 2: Hard, 3: Good, 4: Easy
export type ReviewModalMode = 'flashcard' | 'audio_choice' | 'context_cloze';

export interface VocabSourceContext {
  source_type: 'reading' | 'listening' | 'dictionary' | 'grammar' | 'selection' | 'tutor' | 'lesson' | 'exam';
  source_id?: string;
  sentence_zh: string;
  sentence_pinyin: string;
  sentence_vi: string;
  audio_timestamp_ms?: number;
}

export interface VocabDeck {
  id: string;
  name: string;
  description: string;
  color_hex: string;
  is_default: boolean;
  created_at: string;
}

export interface UserVocabItem {
  id: string;
  deck_id: string;
  dictionary_entry_id?: string | null;
  simplified: string;
  pinyin: string;
  han_viet: string;
  meaning_vi: string;
  hsk_level: number;
  personal_mnemonic: string;
  tags: string[];
  source_context: VocabSourceContext[];
  srs_state: SrsState;
  stability: number;
  difficulty: number;
  ease_factor: number;
  interval_days: number;
  repetitions: number;
  lapses: number;
  next_review_at: string;
  last_reviewed_at: string | null;
  meaning_mastery: number;
  writing_mastery: number;
  pronunciation_mastery: number;
}

export interface WorkspaceStats {
  dueToday: number;
  newCount: number;
  learningCount: number;
  masteredCount: number;
  leechCount: number;
  forecast7Days: Array<{ dateLabel: string; count: number }>;
}

export interface MultiModalReviewCard {
  item: UserVocabItem;
  mode: ReviewModalMode;
  audioOptions?: UserVocabItem[];
  clozePrompt?: string;
}

export interface UpsertWorkspaceVocabInput {
  simplified: string;
  pinyin?: string;
  han_viet?: string;
  meaning_vi?: string;
  hsk_level?: number;
  deck_id?: string | null;
  personal_mnemonic?: string;
  tags?: string[];
  source_context?: VocabSourceContext[];
  meaning_mastery?: number;
}

const DECKS_STORAGE_KEY = 'hanzigo_vocab_workspace_decks_v1';
const ITEMS_STORAGE_KEY = 'hanzigo_vocab_workspace_items_v1';
const CAPTURED_SRS_STORAGE_KEY = 'hanzigo_vocab_srs_state';
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function resolveUserId(user?: { id?: string | null; uid?: string | null } | null): string | null {
  const uid = String(user?.id || user?.uid || '').trim();
  return uid || null;
}

function parseHskLevelNumber(rawLevel: unknown, fallback = 1): number {
  if (typeof rawLevel === 'number' && Number.isFinite(rawLevel)) {
    return Math.max(1, Math.min(9, Math.round(rawLevel)));
  }
  const match = String(rawLevel || '').match(/(\d)/);
  if (match) {
    return Math.max(1, Math.min(9, Number(match[1])));
  }
  return fallback;
}

const DEFAULT_DECKS: VocabDeck[] = [
  {
    id: 'deck-default-core',
    name: 'Sổ tay cốt lõi',
    description: 'Từ vựng lưu từ bài đọc, bài nghe và từ điển',
    color_hex: '#10b981',
    is_default: true,
    created_at: '2026-11-01T00:00:00.000Z',
  },
  {
    id: 'deck-hsk4-focus',
    name: 'Trọng tâm HSK 4',
    description: 'Các cụm từ dễ nhầm trong giao tiếp & công việc',
    color_hex: '#0ea5e9',
    is_default: false,
    created_at: '2026-11-02T00:00:00.000Z',
  },
];

function createStarterItems(now = new Date()): UserVocabItem[] {
  const isoNow = now.toISOString();
  const yesterday = new Date(now.getTime() - 24 * 3600 * 1000).toISOString();
  const inTwoDays = new Date(now.getTime() + 2 * 24 * 3600 * 1000).toISOString();

  return [
    {
      id: 'vitem-1',
      deck_id: 'deck-default-core',
      simplified: '图书馆',
      pinyin: 'túshūguǎn',
      han_viet: 'ĐỒ THƯ QUÁN',
      meaning_vi: 'Thư viện',
      hsk_level: 2,
      personal_mnemonic: 'Quán (馆) chứa đồ thư (图书) = Thư viện.',
      tags: ['địa điểm', 'học tập'],
      source_context: [
        {
          source_type: 'reading',
          sentence_zh: '今天我去图书馆学习中文。',
          sentence_pinyin: 'Jīntiān wǒ qù túshūguǎn xuéxí Zhōngwén.',
          sentence_vi: 'Hôm nay tôi đi thư viện học tiếng Trung.',
        },
      ],
      srs_state: 'learning',
      stability: 1.5,
      difficulty: 4.5,
      ease_factor: 2.5,
      interval_days: 1,
      repetitions: 1,
      lapses: 0,
      next_review_at: yesterday,
      last_reviewed_at: yesterday,
      meaning_mastery: 55,
      writing_mastery: 40,
      pronunciation_mastery: 65,
    },
    {
      id: 'vitem-2',
      deck_id: 'deck-hsk4-focus',
      simplified: '自律',
      pinyin: 'zìlǜ',
      han_viet: 'TỰ LUẬT',
      meaning_vi: 'Tính tự giác, kỷ luật bản thân',
      hsk_level: 4,
      personal_mnemonic: 'Tự (自) đặt ra quy luật (律) cho mình.',
      tags: ['công việc', 'tính cách'],
      source_context: [
        {
          source_type: 'listening',
          sentence_zh: '远程办公需要更强的自律。',
          sentence_pinyin: 'Yuǎnchéng bàngōng xūyào gèng qiáng de zìlǜ.',
          sentence_vi: 'Làm việc từ xa đòi hỏi tính tự giác cao hơn.',
          audio_timestamp_ms: 7500,
        },
      ],
      srs_state: 'review',
      stability: 3.2,
      difficulty: 5.8,
      ease_factor: 2.3,
      interval_days: 3,
      repetitions: 2,
      lapses: 3,
      next_review_at: isoNow,
      last_reviewed_at: yesterday,
      meaning_mastery: 70,
      writing_mastery: 50,
      pronunciation_mastery: 75,
    },
    {
      id: 'vitem-3',
      deck_id: 'deck-hsk4-focus',
      simplified: '氛围',
      pinyin: 'fēnwéi',
      han_viet: 'PHÂN VI',
      meaning_vi: 'Bầu không khí, không khí xung quanh',
      hsk_level: 5,
      personal_mnemonic: 'Khí phân (氛) bao vây (围) xung quanh.',
      tags: ['văn hóa', 'HSK5'],
      source_context: [
        {
          source_type: 'reading',
          sentence_zh: '公共空间提升了城市的文化氛围。',
          sentence_pinyin: 'Gōnggòng kōngjiān tíshēng le chéngshì de wénhuà fēnwéi.',
          sentence_vi: 'Không gian công cộng nâng tầm bầu không khí văn hóa đô thị.',
        },
      ],
      srs_state: 'new',
      stability: 0,
      difficulty: 5.0,
      ease_factor: 2.5,
      interval_days: 0,
      repetitions: 0,
      lapses: 0,
      next_review_at: isoNow,
      last_reviewed_at: null,
      meaning_mastery: 15,
      writing_mastery: 10,
      pronunciation_mastery: 20,
    },
    {
      id: 'vitem-4',
      deck_id: 'deck-default-core',
      simplified: '顺便',
      pinyin: 'shùnbiàn',
      han_viet: 'THUẬN TIỆN',
      meaning_vi: 'Nhân tiện, tiện thể',
      hsk_level: 3,
      personal_mnemonic: 'Thuận (顺) đường thì tiện (便) làm luôn.',
      tags: ['giao tiếp'],
      source_context: [
        {
          source_type: 'listening',
          sentence_zh: '在这里喝，顺便用一下你们的无线网。',
          sentence_pinyin: 'Zài zhèlǐ hē, shùnbiàn yòng yíxià nǐmen de wúxiànwǎng.',
          sentence_vi: 'Uống tại đây, nhân tiện dùng nhờ Wi-Fi của quán.',
          audio_timestamp_ms: 14800,
        },
      ],
      srs_state: 'review',
      stability: 12.0,
      difficulty: 3.8,
      ease_factor: 2.65,
      interval_days: 10,
      repetitions: 5,
      lapses: 0,
      next_review_at: inTwoDays,
      last_reviewed_at: yesterday,
      meaning_mastery: 92,
      writing_mastery: 85,
      pronunciation_mastery: 90,
    },
  ];
}

function getDecksStorageKey(user?: { id?: string | null; uid?: string | null } | null): string {
  return getUserStorageKey(DECKS_STORAGE_KEY, user || null);
}

function getItemsStorageKey(user?: { id?: string | null; uid?: string | null } | null): string {
  return getUserStorageKey(ITEMS_STORAGE_KEY, user || null);
}

function emitWorkspaceUpdatedEvent(detail: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent('hanzigo_workspace_updated', { detail }));
  } catch {
    // ignore event dispatch failures in SSR/tests
  }
}

function readCapturedSrsItemsForUser(
  user?: { id?: string | null; uid?: string | null } | null,
  fallbackDeckId = 'deck-default-core'
): UserVocabItem[] {
  const uid = resolveUserId(user);
  if (!uid) return [];
  const srsKey = getUserStorageKey(CAPTURED_SRS_STORAGE_KEY, user || null);
  const rawMap = safeReadStorage<Record<string, Record<string, unknown>> | null>(srsKey, null);
  if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) return [];

  const result: UserVocabItem[] = [];
  for (const [keyHanzi, card] of Object.entries(rawMap)) {
    if (!card || typeof card !== 'object') continue;
    const simplified = String(card.hanzi || card.simplified || keyHanzi || '').trim();
    if (!simplified) continue;

    const reps = Number(card.repetitions ?? card.repetition ?? 0);
    const interval = Number(card.interval_days ?? card.intervalDays ?? 1);
    const lapses = Number(card.lapse_count ?? card.lapseCount ?? 0);
    const easeFactor = Number(card.ease_factor ?? card.easeFactor ?? 2.5);
    const nextReviewAt = String(card.next_review_at || card.nextReviewAt || new Date().toISOString());
    const lastReviewedAt = card.last_reviewed_at || card.lastReviewedAt
      ? String(card.last_reviewed_at || card.lastReviewedAt)
      : null;

    let srsState: SrsState = 'learning';
    if (reps === 0 && lapses === 0) srsState = 'new';
    else if (reps >= 1 && interval >= 3) srsState = 'review';
    else if (lapses > 0 && reps === 0) srsState = 'relearning';

    const sourceTag = String(card.source_context || card.sourceContext || 'so-srs').trim();
    result.push({
      id: `srs-${simplified}`,
      deck_id: fallbackDeckId,
      simplified,
      pinyin: String(card.pinyin || ''),
      han_viet: String(card.hanviet || card.han_viet || ''),
      meaning_vi: String(card.meaning || card.meaning_vi || 'Từ vựng đã lưu vào Sổ SRS'),
      hsk_level: parseHskLevelNumber(card.level ?? card.hsk_level, 1),
      personal_mnemonic: String(card.personal_mnemonic || ''),
      tags: sourceTag && sourceTag !== 'so-srs' ? ['so-srs', sourceTag] : ['so-srs'],
      source_context: [],
      srs_state: srsState,
      stability: Math.max(0.5, Number((interval * 0.8).toFixed(2))),
      difficulty: 5.0,
      ease_factor: easeFactor,
      interval_days: interval,
      repetitions: reps,
      lapses,
      next_review_at: nextReviewAt,
      last_reviewed_at: lastReviewedAt,
      meaning_mastery: Math.min(100, Math.max(20, reps * 20)),
      writing_mastery: 0,
      pronunciation_mastery: 0,
    });
  }
  return result;
}

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteStorage(key: string, value: unknown): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Adaptive SM-2 / FSRS-inspired multidimensional SRS scheduler.
 * Ratings: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy.
 */
export function scheduleNextReview(
  item: UserVocabItem,
  rating: ReviewRating,
  now = new Date()
): UserVocabItem {
  let ease = item.ease_factor || 2.5;
  let interval = item.interval_days || 0;
  let reps = item.repetitions || 0;
  let lapses = item.lapses || 0;
  let stability = item.stability || 0;
  let difficulty = item.difficulty || 5.0;
  let state: SrsState = item.srs_state || 'new';
  let mastery = item.meaning_mastery || 0;

  if (rating === 1) {
    // Again: reset streak, increment lapses
    lapses += 1;
    reps = 0;
    interval = 1;
    ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
    stability = Math.max(0.5, Number((stability * 0.4).toFixed(2)));
    difficulty = Math.min(10, Number((difficulty + 0.8).toFixed(2)));
    state = item.repetitions > 0 ? 'relearning' : 'learning';
    mastery = Math.max(10, mastery - 15);
  } else if (rating === 2) {
    // Hard
    reps = Math.max(1, reps + 1);
    interval = interval <= 1 ? 1 : Math.max(2, Math.round(interval * 1.2));
    ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
    stability = Math.max(1, Number((stability * 1.15 + 0.5).toFixed(2)));
    difficulty = Math.min(10, Number((difficulty + 0.25).toFixed(2)));
    state = interval >= 3 ? 'review' : 'learning';
    mastery = Math.min(100, mastery + 6);
  } else if (rating === 3) {
    // Good
    reps += 1;
    if (reps === 1) interval = 1;
    else if (reps === 2) interval = 6;
    else interval = Math.max(interval + 1, Math.round(interval * ease));

    stability = Math.max(1.5, Number((stability * ease + 1).toFixed(2)));
    difficulty = Math.max(1, Number((difficulty - 0.15).toFixed(2)));
    state = reps >= 2 ? 'review' : 'learning';
    mastery = Math.min(100, mastery + 12);
  } else {
    // Easy (4)
    reps += 1;
    if (reps === 1) interval = 4;
    else if (reps === 2) interval = 10;
    else interval = Math.max(interval + 2, Math.round(interval * ease * 1.3));

    ease = Math.min(3.0, Number((ease + 0.15).toFixed(2)));
    stability = Math.max(3, Number((stability * ease * 1.3 + 2).toFixed(2)));
    difficulty = Math.max(1, Number((difficulty - 0.4).toFixed(2)));
    state = 'review';
    mastery = Math.min(100, mastery + 18);
  }

  const nextReviewDate = new Date(now.getTime() + interval * 24 * 3600 * 1000);

  return {
    ...item,
    srs_state: state,
    ease_factor: ease,
    interval_days: interval,
    repetitions: reps,
    lapses,
    stability,
    difficulty,
    meaning_mastery: mastery,
    last_reviewed_at: now.toISOString(),
    next_review_at: nextReviewDate.toISOString(),
  };
}

/**
 * Cross-module signal adjustment: if a user looks up a word in Reading/Dictionary
 * that is already in 'review' state, halve its interval_days (min 1) so it resurfaces sooner.
 */
export function applyCrossModuleLookupPenalty(
  item: UserVocabItem,
  now = new Date()
): UserVocabItem {
  if (item.srs_state !== 'review') return item;
  const halvedInterval = Math.max(1, Math.floor((item.interval_days || 2) * 0.5));
  const nextReviewDate = new Date(now.getTime() + halvedInterval * 24 * 3600 * 1000);
  return {
    ...item,
    interval_days: halvedInterval,
    stability: Math.max(0.8, Number((item.stability * 0.6).toFixed(2))),
    next_review_at: nextReviewDate.toISOString(),
  };
}

export async function ensureDefaultVocabDeck(
  user?: { id?: string | null; uid?: string | null } | null
): Promise<VocabDeck> {
  const uid = resolveUserId(user);
  const storageKey = getDecksStorageKey(user);
  const local = safeReadStorage<VocabDeck[]>(storageKey, DEFAULT_DECKS);
  const localDefault = local.find((d) => d.is_default) || local[0] || DEFAULT_DECKS[0];

  if (!isSupabaseConfigured || !supabase || !uid) {
    if (safeReadStorage<VocabDeck[] | null>(storageKey, null) === null) {
      safeWriteStorage(storageKey, local.length > 0 ? local : DEFAULT_DECKS);
    }
    return localDefault;
  }

  try {
    const { data: existingRows, error: fetchError } = await supabase
      .from('vocab_decks')
      .select('*')
      .eq('user_id', uid)
      .order('created_at', { ascending: true });

    if (!fetchError && Array.isArray(existingRows) && existingRows.length > 0) {
      const mapped = existingRows.map((row) => ({
        id: String(row.id),
        name: String(row.name),
        description: String(row.description || ''),
        color_hex: String(row.color_hex || '#10b981'),
        is_default: Boolean(row.is_default),
        created_at: String(row.created_at || new Date().toISOString()),
      }));
      safeWriteStorage(storageKey, mapped);
      return mapped.find((d) => d.is_default) || mapped[0];
    }

    const { data: createdRow, error: insertError } = await supabase
      .from('vocab_decks')
      .insert({
        user_id: uid,
        name: DEFAULT_DECKS[0].name,
        description: DEFAULT_DECKS[0].description,
        color_hex: DEFAULT_DECKS[0].color_hex,
        is_default: true,
      })
      .select('*')
      .single();

    if (!insertError && createdRow?.id) {
      const createdDeck: VocabDeck = {
        id: String(createdRow.id),
        name: String(createdRow.name),
        description: String(createdRow.description || ''),
        color_hex: String(createdRow.color_hex || '#10b981'),
        is_default: true,
        created_at: String(createdRow.created_at || new Date().toISOString()),
      };
      const merged = [createdDeck, ...local.filter((d) => d.id !== createdDeck.id)];
      safeWriteStorage(storageKey, merged);
      return createdDeck;
    }
  } catch {
    // non-fatal, return local default
  }

  return localDefault;
}

export async function listVocabDecks(
  user?: { id?: string | null; uid?: string | null } | null
): Promise<VocabDeck[]> {
  const uid = resolveUserId(user);
  const storageKey = getDecksStorageKey(user);
  const local = safeReadStorage<VocabDeck[]>(storageKey, DEFAULT_DECKS);
  if (!isSupabaseConfigured || !supabase || !uid) {
    return local.length > 0 ? local : DEFAULT_DECKS;
  }

  try {
    const { data, error } = await supabase
      .from('vocab_decks')
      .select('*')
      .eq('user_id', uid)
      .order('created_at', { ascending: true });

    if (error || !Array.isArray(data)) return local.length > 0 ? local : DEFAULT_DECKS;
    if (data.length === 0) {
      const defaultDeck = await ensureDefaultVocabDeck(user);
      return [defaultDeck];
    }
    const mapped = data.map((row) => ({
      id: String(row.id),
      name: String(row.name),
      description: String(row.description || ''),
      color_hex: String(row.color_hex || '#10b981'),
      is_default: Boolean(row.is_default),
      created_at: String(row.created_at || new Date().toISOString()),
    }));
    safeWriteStorage(storageKey, mapped);
    return mapped;
  } catch {
    return local.length > 0 ? local : DEFAULT_DECKS;
  }
}

export async function createVocabDeck(
  params: { name: string; description?: string; color_hex?: string },
  user?: { id?: string | null; uid?: string | null } | null
): Promise<VocabDeck> {
  const uid = resolveUserId(user);
  const storageKey = getDecksStorageKey(user);
  const existing = safeReadStorage<VocabDeck[]>(storageKey, DEFAULT_DECKS);
  const deck: VocabDeck = {
    id: `deck-${Date.now()}`,
    name: params.name.trim(),
    description: params.description?.trim() || '',
    color_hex: params.color_hex || '#10b981',
    is_default: false,
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase && uid) {
    try {
      const { data } = await supabase
        .from('vocab_decks')
        .insert({
          user_id: uid,
          name: deck.name,
          description: deck.description,
          color_hex: deck.color_hex,
          is_default: false,
        })
        .select('id, created_at')
        .single();
      if (data?.id) {
        deck.id = String(data.id);
        deck.created_at = String(data.created_at || deck.created_at);
      }
    } catch {
      // keep local deck
    }
  }

  safeWriteStorage(getDecksStorageKey(user), [...existing, deck]);
  emitWorkspaceUpdatedEvent({ action: 'create_deck', deckId: deck.id });
  return deck;
}

function mergeVocabItemLists(
  primary: UserVocabItem[],
  secondary: UserVocabItem[],
  capturedSrs: UserVocabItem[]
): UserVocabItem[] {
  const bySimplified = new Map<string, UserVocabItem>();
  for (const list of [primary, secondary, capturedSrs]) {
    for (const item of list) {
      const key = String(item?.simplified || '').trim();
      if (!key) continue;
      if (!bySimplified.has(key)) {
        bySimplified.set(key, item);
      }
    }
  }
  return Array.from(bySimplified.values());
}

export async function listVocabItems(
  user?: { id?: string | null; uid?: string | null } | null
): Promise<UserVocabItem[]> {
  const uid = resolveUserId(user);
  const storageKey = getItemsStorageKey(user);
  const cached = safeReadStorage<UserVocabItem[] | null>(storageKey, null);
  const capturedSrs = readCapturedSrsItemsForUser(user);

  if (!uid) {
    const baseLocal = cached && cached.length > 0 ? cached : createStarterItems();
    if (!cached) {
      safeWriteStorage(storageKey, baseLocal);
    }
    return baseLocal;
  }

  const localWorkspace = Array.isArray(cached) ? cached : [];

  if (!isSupabaseConfigured || !supabase) {
    return mergeVocabItemLists(localWorkspace, [], capturedSrs);
  }

  try {
    const { data, error } = await supabase
      .from('user_vocab_items')
      .select('*')
      .eq('user_id', uid)
      .order('next_review_at', { ascending: true });

    if (error || !Array.isArray(data)) {
      return mergeVocabItemLists(localWorkspace, [], capturedSrs);
    }

    const mapped: UserVocabItem[] = data.map((row) => ({
      id: String(row.id),
      deck_id: String(row.deck_id),
      dictionary_entry_id: row.dictionary_entry_id ? String(row.dictionary_entry_id) : null,
      simplified: String(row.simplified),
      pinyin: String(row.pinyin || ''),
      han_viet: String(row.han_viet || ''),
      meaning_vi: String(row.meaning_vi || ''),
      hsk_level: Number(row.hsk_level || 1),
      personal_mnemonic: String(row.personal_mnemonic || ''),
      tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
      source_context: Array.isArray(row.source_context)
        ? (row.source_context as VocabSourceContext[])
        : [],
      srs_state: (row.srs_state as SrsState) || 'new',
      stability: Number(row.stability || 0),
      difficulty: Number(row.difficulty || 5.0),
      ease_factor: Number(row.ease_factor || 2.5),
      interval_days: Number(row.interval_days || 0),
      repetitions: Number(row.repetitions || 0),
      lapses: Number(row.lapses || 0),
      next_review_at: String(row.next_review_at || new Date().toISOString()),
      last_reviewed_at: row.last_reviewed_at ? String(row.last_reviewed_at) : null,
      meaning_mastery: Number(row.meaning_mastery || 0),
      writing_mastery: Number(row.writing_mastery || 0),
      pronunciation_mastery: Number(row.pronunciation_mastery || 0),
    }));

    const mergedRemoteAndLocal = mergeVocabItemLists(mapped, localWorkspace, []);
    safeWriteStorage(storageKey, mergedRemoteAndLocal);
    return mergeVocabItemLists(mapped, localWorkspace, capturedSrs);
  } catch {
    return mergeVocabItemLists(localWorkspace, [], capturedSrs);
  }
}

export async function upsertWorkspaceVocabItem(
  params: UpsertWorkspaceVocabInput,
  user?: { id?: string | null; uid?: string | null } | null
): Promise<UserVocabItem | null> {
  const simplified = String(params?.simplified || '').trim();
  if (!simplified) return null;

  const uid = resolveUserId(user);
  const storageKey = getItemsStorageKey(user);
  const defaultDeck = await ensureDefaultVocabDeck(user);
  const resolvedDeckId = String(params.deck_id || defaultDeck.id || 'deck-default-core');
  const existingLocalList = safeReadStorage<UserVocabItem[] | null>(storageKey, null) || (uid ? [] : createStarterItems());
  const existing = existingLocalList.find((it) => it.simplified === simplified);

  const incomingContexts = Array.isArray(params.source_context) ? params.source_context : [];
  const existingContexts = Array.isArray(existing?.source_context) ? existing.source_context : [];
  const mergedContexts = [...incomingContexts, ...existingContexts]
    .filter((ctx, idx, arr) => ctx?.sentence_zh && arr.findIndex((x) => x.sentence_zh === ctx.sentence_zh) === idx)
    .slice(0, 5);

  const incomingTags = Array.isArray(params.tags) ? params.tags : [];
  const existingTags = Array.isArray(existing?.tags) ? existing.tags : [];
  const mergedTags = Array.from(new Set([...existingTags, ...incomingTags].filter(Boolean)));

  const nowIso = new Date().toISOString();
  let savedItem: UserVocabItem = existing
    ? {
        ...existing,
        deck_id: params.deck_id ? resolvedDeckId : existing.deck_id || resolvedDeckId,
        pinyin: String(params.pinyin || existing.pinyin || ''),
        han_viet: String(params.han_viet || existing.han_viet || ''),
        meaning_vi: String(params.meaning_vi || existing.meaning_vi || ''),
        hsk_level: params.hsk_level ? parseHskLevelNumber(params.hsk_level, existing.hsk_level || 1) : existing.hsk_level || 1,
        personal_mnemonic: params.personal_mnemonic !== undefined ? params.personal_mnemonic : existing.personal_mnemonic,
        tags: mergedTags,
        source_context: mergedContexts,
      }
    : {
        id: `vitem-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        deck_id: resolvedDeckId,
        simplified,
        pinyin: String(params.pinyin || ''),
        han_viet: String(params.han_viet || ''),
        meaning_vi: String(params.meaning_vi || ''),
        hsk_level: parseHskLevelNumber(params.hsk_level, 1),
        personal_mnemonic: String(params.personal_mnemonic || ''),
        tags: mergedTags,
        source_context: mergedContexts,
        srs_state: 'new',
        stability: 0,
        difficulty: 5.0,
        ease_factor: 2.5,
        interval_days: 0,
        repetitions: 0,
        lapses: 0,
        next_review_at: nowIso,
        last_reviewed_at: null,
        meaning_mastery: Number(params.meaning_mastery ?? 25),
        writing_mastery: 0,
        pronunciation_mastery: 0,
      };

  if (isSupabaseConfigured && supabase && uid && UUID_REGEX.test(resolvedDeckId)) {
    try {
      const { data: upserted, error } = await supabase
        .from('user_vocab_items')
        .upsert(
          {
            user_id: uid,
            deck_id: resolvedDeckId,
            simplified: savedItem.simplified,
            pinyin: savedItem.pinyin,
            han_viet: savedItem.han_viet,
            meaning_vi: savedItem.meaning_vi,
            hsk_level: savedItem.hsk_level,
            personal_mnemonic: savedItem.personal_mnemonic,
            tags: savedItem.tags,
            source_context: savedItem.source_context,
            meaning_mastery: savedItem.meaning_mastery,
            updated_at: nowIso,
          },
          { onConflict: 'user_id,simplified' }
        )
        .select('*')
        .single();

      if (!error && upserted?.id) {
        savedItem = {
          ...savedItem,
          id: String(upserted.id),
          deck_id: String(upserted.deck_id || resolvedDeckId),
          srs_state: (upserted.srs_state as SrsState) || savedItem.srs_state,
          next_review_at: String(upserted.next_review_at || savedItem.next_review_at),
        };
      }
    } catch {
      // preserve local item cleanly
    }
  }

  const nextList = existing
    ? existingLocalList.map((it) => (it.simplified === simplified ? savedItem : it))
    : [savedItem, ...existingLocalList];
  safeWriteStorage(storageKey, nextList);
  emitWorkspaceUpdatedEvent({ action: 'upsert_item', simplified: savedItem.simplified });
  markOnboardingStepDone(user, 'step_lookup_srs');
  return savedItem;
}

export async function deleteWorkspaceVocabItem(
  itemId: string,
  user?: { id?: string | null; uid?: string | null } | null
): Promise<UserVocabItem[]> {
  const uid = resolveUserId(user);
  const storageKey = getItemsStorageKey(user);
  const items = safeReadStorage<UserVocabItem[]>(storageKey, uid ? [] : createStarterItems());
  const target = items.find((it) => it.id === itemId);
  const nextItems = items.filter((it) => it.id !== itemId);
  safeWriteStorage(storageKey, nextItems);

  // Also remove bridged SRS entry if deleted card originated from hanzigo_vocab_srs_state
  if (uid && (itemId.startsWith('srs-') || target?.simplified)) {
    const hanziKey = itemId.startsWith('srs-') ? itemId.slice(4) : target?.simplified;
    if (hanziKey) {
      const srsKey = getUserStorageKey(CAPTURED_SRS_STORAGE_KEY, user || null);
      const rawMap = safeReadStorage<Record<string, unknown> | null>(srsKey, null);
      if (rawMap && typeof rawMap === 'object' && Object.prototype.hasOwnProperty.call(rawMap, hanziKey)) {
        const nextMap = { ...rawMap };
        delete nextMap[hanziKey];
        safeWriteStorage(srsKey, nextMap);
      }
    }
  }

  if (isSupabaseConfigured && supabase && uid && UUID_REGEX.test(itemId)) {
    try {
      await supabase
        .from('user_vocab_items')
        .delete()
        .eq('id', itemId)
        .eq('user_id', uid);
    } catch {
      // ignore remote deletion failures
    }
  }

  emitWorkspaceUpdatedEvent({ action: 'delete_item', itemId });
  return listVocabItems(user);
}

export async function saveVocabItemReview(
  updatedItem: UserVocabItem,
  rating: ReviewRating,
  user?: { id?: string | null; uid?: string | null } | null
): Promise<void> {
  const uid = resolveUserId(user);
  const storageKey = getItemsStorageKey(user);
  const items = safeReadStorage<UserVocabItem[]>(storageKey, uid ? [] : createStarterItems());
  const existsInWorkspace = items.some((it) => it.id === updatedItem.id || it.simplified === updatedItem.simplified);
  const nextItems = existsInWorkspace
    ? items.map((it) => (it.id === updatedItem.id || it.simplified === updatedItem.simplified ? updatedItem : it))
    : [updatedItem, ...items];
  safeWriteStorage(storageKey, nextItems);

  // Sync review update back to hanzigo_vocab_srs_state if item originated there
  if (uid && updatedItem.id.startsWith('srs-')) {
    const srsKey = getUserStorageKey(CAPTURED_SRS_STORAGE_KEY, user || null);
    const srsMap = safeReadStorage<Record<string, Record<string, unknown>> | null>(srsKey, null);
    if (srsMap && srsMap[updatedItem.simplified]) {
      srsMap[updatedItem.simplified] = {
        ...srsMap[updatedItem.simplified],
        repetitions: updatedItem.repetitions,
        repetition: updatedItem.repetitions,
        intervalDays: updatedItem.interval_days,
        interval_days: updatedItem.interval_days,
        easeFactor: updatedItem.ease_factor,
        ease_factor: updatedItem.ease_factor,
        lapseCount: updatedItem.lapses,
        lapse_count: updatedItem.lapses,
        lastReviewedAt: updatedItem.last_reviewed_at,
        last_reviewed_at: updatedItem.last_reviewed_at,
        nextReviewAt: updatedItem.next_review_at,
        next_review_at: updatedItem.next_review_at,
      };
      safeWriteStorage(srsKey, srsMap);
    }
  }

  void recordLearningEvent({
    userId: uid,
    sourceModule: 'srs_review',
    hskLevel: updatedItem.hsk_level,
    skillDomain: 'vocabulary',
    itemId: updatedItem.simplified,
    isCorrect: rating >= 3,
    scoreEarned: rating >= 3 ? 100 : rating === 2 ? 60 : 20,
    scoreMax: 100,
    durationMs: 5000,
    payload: {
      rating,
      intervalDays: updatedItem.interval_days,
      srsState: updatedItem.srs_state,
    },
  });

  if (isSupabaseConfigured && supabase && uid && UUID_REGEX.test(updatedItem.id)) {
    try {
      await supabase
        .from('user_vocab_items')
        .update({
          srs_state: updatedItem.srs_state,
          stability: updatedItem.stability,
          difficulty: updatedItem.difficulty,
          ease_factor: updatedItem.ease_factor,
          interval_days: updatedItem.interval_days,
          repetitions: updatedItem.repetitions,
          lapses: updatedItem.lapses,
          next_review_at: updatedItem.next_review_at,
          last_reviewed_at: updatedItem.last_reviewed_at,
          meaning_mastery: updatedItem.meaning_mastery,
          personal_mnemonic: updatedItem.personal_mnemonic,
          updated_at: new Date().toISOString(),
        })
        .eq('id', updatedItem.id)
        .eq('user_id', uid);
    } catch {
      // non-fatal for local starter items
    }
  }
}

export async function updatePersonalMnemonic(
  itemId: string,
  mnemonic: string,
  user?: { id?: string | null; uid?: string | null } | null
): Promise<UserVocabItem[]> {
  const uid = resolveUserId(user);
  const storageKey = getItemsStorageKey(user);
  const currentItems = await listVocabItems(user);
  const target = currentItems.find((it) => it.id === itemId);
  const updatedTarget = target ? { ...target, personal_mnemonic: mnemonic } : null;
  const nextItems = currentItems.map((it) =>
    it.id === itemId ? { ...it, personal_mnemonic: mnemonic } : it
  );

  if (!uid) {
    safeWriteStorage(storageKey, nextItems);
  } else if (updatedTarget) {
    const localList = safeReadStorage<UserVocabItem[]>(storageKey, []);
    const existsInLocal = localList.some(
      (it) => it.id === itemId || it.simplified === updatedTarget.simplified
    );
    const nextLocal = existsInLocal
      ? localList.map((it) =>
          it.id === itemId || it.simplified === updatedTarget.simplified ? updatedTarget : it
        )
      : [updatedTarget, ...localList];
    safeWriteStorage(storageKey, nextLocal);

    if (itemId.startsWith('srs-')) {
      const srsKey = getUserStorageKey(CAPTURED_SRS_STORAGE_KEY, user || null);
      const srsMap = safeReadStorage<Record<string, Record<string, unknown>> | null>(srsKey, null);
      if (srsMap && srsMap[updatedTarget.simplified]) {
        srsMap[updatedTarget.simplified] = {
          ...srsMap[updatedTarget.simplified],
          personal_mnemonic: mnemonic,
        };
        safeWriteStorage(srsKey, srsMap);
      }
    }
  }

  if (isSupabaseConfigured && supabase && uid && UUID_REGEX.test(itemId)) {
    try {
      await supabase
        .from('user_vocab_items')
        .update({ personal_mnemonic: mnemonic, updated_at: new Date().toISOString() })
        .eq('id', itemId)
        .eq('user_id', uid);
    } catch {
      // ignore
    }
  }
  return nextItems;
}

export function isVocabItemMastered(item: UserVocabItem): boolean {
  if (item.srs_state === 'review' && item.interval_days >= 7) return true;
  if (
    item.meaning_mastery >= 85 &&
    item.writing_mastery >= 80 &&
    item.pronunciation_mastery >= 80
  ) {
    return true;
  }
  return false;
}

export async function markVocabItemAsMastered(
  itemId: string,
  user?: { id?: string | null; uid?: string | null } | null
): Promise<UserVocabItem[]> {
  const now = new Date();
  const futureDate = new Date(now.getTime() + 365 * 24 * 3600 * 1000).toISOString();
  const uid = resolveUserId(user);
  const storageKey = getItemsStorageKey(user);
  const currentItems = await listVocabItems(user);
  const target = currentItems.find((it) => it.id === itemId);

  const nextItems = currentItems.map((it) =>
    it.id === itemId
      ? {
          ...it,
          srs_state: 'review' as SrsState,
          interval_days: Math.max(30, it.interval_days || 0),
          meaning_mastery: 100,
          writing_mastery: Math.max(85, it.writing_mastery || 0),
          pronunciation_mastery: Math.max(85, it.pronunciation_mastery || 0),
          last_reviewed_at: now.toISOString(),
          next_review_at: futureDate,
        }
      : it
  );
  const updatedTarget = nextItems.find((it) => it.id === itemId);

  if (!uid) {
    safeWriteStorage(storageKey, nextItems);
  } else if (updatedTarget) {
    const localList = safeReadStorage<UserVocabItem[]>(storageKey, []);
    const existsInLocal = localList.some(
      (it) => it.id === itemId || it.simplified === updatedTarget.simplified
    );
    const nextLocal = existsInLocal
      ? localList.map((it) =>
          it.id === itemId || it.simplified === updatedTarget.simplified ? updatedTarget : it
        )
      : [updatedTarget, ...localList];
    safeWriteStorage(storageKey, nextLocal);

    if (target?.id.startsWith('srs-')) {
      const srsKey = getUserStorageKey(CAPTURED_SRS_STORAGE_KEY, user || null);
      const srsMap = safeReadStorage<Record<string, Record<string, unknown>> | null>(srsKey, null);
      if (srsMap && srsMap[updatedTarget.simplified]) {
        srsMap[updatedTarget.simplified] = {
          ...srsMap[updatedTarget.simplified],
          repetitions: Math.max(4, Number(srsMap[updatedTarget.simplified].repetitions ?? 0)),
          repetition: Math.max(4, Number(srsMap[updatedTarget.simplified].repetition ?? 0)),
          intervalDays: 30,
          interval_days: 30,
          stage: 2,
          lastReviewedAt: now.toISOString(),
          last_reviewed_at: now.toISOString(),
          nextReviewAt: futureDate,
          next_review_at: futureDate,
        };
        safeWriteStorage(srsKey, srsMap);
      }
    }
  }

  if (isSupabaseConfigured && supabase && uid && UUID_REGEX.test(itemId)) {
    try {
      await supabase
        .from('user_vocab_items')
        .update({
          srs_state: 'review',
          interval_days: 30,
          meaning_mastery: 100,
          last_reviewed_at: now.toISOString(),
          next_review_at: futureDate,
          updated_at: now.toISOString(),
        })
        .eq('id', itemId)
        .eq('user_id', uid);
    } catch {
      // ignore remote error
    }
  }

  return nextItems;
}

export function computeWorkspaceStats(
  items: UserVocabItem[],
  now = new Date()
): WorkspaceStats {
  const endOfToday = new Date(now);
  endOfToday.setHours(23, 59, 59, 999);

  let dueToday = 0;
  let newCount = 0;
  let learningCount = 0;
  let masteredCount = 0;
  let leechCount = 0;

  for (const item of items) {
    const mastered = isVocabItemMastered(item);
    if (mastered) masteredCount += 1;
    else if (item.srs_state === 'new') newCount += 1;
    else learningCount += 1;

    if (item.lapses >= 3 && !mastered) leechCount += 1;

    const dueTime = new Date(item.next_review_at).getTime();
    if (!mastered && !Number.isNaN(dueTime) && dueTime <= endOfToday.getTime()) {
      dueToday += 1;
    }
  }

  const forecast7Days: Array<{ dateLabel: string; count: number }> = [];
  for (let d = 0; d < 7; d += 1) {
    const dayStart = new Date(now);
    dayStart.setHours(0, 0, 0, 0);
    dayStart.setDate(dayStart.getDate() + d);
    const dayEnd = new Date(dayStart);
    dayEnd.setHours(23, 59, 59, 999);

    const count = items.filter((item) => {
      if (isVocabItemMastered(item)) return false;
      const t = new Date(item.next_review_at).getTime();
      if (Number.isNaN(t)) return false;
      if (d === 0) return t <= dayEnd.getTime();
      return t >= dayStart.getTime() && t <= dayEnd.getTime();
    }).length;

    const label =
      d === 0
        ? 'Hôm nay'
        : `${String(dayStart.getDate()).padStart(2, '0')}/${String(dayStart.getMonth() + 1).padStart(2, '0')}`;
    forecast7Days.push({ dateLabel: label, count });
  }

  return {
    dueToday,
    newCount,
    learningCount,
    masteredCount,
    leechCount,
    forecast7Days,
  };
}

export function buildReviewSessionItems(
  items: UserVocabItem[],
  allPool: UserVocabItem[],
  preferredMode: 'mixed' | ReviewModalMode = 'mixed',
  includeMastered = false
): MultiModalReviewCard[] {
  const activeItems = includeMastered ? items : items.filter((item) => !isVocabItemMastered(item));
  return activeItems.map((item, idx) => {
    const hasSentence = Boolean(
      item.source_context?.[0]?.sentence_zh &&
        item.source_context[0].sentence_zh.includes(item.simplified)
    );

    let mode: ReviewModalMode = 'flashcard';
    if (preferredMode !== 'mixed') {
      mode = preferredMode === 'context_cloze' && !hasSentence ? 'flashcard' : preferredMode;
    } else {
      const mod = idx % 3;
      if (mod === 1 && allPool.length >= 2) mode = 'audio_choice';
      else if (mod === 2 && hasSentence) mode = 'context_cloze';
      else mode = 'flashcard';
    }

    const distractors = allPool.filter((other) => other.id !== item.id).slice(0, 3);
    const audioOptions =
      mode === 'audio_choice'
        ? [item, ...distractors].sort((a, b) => a.simplified.localeCompare(b.simplified))
        : undefined;

    const clozePrompt =
      mode === 'context_cloze' && hasSentence
        ? item.source_context[0].sentence_zh.replace(item.simplified, '______')
        : undefined;

    return {
      item,
      mode,
      audioOptions,
      clozePrompt,
    };
  });
}

