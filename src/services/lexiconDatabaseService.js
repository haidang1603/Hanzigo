/**
 * =========================================================================
 * HANZIGO — DATABASE-FIRST HSK LEXICON SERVICE (HSK 2.0 & 3.0)
 * =========================================================================
 * - Phân trang Keyset `40` từ/lần qua RPC `get_hsk_lexicon_page` (0 COUNT(*) nặng).
 * - LRU Cache RAM (`60` trang / TTL `5 phút`, `300` từ tra cứu, `15 phút` thống kê).
 * - Deduplication request đang bay (in-flight) cho các truy vấn trùng khóa.
 * - Tự động rơi mượt về kho Tầng 1 (`1.689` từ lõi + gói P1) khi offline hoặc
 *   Supabase chưa chạy migration (`PGRST202` / `42P01`).
 * =========================================================================
 */

import { supabase, isSupabaseConfigured } from '../supabase/config.js';
import { VOCABULARY_LIST } from '../data/chineseData.js';
import {
  getLoadedExpansionVocab,
  getVocabCatalogStats,
  loadAllVocabUpTo,
} from '../data/vocab/vocabPackLoader.js';
import {
  lookupUnifiedChineseWord,
  registerRuntimeLexiconLookup,
} from './unifiedLookupService.js';
import { getUserStorageKey } from '../utils/gamification.js';

export const DEFAULT_PAGE_LIMIT = 40;
export const MIN_PAGE_LIMIT = 10;
export const MAX_PAGE_LIMIT = 60;
export const PAGE_CACHE_MAX = 60;
export const PAGE_CACHE_TTL_MS = 5 * 60 * 1000;
export const COUNTS_CACHE_TTL_MS = 15 * 60 * 1000;
export const RUNTIME_WORD_CACHE_MAX = 300;
export const MAX_LOOKUP_BATCH = 20;
export const TIER2_SRS_SNAPSHOT_BASE = 'hanzigo_tier2_srs_snapshots_v1';

const pageCache = new Map();
const inFlightPageRequests = new Map();
const runtimeLexiconCache = new Map();
let countsCache = null;

function clampLimit(limit) {
  const num = Number(limit);
  if (!Number.isFinite(num)) return DEFAULT_PAGE_LIMIT;
  return Math.min(MAX_PAGE_LIMIT, Math.max(MIN_PAGE_LIMIT, Math.trunc(num)));
}

function normalizeSearchInput(query) {
  return String(query || '').trim().slice(0, 64);
}

export function normalizePlainPinyin(str = '') {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/gi, 'u')
    .replace(/[^a-z0-9]/gi, '')
    .toLowerCase();
}

function parseNumericLevel(rawLevel) {
  if (typeof rawLevel === 'number') {
    const n = Math.trunc(rawLevel);
    return n >= 1 && n <= 9 ? n : null;
  }
  const s = String(rawLevel || '').trim();
  const match = s.match(/([1-9])/);
  return match ? Number(match[1]) : null;
}

/**
 * Chuẩn hóa bản ghi từ PostgreSQL `hsk_master_lexicon` (hoặc Tầng 1)
 * sang schema thống nhất của HanziGo.
 */
