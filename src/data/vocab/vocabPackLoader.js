/**
 * =========================================================================
 * HANZIGO — LAZY VOCABULARY EXPANSION PACK LOADER
 * =========================================================================
 * Cơ chế tải chậm (dynamic import + session Promise cache) giúp giữ gọn Entry index.js
 * và chunk data-chinese trong khi mở rộng kho từ vựng đạt 100% chuẩn HSK 2.0/3.0.
 */

export const VOCAB_EXPANSION_METADATA = {
  3: {
    level: 3,
    levelLabel: 'HSK 3',
    count: 187,
    examSystem: 'both',
    chunkName: 'vocab-pack-hsk3',
    available: true,
  },
  4: {
    level: 4,
    levelLabel: 'HSK 4',
    count: 480,
    examSystem: 'both',
    chunkName: 'vocab-pack-hsk4-a+b',
    available: true,
  },
};

const PACK_PROMISE_CACHE = new Map();
const PACK_ITEMS_CACHE = new Map();
const LOADED_BY_HANZI = new Map();

function normalizePackLevel(level) {
  const num = Number(String(level || '').replace(/[^\d]/g, ''));
  return Number.isFinite(num) && num >= 1 && num <= 9 ? num : 0;
}

function registerLoadedItems(level, items = []) {
  const safeItems = Array.isArray(items) ? items : [];
  PACK_ITEMS_CACHE.set(level, safeItems);
  for (const item of safeItems) {
    if (item?.hanzi && !LOADED_BY_HANZI.has(item.hanzi)) {
      LOADED_BY_HANZI.set(item.hanzi, item);
    }
  }
  return safeItems;
}

/**
 * Nạp động gói từ vựng mở rộng theo cấp độ (cache Promise trong phiên).
 */
export function loadVocabExpansionPack(level) {
  const numLevel = normalizePackLevel(level);
  const meta = VOCAB_EXPANSION_METADATA[numLevel];
  if (!meta || !meta.available) {
    return Promise.resolve([]);
  }

  if (PACK_PROMISE_CACHE.has(numLevel)) {
    return PACK_PROMISE_CACHE.get(numLevel);
  }

  let loaderPromise;
  if (numLevel === 3) {
    loaderPromise = import('./hsk3ExpansionPack.js').then((mod) =>
      registerLoadedItems(3, mod.HSK3_EXPANSION_PACK || mod.default || [])
    );
  } else if (numLevel === 4) {
    loaderPromise = Promise.all([
      import('./hsk4ExpansionPartA.js'),
      import('./hsk4ExpansionPartB.js'),
    ]).then(([modA, modB]) =>
      registerLoadedItems(4, [
        ...(modA.HSK4_EXPANSION_PART_A || modA.default || []),
        ...(modB.HSK4_EXPANSION_PART_B || modB.default || []),
      ])
    );
  } else {
    loaderPromise = Promise.resolve([]);
  }

  const guarded = loaderPromise.catch((err) => {
    PACK_PROMISE_CACHE.delete(numLevel);
    console.warn(`[VocabPackLoader] Failed to load HSK ${numLevel} pack:`, err?.message || err);
    return [];
  });

  PACK_PROMISE_CACHE.set(numLevel, guarded);
  return guarded;
}

/**
 * Nạp tất cả gói mở rộng khả dụng đến hết cấp độ maxLevel.
 */
export async function loadAllVocabUpTo(maxLevel = 3) {
  const cap = normalizePackLevel(maxLevel) || 3;
  const levelsToLoad = Object.keys(VOCAB_EXPANSION_METADATA)
    .map(Number)
    .filter((lvl) => lvl <= cap && VOCAB_EXPANSION_METADATA[lvl]?.available)
    .sort((a, b) => a - b);

  const chunks = await Promise.all(levelsToLoad.map((lvl) => loadVocabExpansionPack(lvl)));
  const deduped = new Map();
  for (const chunk of chunks) {
    for (const item of chunk) {
      if (item?.hanzi && !deduped.has(item.hanzi)) {
        deduped.set(item.hanzi, item);
      }
    }
  }
  return Array.from(deduped.values());
}

/**
 * Trả về toàn bộ các từ mở rộng đã được nạp vào bộ nhớ trong phiên hiện tại (O(1) / sync).
 */
export function getLoadedExpansionVocab() {
  const all = [];
  for (const lvl of Array.from(PACK_ITEMS_CACHE.keys()).sort((a, b) => a - b)) {
    all.push(...(PACK_ITEMS_CACHE.get(lvl) || []));
  }
  return all;
}

/**
 * Tra nhanh 1 chữ/từ trong các gói mở rộng đã nạp.
 */
export function lookupLoadedExpansionWord(hanzi = '') {
  const clean = String(hanzi || '').trim();
  if (!clean) return null;
  return LOADED_BY_HANZI.get(clean) || null;
}

function parseCoreNumericLevel(rawLevel) {
  if (typeof rawLevel === 'number') return rawLevel;
  const s = String(rawLevel || '').toUpperCase();
  if (/7\s*[-–]\s*9/.test(s)) return 7;
  const m = s.match(/([1-9])/);
  return m ? Number(m[1]) : 1;
}

/**
 * Tính toán đồng bộ tổng số từ toàn hệ thống (Kho lõi + Metadata gói mở rộng)
 * giúp RoadmapPage hiển thị % độ phủ chính xác mà không cần tải trước mảng từ vựng nặng.
 */
export function getVocabCatalogStats(baseVocabList = []) {
  const byLevel = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  const safeBase = Array.isArray(baseVocabList) ? baseVocabList : [];

  for (const item of safeBase) {
    const lvl = parseCoreNumericLevel(item?.level);
    if (byLevel[lvl] !== undefined) {
      byLevel[lvl] += 1;
    }
  }

  for (const meta of Object.values(VOCAB_EXPANSION_METADATA)) {
    if (meta?.available && byLevel[meta.level] !== undefined) {
      byLevel[meta.level] += Number(meta.count) || 0;
    }
  }

  const cumulativeByLevel = {};
  let running = 0;
  for (let lvl = 1; lvl <= 9; lvl++) {
    running += byLevel[lvl] || 0;
    cumulativeByLevel[lvl] = running;
  }

  return {
    coreTotal: safeBase.length,
    expansionTotal: Object.values(VOCAB_EXPANSION_METADATA).reduce(
      (sum, m) => sum + (m?.available ? Number(m.count) || 0 : 0),
      0
    ),
    totalWithExpansion: running,
    byLevel,
    cumulativeByLevel,
  };
}
