/**
 * =========================================================================
 * HANZIGO — LAZY GRAMMAR EXPANSION LOADER (HSK 1–3 CHUẨN GF 0025-2021)
 * =========================================================================
 * - Chỉ giữ metadata nhẹ (< 1 KB) trong bundle khởi động.
 * - Nạp 3 gói ngữ pháp HSK 1 (+28), HSK 2 (+61), HSK 3 (+61) hoàn toàn qua
 *   dynamic import() với single-flight Promise cache trong phiên.
 * - Sẵn khung mở rộng cho HSK 4–9 ở các đợt sau.
 * =========================================================================
 */

export const GRAMMAR_GF30_TARGETS = {
  1: 48,
  2: 81,
  3: 81,
  4: 76,
  5: 71,
  6: 67,
  7: 148,
};

export const GRAMMAR_CORE_COUNTS = {
  1: 20,
  2: 20,
  3: 20,
  4: 20,
  5: 20,
  6: 20,
  7: 60,
};

export const GRAMMAR_EXPANSION_COUNTS = {
  1: 28,
  2: 61,
  3: 61,
  4: 0,
  5: 0,
  6: 0,
  7: 0,
};

const LEVEL_IMPORTERS = {
  1: () => import('./hsk1GrammarExpansion.js').then((m) => m.HSK1_GRAMMAR_EXPANSION || []),
  2: () => import('./hsk2GrammarExpansion.js').then((m) => m.HSK2_GRAMMAR_EXPANSION || []),
  3: () => import('./hsk3GrammarExpansion.js').then((m) => m.HSK3_GRAMMAR_EXPANSION || []),
};

const loadedByLevel = new Map();
const inFlightByLevel = new Map();

export function normalizeGrammarLevel(rawLevel) {
  if (typeof rawLevel === 'number') {
    const n = Math.trunc(rawLevel);
    return n >= 1 && n <= 9 ? n : null;
  }
  const s = String(rawLevel || '').trim();
  if (/7\s*[-–]\s*9/.test(s)) return 7;
  const match = s.match(/([1-9])/);
  return match ? Number(match[1]) : null;
}

export function normalizeLessonCanonicalId(lessonId) {
  if (!lessonId) return '';
  if (typeof lessonId === 'string' && /^l-\d{3}$/i.test(lessonId.trim())) {
    return lessonId.trim().toLowerCase();
  }
  const num = Number(String(lessonId).replace(/\D/g, ''));
  if (!Number.isFinite(num) || num <= 0) return String(lessonId).trim();
  if (num >= 101 && num <= 960) return `l-${num}`;
  const band = Math.ceil(num / 20);
  const idxInBand = ((num - 1) % 20) + 1;
  if (band >= 1 && band <= 9) {
    return `l-${band}${String(idxInBand).padStart(2, '0')}`;
  }
  return `l-${num}`;
}

/**
 * Thống kê tức thì (< 1 KB, không kéo dữ liệu mảng vào bundle chính).
 */
export function getGrammarCatalogStats() {
  const levels = [1, 2, 3, 4, 5, 6, 7];
  const byLevel = {};
  const cumulativeByLevel = {};

  let cumCurrent = 0;
  let cumTarget = 0;
  let totalCore = 0;
  let totalExpansion = 0;

  for (const lv of levels) {
    const core = GRAMMAR_CORE_COUNTS[lv] || 0;
    const expansion = GRAMMAR_EXPANSION_COUNTS[lv] || 0;
    const current = core + expansion;
    const target = GRAMMAR_GF30_TARGETS[lv] || current;

    totalCore += core;
    totalExpansion += expansion;
    cumCurrent += current;
    cumTarget += target;

    byLevel[lv] = {
      level: lv,
      core,
      expansion,
      current,
      target,
      pct: target > 0 ? Number(((current / target) * 100).toFixed(1)) : 100,
    };

    cumulativeByLevel[lv] = {
      level: lv,
      current: cumCurrent,
      target: cumTarget,
      pct: cumTarget > 0 ? Number(((cumCurrent / cumTarget) * 100).toFixed(1)) : 100,
    };
  }

  return {
    byLevel,
    cumulativeByLevel,
    totalCore,
    totalExpansion,
    totalCurrent: cumCurrent,
    totalTarget: cumTarget,
    overallPct: cumTarget > 0 ? Number(((cumCurrent / cumTarget) * 100).toFixed(1)) : 100,
  };
}

/**
 * Nạp lazy 1 gói ngữ pháp theo cấp độ (single-flight Promise cache).
 */