export function normalizeLexiconRow(row) {
  if (!row || !row.hanzi) return null;

  const hsk2Level =
    row.hsk2_level !== undefined && row.hsk2_level !== null
      ? Number(row.hsk2_level)
      : row.hsk2Level !== undefined && row.hsk2Level !== null
        ? Number(row.hsk2Level)
        : null;
  const hsk3Level =
    row.hsk3_level !== undefined && row.hsk3_level !== null
      ? Number(row.hsk3_level)
      : row.hsk3Level !== undefined && row.hsk3Level !== null
        ? Number(row.hsk3Level)
        : null;

  const displayLevelNum = hsk3Level || hsk2Level || parseNumericLevel(row.level) || 1;
  const levelLabel =
    row.levelLabel ||
    (typeof row.level === 'string' && row.level.trim() ? row.level.trim() : `HSK ${displayLevelNum}`);

  const exampleHanzi = row.example_hanzi ?? row.exampleHanzi ?? row.example?.hanzi ?? '';
  const examplePinyin = row.example_pinyin ?? row.examplePinyin ?? row.example?.pinyin ?? '';
  const exampleVi = row.example_vi ?? row.exampleVi ?? row.example?.meaning ?? '';

  const meaningVi = String(row.meaning_vi ?? row.meaningVi ?? row.meaning ?? '').trim();
  const sinoVietnamese = String(row.sino_vietnamese ?? row.sinoVietnamese ?? row.hanviet ?? '').trim();

  return {
    id: String(row.id || `lex-${row.hanzi}`),
    hanzi: String(row.hanzi).trim(),
    traditional: String(row.traditional || row.hanzi).trim(),
    pinyin: String(row.pinyin || '').trim(),
    pinyinPlain: String(row.pinyin_plain || row.pinyinPlain || normalizePlainPinyin(row.pinyin || '')),
    meaningVi,
    meaning: meaningVi,
    sinoVietnamese,
    hanviet: sinoVietnamese,
    pos: String(row.pos_tag || row.pos || 'Từ vựng').trim(),
    level: levelLabel,
    hsk2Level: Number.isFinite(hsk2Level) && hsk2Level >= 1 && hsk2Level <= 6 ? hsk2Level : null,
    hsk3Level: Number.isFinite(hsk3Level) && hsk3Level >= 1 && hsk3Level <= 9 ? hsk3Level : null,
    sortRank: Number(row.sort_rank ?? row.sortRank ?? 0),
    exampleHanzi,
    examplePinyin,
    exampleVi,
    example: exampleHanzi
      ? {
          hanzi: exampleHanzi,
          pinyin: examplePinyin,
          meaning: exampleVi,
        }
      : null,
    sourceTier: row.source_tier || row.sourceTier || 'expansion_verified',
  };
}

function getCachedLexiconWord(term) {
  const clean = String(term || '').trim();
  if (!clean || !runtimeLexiconCache.has(clean)) return null;
  const val = runtimeLexiconCache.get(clean);
  runtimeLexiconCache.delete(clean);
  runtimeLexiconCache.set(clean, val);
  return val;
}

function setCachedLexiconWord(item) {
  if (!item?.hanzi) return;
  const key = item.hanzi;
  if (runtimeLexiconCache.has(key)) {
    runtimeLexiconCache.delete(key);
  }
  runtimeLexiconCache.set(key, item);
  while (runtimeLexiconCache.size > RUNTIME_WORD_CACHE_MAX) {
    const oldestKey = runtimeLexiconCache.keys().next().value;
    if (oldestKey === undefined) break;
    runtimeLexiconCache.delete(oldestKey);
  }
}

// Đăng ký hook đồng bộ nhẹ vào unifiedLookupService (không tạo import ngược)
registerRuntimeLexiconLookup(getCachedLexiconWord);

function getFromPageCache(key) {
  if (!pageCache.has(key)) return null;
  const entry = pageCache.get(key);
  if (!entry || Date.now() - entry.cachedAt > PAGE_CACHE_TTL_MS) {
    pageCache.delete(key);
    return null;
  }
  // LRU refresh
  pageCache.delete(key);
  pageCache.set(key, entry);
  return entry.value;
}

function setInPageCache(key, value) {
  if (pageCache.has(key)) {
    pageCache.delete(key);
  }
  pageCache.set(key, { value, cachedAt: Date.now() });
  while (pageCache.size > PAGE_CACHE_MAX) {
    const oldestKey = pageCache.keys().next().value;
    if (oldestKey === undefined) break;
    pageCache.delete(oldestKey);
  }
}

function resolveRpcClient(deps) {
  if (deps?.supabase) return deps.supabase;
  if (!isSupabaseConfigured || !supabase) return null;
  return supabase;
}

