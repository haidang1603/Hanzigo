/**
 * =========================================================================
 * HANZIGO — 2-TIER ASYNC HANZI IDS DECOMPOSITION LOADER
 * =========================================================================
 * - Chỉ nạp lười `/data/hanzi-ids-3000.json` đúng 1 lần trong phiên qua single-flight Promise.
 * - Tuyệt đối KHÔNG import tĩnh file JSON vào bundle React (0 KB phình index.js).
 * - Khi offline hoặc HTTP lỗi: trả `null` an toàn, không làm sập UI, cho phép thử lại.
 * - Dựng mô tả sư phạm tiếng Việt hoàn chỉnh từ schema gọn + 214 bộ thủ Khang Hy.
 * =========================================================================
 */

import { findRadical } from '../data/radicalsData.js';

export const HANZI_IDS_DATASET_URL = '/data/hanzi-ids-3000.json';

const COMPACT_STRUCTURE_TYPES = {
  single: {
    code: 'single',
    name: 'Đơn thể (独体字)',
    symbol: '◰',
    desc: 'Chữ đơn nhất, không chia tách thành phần',
  },
  left_right: {
    code: 'left_right',
    name: 'Tả hữu (左右结构)',
    symbol: '⿰',
    desc: 'Ghép hai phần trái - phải',
  },
  left_mid_right: {
    code: 'left_mid_right',
    name: 'Tả trung hữu (左中右结构)',
    symbol: '⿲',
    desc: 'Ghép ba phần song song trái - giữa - phải',
  },
  top_bottom: {
    code: 'top_bottom',
    name: 'Thượng hạ (上下结构)',
    symbol: '⿱',
    desc: 'Ghép hai phần trên - dưới',
  },
  top_mid_bottom: {
    code: 'top_mid_bottom',
    name: 'Thượng trung hạ (上中下结构)',
    symbol: '⿳',
    desc: 'Ghép ba phần tầng trên - giữa - dưới',
  },
  full_enclosure: {
    code: 'full_enclosure',
    name: 'Bao quanh khép kín (全包围结构)',
    symbol: '⿴',
    desc: 'Khung khép kín bao bọc bên trong',
  },
  semi_top_left: {
    code: 'semi_top_left',
    name: 'Bán bao vi trên-trái (左上包围)',
    symbol: '⿸',
    desc: 'Khung ôm từ góc trên bên trái',
  },
  semi_top_right: {
    code: 'semi_top_right',
    name: 'Bán bao vi trên-phải (右上包围)',
    symbol: '⿹',
    desc: 'Khung ôm từ góc trên bên phải',
  },
  semi_bottom_left: {
    code: 'semi_bottom_left',
    name: 'Bán bao vi dưới-trái (左下包围)',
    symbol: '⿺',
    desc: 'Bộ quai sước hoặc tẩu ôm bên dưới',
  },
  semi_u: {
    code: 'semi_u',
    name: 'Bán bao vi ba phía (三包围)',
    symbol: '⿶',
    desc: 'Bao ba mặt, hở một mặt',
  },
  semi_down: {
    code: 'semi_down',
    name: 'Bán bao vi hở dưới (下三包围)',
    symbol: '⿵',
    desc: 'Bao trên và hai bên, hở phía dưới',
  },
  overlapping: {
    code: 'overlapping',
    name: 'Đan xen lồng ghép (镶嵌结构)',
    symbol: '⿻',
    desc: 'Các nét đan xen, lồng vào nhau',
  },
};

const COMPACT_STRUCTURE_SHORT_VI = {
  lr: 'Trái – Phải',
  tb: 'Trên – Dưới',
  lcr: 'Trái – Giữa – Phải',
  tmb: 'Trên – Giữa – Dưới',
  full: 'Bao quanh khép kín',
  surround: 'Bán bao quanh',
  overlay: 'Lồng ghép',
  single: 'Độc thể',
};

const RADICAL_VARIANT_ALIASES = {
  '⺀': '冫',
  '⺈': '刀',
  '⺊': '卜',
  '⺼': '月',
  '㔾': '卩',
  '丬': '爿',
  '兀': '儿',
  '刁': '刀',
  '民': '氏',
  '炏': '火',
  '罓': '网',
  '羋': '羊',
  '肀': '聿',
  '虎': '虍',
  '訁': '言',
  '釒': '金',
  '龶': '生',
  '乀': '丶',
  '牜': '牛',
  '阝': '卩',
};

const RADICAL_MEANING_CLEANUP = {
  25: 'Xem quẻ, dự đoán',
  37: 'Rộng lớn, dáng người dang tay chân',
};

let runtimeCache = null;
let inFlightPromise = null;
const loadListeners = new Set();