export function loadGrammarExpansionPack(level, customImporters = null) {
  const numLevel = normalizeGrammarLevel(level);
  if (!numLevel) return Promise.resolve([]);

  if (loadedByLevel.has(numLevel)) {
    return Promise.resolve(loadedByLevel.get(numLevel));
  }

  if (inFlightByLevel.has(numLevel)) {
    return inFlightByLevel.get(numLevel);
  }

  const importers = customImporters || LEVEL_IMPORTERS;
  const loader = importers[numLevel];
  if (typeof loader !== 'function') {
    return Promise.resolve([]);
  }

  const promise = Promise.resolve()
    .then(() => loader())
    .then((items) => {
      const normalized = Array.isArray(items) ? items : [];
      loadedByLevel.set(numLevel, normalized);
      return normalized;
    })
    .catch(() => [])
    .finally(() => {
      inFlightByLevel.delete(numLevel);
    });

  inFlightByLevel.set(numLevel, promise);
  return promise;
}

/**
 * Nạp song song các gói ngữ pháp từ HSK 1 đến maxLevel (tối đa cấp 3 trong đợt hiện tại).
 */
export async function loadAllGrammarUpTo(maxLevel = 3, customImporters = null) {
  const capped = Math.max(1, Math.min(3, normalizeGrammarLevel(maxLevel) || 3));
  const levels = [];
  for (let lv = 1; lv <= capped; lv += 1) {
    levels.push(lv);
  }
  const packs = await Promise.all(
    levels.map((lv) => loadGrammarExpansionPack(lv, customImporters))
  );
  return packs.flat();
}

/**
 * Lấy danh sách ngữ pháp mở rộng gắn với 1 bài học cụ thể.
 */
export async function getGrammarByLessonId(lessonId, level = null, customImporters = null) {
  const canonicalId = normalizeLessonCanonicalId(lessonId);
  if (!canonicalId) return [];

  let inferredLevel = normalizeGrammarLevel(level);
  if (!inferredLevel) {
    const match = canonicalId.match(/^l-([1-9])\d{2}$/);
    if (match) inferredLevel = Number(match[1]);
  }
  if (!inferredLevel || inferredLevel > 3) return [];

  const pack = await loadGrammarExpansionPack(inferredLevel, customImporters);
  return pack.filter((item) => item?.relatedLessonId === canonicalId);
}

/**
 * Đọc đồng bộ các gói ngữ pháp đã nằm sẵn trong RAM (không kích hoạt tải mạng).
 */
export function getLoadedGrammarExpansion(level = null) {
  if (level !== null && level !== undefined) {
    const numLevel = normalizeGrammarLevel(level);
    return numLevel ? loadedByLevel.get(numLevel) || [] : [];
  }
  const all = [];
  for (const lv of [1, 2, 3]) {
    if (loadedByLevel.has(lv)) {
      all.push(...loadedByLevel.get(lv));
    }
  }
  return all;
}

const GRAMMAR_STOP_CHARS = new Set([
  '的', '了', '在', '是', '有', '不', '没', '我', '你', '他', '她', '们',
  '好', '这', '那', '个', '人', '主', '语', '动', '词', '宾', '形', '容',
  '名', '数', '量', '代', '副', '介', '连', '助', '叹', '句', '式', '补',
  '状', '定', '谓', '或', '与', '和', '及', '等', '中', '文', '一', '二',
]);

/**
 * Khớp nhanh điểm ngữ pháp trong cache RAM khi người dùng tra cứu câu/cụm chữ Hán.
 */
export function matchLoadedGrammarForText(rawText = '') {
  const clean = String(rawText || '').trim();
  if (!clean) return null;

  const loaded = getLoadedGrammarExpansion();
  if (loaded.length === 0) return null;

  let bestItem = null;
  let bestScore = 0;

  for (const item of loaded) {
    const cues = new Set();
    const patternText = `${item.title || ''} ${item.pattern || ''}`;
    const multiCues = patternText.match(/[\u4e00-\u9fff]{2,4}/g) || [];
    for (const cue of multiCues) {
      if (!/[主谓宾定状补动形名数量代副介连助词句]/.test(cue)) {
        cues.add(cue);
      }
    }
    const charCues = Array.from(item.pattern || '').filter(
      (ch) => /[\u4e00-\u9fff]/.test(ch) && !GRAMMAR_STOP_CHARS.has(ch)
    );
    for (const ch of charCues) cues.add(ch);

    let score = 0;
    for (const cue of cues) {
      if (clean.includes(cue)) {
        score += cue.length >= 2 ? 3 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestItem = item;
    }
  }

  return bestScore > 0 ? bestItem : null;
}

export function resetGrammarLoaderForTests() {
  loadedByLevel.clear();
  inFlightByLevel.clear();
}