async function buildTier1NormalizedPool() {
  try {
    await loadAllVocabUpTo(4);
  } catch {
    // Bỏ qua nếu nạp gói mở rộng gặp lỗi, vẫn giữ VOCABULARY_LIST lõi
  }

  const combined = [...(VOCABULARY_LIST || []), ...(getLoadedExpansionVocab() || [])];
  const dedup = new Map();
  let rank = 1;

  for (const raw of combined) {
    if (!raw?.hanzi || dedup.has(raw.hanzi)) continue;
    const lvNum = parseNumericLevel(raw.level) || 1;
    const hsk2 = lvNum <= 6 ? lvNum : null;
    const hsk3 = lvNum;
    const normalized = normalizeLexiconRow({
      ...raw,
      id: raw.id !== undefined ? String(raw.id) : `local-${rank}`,
      hsk2_level: raw.hsk2Level ?? hsk2,
      hsk3_level: raw.hsk3Level ?? hsk3,
      sort_rank: rank,
      source_tier: 'core_verified',
    });
    if (normalized) {
      dedup.set(normalized.hanzi, normalized);
      rank += 1;
    }
  }

  return Array.from(dedup.values());
}

async function fetchTier1FallbackPage({ system, level, query, cursor, limit }) {
  const pool = await buildTier1NormalizedPool();
  const safeQuery = normalizeSearchInput(query).toLowerCase();
  const safeQueryPlain = normalizePlainPinyin(safeQuery);

  const filtered = pool.filter((item) => {
    if (system === 'hsk_2_0') {
      if (!item.hsk2Level) return false;
      if (level !== null && item.hsk2Level !== level) return false;
    } else {
      if (!item.hsk3Level) return false;
      if (level !== null && item.hsk3Level !== level) return false;
    }

    if (cursor && cursor.rank !== undefined && cursor.id !== undefined) {
      const rankDiff = item.sortRank - Number(cursor.rank);
      if (rankDiff < 0) return false;
      if (rankDiff === 0 && String(item.id) <= String(cursor.id)) return false;
    }

    if (safeQuery) {
      const matchHanzi = item.hanzi.toLowerCase().includes(safeQuery);
      const matchPy = safeQueryPlain && item.pinyinPlain.includes(safeQueryPlain);
      const matchVi = item.meaningVi.toLowerCase().includes(safeQuery);
      const matchHv = item.sinoVietnamese.toLowerCase().includes(safeQuery);
      if (!matchHanzi && !matchPy && !matchVi && !matchHv) return false;
    }

    return true;
  });

  const hasMore = filtered.length > limit;
  const items = filtered.slice(0, limit);
  const last = items[items.length - 1];
  const nextCursor = last ? { rank: last.sortRank, id: last.id } : null;

  return {
    items,
    hasMore,
    nextCursor,
    source: 'local_fallback',
    fallbackNotice: 'Đang hiển thị kho từ vựng nội bộ Tầng 1 (chế độ dự phòng).',
  };
}

/**
 * Phân trang Keyset 40 từ/lần từ Supabase `get_hsk_lexicon_page`,
 * tự động fallback mượt về Tầng 1 khi DB chưa sẵn sàng hoặc offline.
 */