function resolveKangxiInfo(glyph) {
  if (!glyph) return null;
  const direct = findRadical(glyph);
  if (direct) return direct;
  const alias = RADICAL_VARIANT_ALIASES[glyph];
  if (alias) return findRadical(alias);
  return null;
}

function getCleanRadicalMeaning(radInfo) {
  if (!radInfo) return '';
  if (RADICAL_MEANING_CLEANUP[radInfo.id]) {
    return RADICAL_MEANING_CLEANUP[radInfo.id];
  }
  return String(radInfo.meaning || '')
    .replace(/\bTo lớn\b/g, 'Rộng lớn')
    .replace(/\bto lớn\b/g, 'rộng lớn')
    .replace(/\bBói toán\b/g, 'Xem quẻ')
    .replace(/\bbói toán\b/g, 'xem quẻ');
}

function resolveStructureType(compactS, decomposition) {
  if (compactS === 'lr') return COMPACT_STRUCTURE_TYPES.left_right;
  if (compactS === 'tb') return COMPACT_STRUCTURE_TYPES.top_bottom;
  if (compactS === 'lcr') return COMPACT_STRUCTURE_TYPES.left_mid_right;
  if (compactS === 'tmb') return COMPACT_STRUCTURE_TYPES.top_mid_bottom;
  if (compactS === 'full') return COMPACT_STRUCTURE_TYPES.full_enclosure;
  if (compactS === 'overlay') return COMPACT_STRUCTURE_TYPES.overlapping;
  if (compactS === 'surround') {
    const op = Array.from(String(decomposition || ''))[0];
    if (op === '⿹') return COMPACT_STRUCTURE_TYPES.semi_top_right;
    if (op === '⿺') return COMPACT_STRUCTURE_TYPES.semi_bottom_left;
    if (op === '⿵') return COMPACT_STRUCTURE_TYPES.semi_down;
    if (op === '⿶' || op === '⿷') return COMPACT_STRUCTURE_TYPES.semi_u;
    return COMPACT_STRUCTURE_TYPES.semi_top_left;
  }
  return COMPACT_STRUCTURE_TYPES.single;
}

function formatRadicalLabel(glyph) {
  const radInfo = resolveKangxiInfo(glyph);
  if (!radInfo) return `bộ ${glyph}`;
  const cleanMeaning = getCleanRadicalMeaning(radInfo);
  const shortMeaning = cleanMeaning.split(',')[0]?.trim();
  return shortMeaning
    ? `bộ ${radInfo.hanviet} (${glyph} — ${shortMeaning.toLowerCase()})`
    : `bộ ${radInfo.hanviet} (${glyph})`;
}

/**
 * Dựng object chiết tự chuẩn tiếng Việt từ entry nén trong `/data/hanzi-ids-3000.json`.
 * Bảo đảm đồng nhất 100% schema với `getHanziDecomposition(char)` và 0 chuỗi tiếng Anh.
 */
