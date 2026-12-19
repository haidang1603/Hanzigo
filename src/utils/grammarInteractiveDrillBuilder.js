/**
 * =========================================================================
 * HANZIGO — INTERACTIVE GRAMMAR DRILL BUILDER (653 ĐIỂM HSK 1–9)
 * =========================================================================
 * Chuyển đổi trực tiếp các điểm ngữ pháp (180 lõi + 473 mở rộng) thành
 * bài tập ghép câu tương tác cho tab "Ngữ pháp HSK" trên PracticePage.
 * - Hoàn toàn thuần, không phụ thuộc DOM hay thư viện ngoài.
 * - Dùng Intl.Segmenter('zh-CN') để tách từ tiếng Trung tự nhiên.
 * - Xáo trộn tất định theo item.id để thứ tự ổn định qua các lần render.
 * =========================================================================
 */

const TRAILING_PUNCT_RE = /^[，。！？、；：）》」』”’.,!?;:)\]]+$/;
const LEADING_PUNCT_RE = /^[（《「『“‘([]+$/;

function hashSeed(str = '') {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createPrng(seedNum) {
  let s = seedNum >>> 0 || 123456789;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Tách câu tiếng Trung thành 2..maxTiles mảnh từ ghép gọn gàng.
 */
export function segmentChineseSentenceToTiles(rawSentence = '', maxTiles = 8) {
  const clean = String(rawSentence || '')
    .replace(/^[✅❌]\s*/, '')
    .trim();
  if (!clean) return [];

  let rawTokens = [];
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const seg = new Intl.Segmenter('zh-CN', { granularity: 'word' });
    for (const part of seg.segment(clean)) {
      const val = String(part.segment || '').trim();
      if (val) rawTokens.push(val);
    }
  } else {
    rawTokens = clean.match(/[\u4e00-\u9fff]{1,2}|[^\s]/g) || [];
  }

  // Gắn dấu câu mở vào từ sau, dấu câu đóng vào từ trước
  const tiles = [];
  let pendingPrefix = '';
  for (const tok of rawTokens) {
    if (LEADING_PUNCT_RE.test(tok)) {
      pendingPrefix += tok;
      continue;
    }
    if (TRAILING_PUNCT_RE.test(tok)) {
      if (tiles.length > 0) {
        tiles[tiles.length - 1] += tok;
      } else {
        pendingPrefix += tok;
      }
      continue;
    }
    tiles.push(pendingPrefix + tok);
    pendingPrefix = '';
  }
  if (pendingPrefix && tiles.length > 0) {
    tiles[tiles.length - 1] += pendingPrefix;
  }

  // Loại bỏ dấu chấm cuối ở tất cả mảnh nếu có câu ngắn? Giữ nguyên để người học nhận biết cuối câu tự nhiên.
  // Gộp dần các cặp liền kề ngắn nhất nếu vượt trần maxTiles (giúp cả câu dài HSK 7–9 vẫn dễ chơi trên di động)
  while (tiles.length > maxTiles) {
    let bestIdx = 0;
    let bestLen = Infinity;
    for (let i = 0; i < tiles.length - 1; i += 1) {
      const combinedLen = tiles[i].length + tiles[i + 1].length;
      if (combinedLen < bestLen) {
        bestLen = combinedLen;
        bestIdx = i;
      }
    }
    tiles.splice(bestIdx, 2, tiles[bestIdx] + tiles[bestIdx + 1]);
  }

  // Đảm bảo tối thiểu 2 mảnh nếu câu có >= 2 chữ Hán
  if (tiles.length === 1 && tiles[0].length >= 2) {
    const mid = Math.ceil(tiles[0].length / 2);
    return [tiles[0].slice(0, mid), tiles[0].slice(mid)];
  }

  return tiles;
}

/**
 * Xáo trộn tất định mảng mảnh từ theo seed, đảm bảo khác thứ tự đáp án gốc.
 */
export function deterministicShuffleTokens(correctTokens = [], seed = '') {
  const arr = [...correctTokens];
  if (arr.length <= 1) return arr;

  const rand = createPrng(hashSeed(seed));
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  // Nếu vô tình trùng thứ tự đúng, xoay nhẹ sang trái 1 vị trí
  if (arr.join('') === correctTokens.join('')) {
    const allIdentical = arr.every((t) => t === arr[0]);
    if (!allIdentical) {
      arr.push(arr.shift());
    }
  }
  return arr;
}

/**
 * Chuyển danh sách điểm ngữ pháp (lõi + mở rộng) thành mảng bài tập ghép câu tương tác.
 */
export function buildInteractiveDrillsFromGrammarPoints(grammarPoints = []) {
  const drills = [];
  for (const item of Array.isArray(grammarPoints) ? grammarPoints : []) {
    if (!item) continue;
    const examples = Array.isArray(item.examples) ? item.examples : [];
    const primaryEx =
      examples.find((ex) => ex && ex.hanzi && !/[A-Za-z]/.test(String(ex.hanzi))) ||
      examples.find((ex) => ex && ex.hanzi && String(ex.hanzi).trim()) ||
      null;
    if (!primaryEx) continue;

    const cleanSentence = String(primaryEx.hanzi)
      .replace(/^[✅❌]\s*/, '')
      .replace(/\s*\([^)]*[A-Za-z][^)]*\)\s*/g, '')
      .trim();
    const correctTokens = segmentChineseSentenceToTiles(cleanSentence, 8);
    if (correctTokens.length < 2) continue;

    const id = String(item.id || item.code || cleanSentence);
    const tokens = deterministicShuffleTokens(correctTokens, id);

    drills.push({
      id: `gd-${id}`,
      code: item.code || '',
      isCore: Boolean(item.isCore),
      level: item.level || 1,
      category: item.category || '',
      title: item.title || item.pattern || 'Cấu trúc ngữ pháp',
      pattern: item.pattern || '',
      meaning: primaryEx.vi || primaryEx.meaning || '',
      pinyin: primaryEx.pinyin || '',
      correctTokens,
      tokens,
      explanation: item.explanationVi || item.explanation || '',
      pitfall: item.vietnamesePitfallVi || '',
      fullSentence: correctTokens.join(''),
      relatedLessonId: item.relatedLessonId || '',
    });
  }
  return drills;
}
