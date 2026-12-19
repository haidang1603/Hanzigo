/**
 * =========================================================================
 * HANZIGO — LAZY GRAMMAR EXPANSION LOADER (HSK 1–3 CHUẨN GF 0025-2021)
 * =========================================================================
 * - Chỉ giữ metadata nhẹ (< 1 KB) trong bundle khởi động.
 * - Nạp các gói ngữ pháp mở rộng HSK 1 (+50), HSK 2 (+58), HSK 3 (+76),
 *   HSK 4 (+75), HSK 5 (+50), HSK 6 (+30), HSK 7–9 (+74, tách Part A/B)
 *   hoàn toàn qua dynamic import() với single-flight Promise cache trong phiên.
 * - Khớp đúng 593 / 593 điểm chuẩn HSK 3.0 2025 (180 lõi + 413 mở rộng).
 * =========================================================================
 */

export const GRAMMAR_GF30_TARGETS = {
  1: 70,
  2: 78,
  3: 96,
  4: 95,
  5: 70,
  6: 50,
  7: 134,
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
  1: 50,
  2: 58,
  3: 76,
  4: 75,
  5: 50,
  6: 30,
  7: 74,
};

const LEVEL_IMPORTERS = {
  1: () => import('./hsk1GrammarExpansion.js').then((m) => m.HSK1_GRAMMAR_EXPANSION || []),
  2: () => import('./hsk2GrammarExpansion.js').then((m) => m.HSK2_GRAMMAR_EXPANSION || []),
  3: () => import('./hsk3GrammarExpansion.js').then((m) => m.HSK3_GRAMMAR_EXPANSION || []),
  4: () => import('./hsk4GrammarExpansion.js').then((m) => m.HSK4_GRAMMAR_EXPANSION || []),
  5: () => import('./hsk5GrammarExpansion.js').then((m) => m.HSK5_GRAMMAR_EXPANSION || []),
  6: () => import('./hsk6GrammarExpansion.js').then((m) => m.HSK6_GRAMMAR_EXPANSION || []),
  7: () =>
    Promise.all([
      import('./hsk79GrammarExpansionPartA.js').then(
        (m) => m.HSK79_GRAMMAR_EXPANSION_PART_A || []
      ),
      import('./hsk79GrammarExpansionPartB.js').then(
        (m) => m.HSK79_GRAMMAR_EXPANSION_PART_B || []
      ),
    ]).then(([partA, partB]) => [...partA, ...partB]),
};

const loadedByLevel = new Map();
const inFlightByLevel = new Map();
const loadedCoreByLevel = new Map();
const inFlightCoreByLevel = new Map();

const CORE_LEVEL_IMPORTERS = {
  1: () => import('../curriculum/hsk1Lessons.js').then((m) => m.HSK_1_LESSONS || []),
  2: () => import('../curriculum/hsk2Lessons.js').then((m) => m.HSK_2_LESSONS || []),
  3: () => import('../curriculum/hsk3Lessons.js').then((m) => m.HSK_3_LESSONS || []),
  4: () => import('../curriculum/hsk4Lessons.js').then((m) => m.HSK_4_LESSONS || []),
  5: () => import('../curriculum/hsk5Lessons.js').then((m) => m.HSK_5_LESSONS || []),
  6: () => import('../curriculum/hsk6Lessons.js').then((m) => m.HSK_6_LESSONS || []),
  7: () =>
    import('../../features/curriculum/hsk7to9LexiconAndGrammarBank.js').then(
      (m) => m.HSK_7_TO_9_GRAMMAR_AST_MAP || {}
    ),
};

function normalizeCoreGrammarFromLesson(lesson, lv) {
  const g = lesson?.step4_grammar || {};
  const examples = (Array.isArray(g.examples) ? g.examples : []).map((ex) => ({
    hanzi: String(ex.hanzi || ex.zh || '').trim(),
    pinyin: String(ex.pinyin || '').trim(),
    vi: String(ex.vi || ex.meaning || '').trim(),
  })).filter((ex) => ex.hanzi);

  const pitfall = g.commonMistake
    ? [
        g.commonMistake.wrong ? `Tránh: ${g.commonMistake.wrong}` : '',
        g.commonMistake.correct ? `Đúng: ${g.commonMistake.correct}` : '',
        g.commonMistake.explanation || '',
      ]
        .filter(Boolean)
        .join(' · ')
    : '';

  return {
    id: `core-${lesson.id}`,
    code: `CORE-${lv}-${String(lesson.id || '').replace(/^l-\d/, '').padStart(2, '0')}`,
    level: lv,
    examSystem: 'both',
    isCore: true,
    category: 'Bài học lõi',
    title: String(g.title || lesson.title || '').trim(),
    pattern: String(g.formula || g.pattern || '').trim(),
    explanationVi: String(g.explanationVi || g.explanation || '').trim(),
    vietnamesePitfallVi: pitfall,
    examples,
    relatedLessonId: String(lesson.id || '').trim(),
  };
}

function normalizeCoreGrammarFromHsk79Map(astMap) {
  const entries = Object.entries(astMap || {});
  return entries.map(([key, v], idx) => {
    const lessonNum = 121 + idx;
    const examples = v?.right_zh
      ? [
          {
            hanzi: String(v.right_zh).replace(/^[✅❌]\s*/, '').trim(),
            pinyin: String(v.pinyin || '').trim(),
            vi: String(v.meaning_vi || '').trim(),
          },
        ]
      : [];
    return {
      id: `core-hsk79-${key}`,
      code: key,
      level: 7,
      examSystem: 'hsk_3_0',
      isCore: true,
      category: String(v?.category || 'Cú pháp HSK 7–9').trim(),
      title: String(v?.patternDisplay || key).trim(),
      pattern: String(v?.patternDisplay || '').trim(),
      explanationVi: String(v?.explanationVi || '').trim(),
      vietnamesePitfallVi: String(v?.reason_vi || '').trim(),
      examples,
      relatedLessonId: `hsk79-${lessonNum}`,
    };
  });
}