export function hydrateCompactIdsEntry(char, entry) {
  if (!char || !entry || typeof entry !== 'object') return null;

  const singleChar = Array.from(String(char))[0] || String(char);
  const structureType = resolveStructureType(entry.s, entry.d);
  const shortStruct = COMPACT_STRUCTURE_SHORT_VI[entry.s] || 'Độc thể';

  const radicalChar = entry.r || singleChar;
  const radInfo = resolveKangxiInfo(radicalChar);
  const radicalMeaning = radInfo
    ? getCleanRadicalMeaning(radInfo)
    : 'Bộ thủ cấu tạo chữ';
  const radLabel = radInfo
    ? `bộ ${radInfo.hanviet} (${radicalChar})`
    : `bộ ${radicalChar}`;

  const rawComponents = Array.isArray(entry.c) && entry.c.length > 0 ? entry.c : [radicalChar];
  const components = rawComponents
    .filter((comp) => comp && comp !== '？' && comp !== '?')
    .map((compChar) => {
      const compRad = resolveKangxiInfo(compChar);
      const isSem = entry.t === 'ph' && entry.sem === compChar;
      const isPho = entry.t === 'ph' && entry.pho === compChar;
      const role = isSem ? 'meaning' : isPho ? 'sound' : undefined;

      let meaning = '';
      if (compRad) {
        meaning = getCleanRadicalMeaning(compRad);
        if (isSem) meaning = `Gợi nghĩa (${meaning.toLowerCase()})`;
        else if (isPho) meaning = `Gợi âm đọc (${meaning.toLowerCase()})`;
      } else if (isSem) {
        meaning = 'Thành phần gợi ý nghĩa';
      } else if (isPho) {
        meaning = 'Thành phần gợi âm đọc';
      } else {
        meaning = 'Thành phần cấu tạo chữ';
      }

      return {
        char: compChar,
        pinyin: compRad?.pinyin || '',
        hanviet: compRad?.hanviet || (compChar === singleChar ? entry.hv || '' : ''),
        name: compRad ? `Bộ ${compRad.hanviet}` : `Thành phần ${compChar}`,
        meaning,
        ...(role ? { role } : {}),
      };
    });

  const compSummary = components.map((c) => `${c.char} (${c.name})`).join(' + ');

  let etymologyTypeLabel = 'Cấu trúc hợp thể';
  let mnemonic = '';

  if (entry.t === 'ph') {
    etymologyTypeLabel = 'Hình thanh';
    const semChar = entry.sem || radicalChar;
    const phoChar = entry.pho || components.find((c) => c.char !== semChar)?.char || '';
    const semLabel = formatRadicalLabel(semChar);
    const phoInfo = resolveKangxiInfo(phoChar);
    const phoLabel = phoChar
      ? phoInfo
        ? `phần ${phoChar} (${phoInfo.hanviet})`
        : `phần ${phoChar}`
      : '';

    mnemonic = phoLabel
      ? `Chữ Hình thanh (cấu trúc ${shortStruct}): ${semLabel} gợi nghĩa, ${phoLabel} gợi âm.`
      : `Chữ Hình thanh (cấu trúc ${shortStruct}): ${semLabel} gợi nghĩa.`;
    if (radicalChar !== semChar) {
      mnemonic += ` Thuộc ${radLabel}.`;
    }
  } else if (entry.t === 'i') {
    etymologyTypeLabel = 'Hội ý';
    mnemonic = `Chữ Hội ý (cấu trúc ${shortStruct}): kết hợp các thành phần ${compSummary}, thuộc ${radLabel}.`;
  } else if (entry.t === 'p') {
    etymologyTypeLabel = 'Tượng hình';
    mnemonic = `Chữ Tượng hình (cấu trúc ${shortStruct}): mô phỏng hình dáng sự vật qua ${compSummary}, thuộc ${radLabel}.`;
  } else {
    mnemonic = `Chữ có cấu trúc ${shortStruct} (${entry.d || singleChar}), gồm ${compSummary}, thuộc ${radLabel}.`;
  }

  if (entry.hv) {
    mnemonic += ` Âm Hán-Việt: ${entry.hv}.`;
  }

  return {
    char: singleChar,
    structure: structureType.code,
    symbol: structureType.symbol,
    structureName: structureType.name,
    structureDesc: structureType.desc,
    structureType,
    ids: entry.d || singleChar,
    radical: radicalChar,
    radicalMeaning,
    etymologyType: etymologyTypeLabel,
    semantic: entry.sem || '',
    phonetic: entry.pho || '',
    hanviet: entry.hv || '',
    hskLevel: entry.lv || null,
    components,
    mnemonic,
    source: 'ids_3000',
  };
}

/**
 * Nạp lười bộ chiết tự 3.000 chữ (single-flight Promise cache, an toàn khi offline).
 */
export function preloadHanziIdsDataset(customFetch = null) {
  if (runtimeCache) {
    return Promise.resolve(runtimeCache);
  }
  if (inFlightPromise) {
    return inFlightPromise;
  }

  const fetchImpl = customFetch || (typeof globalThis !== 'undefined' ? globalThis.fetch : null);
  if (typeof fetchImpl !== 'function') {
    return Promise.resolve(null);
  }

  inFlightPromise = Promise.resolve()
    .then(() => fetchImpl(HANZI_IDS_DATASET_URL))
    .then(async (res) => {
      if (!res || !res.ok) return null;
      const payload = await res.json();
      if (!payload || typeof payload.entries !== 'object' || !payload.entries) {
        return null;
      }
      runtimeCache = new Map(Object.entries(payload.entries));
      loadListeners.forEach((listener) => {
        try {
          listener(runtimeCache);
        } catch {
          // Không để lỗi callback UI làm hỏng cache
        }
      });
      return runtimeCache;
    })
    .catch(() => null)
    .finally(() => {
      inFlightPromise = null;
    });

  return inFlightPromise;
}

export function getCachedCompactIdsEntry(char) {
  if (!runtimeCache || !char) return null;
  const singleChar = Array.from(String(char))[0];
  return runtimeCache.get(singleChar) || null;
}

export function isHanziIdsDatasetLoaded() {
  return Boolean(runtimeCache);
}

export function subscribeHanziIdsLoaded(listener) {
  if (typeof listener !== 'function') return () => {};
  loadListeners.add(listener);
  return () => {
    loadListeners.delete(listener);
  };
}

export function setHanziIdsCacheForTests(entriesObj) {
  if (!entriesObj) {
    runtimeCache = null;
    return;
  }
  runtimeCache = entriesObj instanceof Map ? entriesObj : new Map(Object.entries(entriesObj));
}

export function resetHanziIdsLoaderForTests() {
  runtimeCache = null;
  inFlightPromise = null;
  loadListeners.clear();
}