export async function fetchLexiconPage(
  { system = 'hsk_2_0', level = null, query = '', cursor = null, limit = DEFAULT_PAGE_LIMIT } = {},
  deps = null
) {
  const safeSystem = system === 'hsk_3_0' ? 'hsk_3_0' : 'hsk_2_0';
  const safeLevel = level !== null && level !== undefined ? parseNumericLevel(level) : null;
  const safeQuery = normalizeSearchInput(query);
  const safeLimit = clampLimit(limit);
  const cursorRank = cursor?.rank ?? null;
  const cursorId = cursor?.id ?? null;

  const cacheKey = `${safeSystem}:${safeLevel ?? 'all'}:${safeQuery.toLowerCase()}:${cursorRank ?? 0}:${cursorId ?? ''}:${safeLimit}`;
  const cached = getFromPageCache(cacheKey);
  if (cached) {
    return cached;
  }

  if (inFlightPageRequests.has(cacheKey)) {
    return inFlightPageRequests.get(cacheKey);
  }

  const promise = (async () => {
    const rpcClient = resolveRpcClient(deps);
    if (rpcClient) {
      try {
        const { data, error } = await rpcClient.rpc('get_hsk_lexicon_page', {
          p_system: safeSystem,
          p_level: safeLevel,
          p_query: safeQuery || null,
          p_cursor_rank: cursorRank,
          p_cursor_id: cursorId,
          p_limit: safeLimit,
        });

        if (!error && Array.isArray(data)) {
          const hasMore = data.length > safeLimit;
          const items = data.slice(0, safeLimit).map(normalizeLexiconRow).filter(Boolean);
          for (const item of items) {
            setCachedLexiconWord(item);
          }
          const last = items[items.length - 1];
          const result = {
            items,
            hasMore,
            nextCursor: last ? { rank: last.sortRank, id: last.id } : null,
            source: 'supabase_rpc',
            fallbackNotice: '',
          };
          setInPageCache(cacheKey, result);
          return result;
        }
      } catch {
        // Rơi mượt về Tầng 1 bên dưới khi lỗi mạng / chưa chạy migration
      }
    }

    const fallbackResult = await fetchTier1FallbackPage({
      system: safeSystem,
      level: safeLevel,
      query: safeQuery,
      cursor,
      limit: safeLimit,
    });
    setInPageCache(cacheKey, fallbackResult);
    return fallbackResult;
  })().finally(() => {
    inFlightPageRequests.delete(cacheKey);
  });

  inFlightPageRequests.set(cacheKey, promise);
  return promise;
}

function buildLocalCountsFallback() {
  const stats = getVocabCatalogStats(VOCABULARY_LIST);
  const hsk2ByLevel = {};
  let hsk2Total = 0;
  for (let lv = 1; lv <= 6; lv += 1) {
    const cnt = stats.byLevel[lv] || 0;
    hsk2ByLevel[String(lv)] = cnt;
    hsk2Total += cnt;
  }
  const hsk3ByLevel = {};
  let hsk3Total = 0;
  for (let lv = 1; lv <= 9; lv += 1) {
    const cnt = stats.byLevel[lv] || 0;
    hsk3ByLevel[String(lv)] = cnt;
    hsk3Total += cnt;
  }
  return {
    totalPublished: stats.totalWithExpansion,
    hsk_2_0: { total: hsk2Total, byLevel: hsk2ByLevel },
    hsk_3_0: { total: hsk3Total, byLevel: hsk3ByLevel },
    source: 'local_fallback',
  };
}

/**
 * Thống kê tổng số từ đã xuất bản theo từng cấp (cache 15 phút).
 */
export async function fetchLexiconCounts(deps = null) {
  if (countsCache && Date.now() - countsCache.cachedAt < COUNTS_CACHE_TTL_MS) {
    return countsCache.value;
  }

  const rpcClient = resolveRpcClient(deps);
  if (rpcClient) {
    try {
      const { data, error } = await rpcClient.rpc('get_hsk_lexicon_counts');
      if (!error && data && typeof data === 'object') {
        const value = {
          totalPublished: Number(data.totalPublished || 0),
          hsk_2_0: {
            total: Number(data.hsk_2_0?.total || 0),
            byLevel: data.hsk_2_0?.byLevel || {},
          },
          hsk_3_0: {
            total: Number(data.hsk_3_0?.total || 0),
            byLevel: data.hsk_3_0?.byLevel || {},
          },
          source: 'supabase_rpc',
        };
        countsCache = { value, cachedAt: Date.now() };
        return value;
      }
    } catch {
      // Fallback Tầng 1 an toàn
    }
  }

  const localCounts = buildLocalCountsFallback();
  countsCache = { value: localCounts, cachedAt: Date.now() };
  return localCounts;
}

/**
 * Tra từ 2 tầng bất đồng bộ: Tầng 1 (0ms) -> LRU RAM Cache -> RPC `lookup_hsk_lexicon_terms`.
 */