/**
 * Nạp lazy ngữ pháp lõi (180 bài học HSK 1–9) theo cấp độ với single-flight cache.
 */
export function loadCoreGrammarByLevel(level) {
  const rawLevel = normalizeGrammarLevel(level);
  const numLevel = rawLevel && rawLevel >= 7 ? 7 : rawLevel;
  if (!numLevel) return Promise.resolve([]);

  if (loadedCoreByLevel.has(numLevel)) {
    return Promise.resolve(loadedCoreByLevel.get(numLevel));
  }
  if (inFlightCoreByLevel.has(numLevel)) {
    return inFlightCoreByLevel.get(numLevel);
  }

  const loader = CORE_LEVEL_IMPORTERS[numLevel];
  if (typeof loader !== 'function') {
    return Promise.resolve([]);
  }

  const promise = Promise.resolve()
    .then(() => loader())
    .then((raw) => {
      const normalized =
        numLevel >= 7
          ? normalizeCoreGrammarFromHsk79Map(raw)
          : (Array.isArray(raw) ? raw : []).map((lesson) =>
              normalizeCoreGrammarFromLesson(lesson, numLevel)
            );
      loadedCoreByLevel.set(numLevel, normalized);
      return normalized;
    })
    .catch(() => [])
    .finally(() => {
      inFlightCoreByLevel.delete(numLevel);
    });

  inFlightCoreByLevel.set(numLevel, promise);
  return promise;
}

/**
 * Nạp trọn bộ ngữ pháp (lõi + mở rộng) cho 1 cấp độ hoặc toàn bộ 653 điểm HSK 1–9.
 */
export async function loadAllGrammarCombined(level = 'all') {
  if (level === 'all' || level === null || level === undefined) {
    const levels = [1, 2, 3, 4, 5, 6, 7];
    const results = await Promise.all(
      levels.map(async (lv) => {
        const [core, exp] = await Promise.all([
          loadCoreGrammarByLevel(lv),
          loadGrammarExpansionPack(lv),
        ]);
        return [...core, ...exp];
      })
    );
    return results.flat();
  }

  const rawLevel = normalizeGrammarLevel(level);
  const numLevel = rawLevel && rawLevel >= 7 ? 7 : rawLevel;
  if (!numLevel) return [];
  const [core, exp] = await Promise.all([
    loadCoreGrammarByLevel(numLevel),
    loadGrammarExpansionPack(numLevel),
  ]);
  return [...core, ...exp];
}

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
  const trimmed = String(lessonId).trim();
  if (/^hsk79-\d{3}$/i.test(trimmed)) {
    return trimmed.toLowerCase();
  }
  if (/^l-\d{3}$/i.test(trimmed)) {
    return trimmed.toLowerCase();
  }
  const num = Number(trimmed.replace(/\D/g, ''));
  if (!Number.isFinite(num) || num <= 0) return trimmed;
  if (num >= 121 && num <= 180) return `hsk79-${num}`;
  if (num >= 101 && num <= 960) return `l-${num}`;
  const band = Math.ceil(num / 20);
  const idxInBand = ((num - 1) % 20) + 1;
  if (band >= 1 && band <= 6) {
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
      pct: target > 0 ? Math.min(100, Number(((current / target) * 100).toFixed(1))) : 100,
    };

    cumulativeByLevel[lv] = {
      level: lv,
      current: cumCurrent,
      target: cumTarget,
      pct: cumTarget > 0 ? Math.min(100, Number(((cumCurrent / cumTarget) * 100).toFixed(1))) : 100,
    };
  }

  return {
    byLevel,
    cumulativeByLevel,
    totalCore,
    totalExpansion,
    totalCurrent: cumCurrent,
    totalTarget: cumTarget,
    overallPct: cumTarget > 0 ? Math.min(100, Number(((cumCurrent / cumTarget) * 100).toFixed(1))) : 100,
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
 * Nạp song song các gói ngữ pháp từ HSK 1 đến maxLevel (tối đa cấp 7 đại diện cho nhóm HSK 7–9).
 */
export async function loadAllGrammarUpTo(maxLevel = 7, customImporters = null) {
  const rawMax = normalizeGrammarLevel(maxLevel) || 7;
  const capped = Math.max(1, Math.min(7, rawMax));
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
    if (/^hsk79-\d{3}$/i.test(canonicalId)) {
      inferredLevel = 7;
    } else {
      const match = canonicalId.match(/^l-([1-9])\d{2}$/);
      if (match) inferredLevel = Number(match[1]);
    }
  }
  if (!inferredLevel) return [];
  const normalizedTargetLevel = inferredLevel >= 7 ? 7 : inferredLevel;

  const pack = await loadGrammarExpansionPack(normalizedTargetLevel, customImporters);
  return pack.filter((item) => item?.relatedLessonId === canonicalId);
}

/**
 * Đọc đồng bộ các gói ngữ pháp đã nằm sẵn trong RAM (không kích hoạt tải mạng).
 */
export function getLoadedGrammarExpansion(level = null) {
  if (level !== null && level !== undefined) {
    const numLevel = normalizeGrammarLevel(level);
    const key = numLevel && numLevel >= 7 ? 7 : numLevel;
    return key ? loadedByLevel.get(key) || [] : [];
  }
  const all = [];
  for (const lv of [1, 2, 3, 4, 5, 6, 7]) {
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
  loadedCoreByLevel.clear();
  inFlightCoreByLevel.clear();
}