export async function lookupUnifiedChineseWordAsync(term = '', deps = null) {
  const clean = String(term || '').trim();
  if (!clean) return null;

  const cached = getCachedLexiconWord(clean);
  if (cached) {
    return { ...cached, found: true, isExactMatch: true };
  }

  const tier1 = lookupUnifiedChineseWord(clean);
  if (tier1?.found && tier1?.isExactMatch) {
    return { ...tier1, sourceTier: 'core_verified' };
  }

  const rpcClient = resolveRpcClient(deps);
  if (!rpcClient) return null;

  try {
    const { data, error } = await rpcClient.rpc('lookup_hsk_lexicon_terms', {
      p_terms: [clean],
    });
    if (error || !Array.isArray(data) || data.length === 0) return null;
    const normalized = normalizeLexiconRow(data[0]);
    if (!normalized) return null;
    setCachedLexiconWord(normalized);
    return { ...normalized, found: true };
  } catch {
    return null;
  }
}

/**
 * Nạp trước tối đa 20 từ chưa có ở Tầng 1/cache chỉ bằng 1 RPC duy nhất.
 */
export async function prefetchUnifiedChineseWords(terms = [], deps = null) {
  if (!Array.isArray(terms) || terms.length === 0) return [];

  const uniqueUnknown = [];
  const seen = new Set();

  for (const raw of terms) {
    const clean = String(raw || '').trim();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    if (lookupUnifiedChineseWord(clean)?.isExactMatch) continue;
    if (getCachedLexiconWord(clean)) continue;
    uniqueUnknown.push(clean);
    if (uniqueUnknown.length >= MAX_LOOKUP_BATCH) break;
  }

  if (uniqueUnknown.length === 0) return [];

  const rpcClient = resolveRpcClient(deps);
  if (!rpcClient) return [];

  try {
    const { data, error } = await rpcClient.rpc('lookup_hsk_lexicon_terms', {
      p_terms: uniqueUnknown,
    });
    if (error || !Array.isArray(data)) return [];
    const saved = [];
    for (const row of data) {
      const normalized = normalizeLexiconRow(row);
      if (normalized) {
        setCachedLexiconWord(normalized);
        saved.push(normalized);
      }
    }
    return saved;
  } catch {
    return [];
  }
}

/**
 * Lưu snapshot nhẹ của từ Tầng 2 gắn theo userId để Flashcard SRS hoạt động khi offline.
 */
export function saveTier2SrsSnapshot(item, user = null) {
  if (!item?.hanzi || typeof localStorage === 'undefined') return null;
  try {
    const storageKey = getUserStorageKey(TIER2_SRS_SNAPSHOT_BASE, user);
    const existingRaw = localStorage.getItem(storageKey);
    const list = existingRaw ? JSON.parse(existingRaw) : [];
    const safeList = Array.isArray(list) ? list : [];

    const snapshot = {
      id: item.id || `lex-${item.hanzi}`,
      hanzi: item.hanzi,
      traditional: item.traditional || item.hanzi,
      pinyin: item.pinyin || '',
      meaningVi: item.meaningVi || item.meaning || '',
      sinoVietnamese: item.sinoVietnamese || item.hanviet || '',
      hsk2Level: item.hsk2Level ?? null,
      hsk3Level: item.hsk3Level ?? null,
      savedAt: new Date().toISOString(),
    };

    const next = [snapshot, ...safeList.filter((entry) => entry?.hanzi !== snapshot.hanzi)].slice(
      0,
      500
    );
    localStorage.setItem(storageKey, JSON.stringify(next));
    return snapshot;
  } catch {
    return null;
  }
}

export function getTier2SrsSnapshots(user = null) {
  if (typeof localStorage === 'undefined') return [];
  try {
    const storageKey = getUserStorageKey(TIER2_SRS_SNAPSHOT_BASE, user);
    const raw = localStorage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getLexiconCacheInspectStatsForTests() {
  return {
    pageCacheSize: pageCache.size,
    pageCacheKeys: Array.from(pageCache.keys()),
    runtimeWordCacheSize: runtimeLexiconCache.size,
    inFlightSize: inFlightPageRequests.size,
  };
}

export function resetLexiconServiceCachesForTests() {
  pageCache.clear();
  inFlightPageRequests.clear();
  runtimeLexiconCache.clear();
  countsCache = null;
}
