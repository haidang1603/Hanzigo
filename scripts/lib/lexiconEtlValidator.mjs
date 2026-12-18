/**
 * =========================================================================
 * HANZIGO — MASTER LEXICON ETL NORMALIZER & QUALITY VALIDATOR (PURE ESM)
 * =========================================================================
 * Không phụ thuộc mạng, dùng chung cho scripts/syncMasterLexicon.mjs và tests.
 * Khớp 100% schema bảng public.hsk_master_lexicon trong:
 * supabase/migrations/20261217_hsk_master_lexicon_rpc.sql
 */

import crypto from 'node:crypto';

export const ALLOWED_SOURCE_TIERS = Object.freeze([
  'core_verified',
  'expansion_verified',
  'expansion_draft'
]);

const PLACEHOLDER_REGEX =
  /(?<![\p{L}\p{M}])(?:đang cập nhật|chưa cập nhật|tbd|todo|n\/a|placeholder|updating)(?![\p{L}\p{M}])/iu;

const CC_CEDICT_MARKER_REGEX =
  /(?<![\p{L}\p{M}])(?:measure word|classifier|abbr\.?|lit\.?|variant of|old variant|surname|sb\.?|sth\.?)(?![\p{L}\p{M}])|\bCL:/iu;

const ENGLISH_FUNCTION_WORD_REGEX =
  /(?<![\p{L}\p{M}])(?:the|of|and|with|from)(?![\p{L}\p{M}])|(?<![\p{L}\p{M}])to\s+[a-z]{2,}(?![\p{L}\p{M}])/iu;

const NUMERIC_PINYIN_REGEX = /(?<![a-z])[a-züǖǘǚǜ]+[1-5](?![a-z])/iu;
const CJK_CHAR_REGEX = /[\u4e00-\u9fff]/;
const VIETNAMESE_DIACRITIC_REGEX =
  /[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i;

/**
 * Chuẩn hóa Pinyin về dạng chữ thường không dấu, không khoảng trắng/ký tự đặc biệt.
 * Đồng bộ 100% với hàm chuẩn hóa trong SQL RPC get_hsk_lexicon_page.
 * Ví dụ: "bīnguǎn" -> "binguan", "yú'é" -> "yue", "nǚ'ér" -> "nuer", "lǚxíng" -> "luxing".
 * @param {string} pinyin
 * @returns {string}
 */
export function normalizePinyinPlain(pinyin) {
  if (pinyin == null) return '';
  return String(pinyin)
    .trim()
    .toLowerCase()
    .replace(/[üǖǘǚǜ]/g, 'u')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

/**
 * Sinh ID ổn định cho từ mở rộng dựa trên (hanzi, pinyin).
 * @param {string} hanzi
 * @param {string} pinyin
 * @returns {string}
 */
export function generateStableLexiconId(hanzi, pinyin) {
  const digest = crypto
    .createHash('sha256')
    .update(`${String(hanzi).trim()}|${String(pinyin).trim()}`)
    .digest('hex')
    .slice(0, 10);
  return `lex-${digest}`;
}

/**
 * Sinh sort_rank nguyên dương cố định, chống nhảy trang khi Keyset Pagination nạp thêm lô mới.
 * @param {{ hsk2Level: number | null, hsk3Level: number | null, isCore: boolean, indexInGroup: number }} params
 * @returns {number}
 */
export function computeDeterministicSortRank({
  hsk2Level = null,
  hsk3Level = null,
  isCore = false,
  indexInGroup = 0
}) {
  const safeIndex = Math.max(0, Math.trunc(Number(indexInGroup) || 0));
  const tierOffset = isCore ? 0 : 50000;

  if (Number.isInteger(hsk2Level) && hsk2Level >= 1 && hsk2Level <= 6) {
    return hsk2Level * 100000 + tierOffset + safeIndex;
  }

  if (Number.isInteger(hsk3Level) && hsk3Level >= 1 && hsk3Level <= 9) {
    return 700000 + hsk3Level * 100000 + tierOffset + safeIndex;
  }

  throw new Error(
    `Cannot compute deterministic sort_rank without valid hsk2Level (1..6) or hsk3Level (1..9). Received: hsk2=${hsk2Level}, hsk3=${hsk3Level}`
  );
}

function parseNullableIntLevel(value) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value === 'number') {
    return Number.isInteger(value) ? value : NaN;
  }
  const str = String(value).trim();
  if (!str) return null;
  const match = str.match(/^(?:HSK\s*)?(\d+)$/i);
  if (!match) return NaN;
  return Number.parseInt(match[1], 10);
}

function hasEnglishOrPlaceholderLeak(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return { placeholder: false, english: false };

  if (PLACEHOLDER_REGEX.test(trimmed)) {
    return { placeholder: true, english: false };
  }

  if (CC_CEDICT_MARKER_REGEX.test(trimmed)) {
    return { placeholder: false, english: true };
  }

  // Cho phép thuật ngữ chuyên ngành trong ngoặc đơn kiểu "(Letter of Credit - L/C)"
  // nếu phần tiếng Việt ngoài ngoặc đã rõ ràng (>= 8 ký tự & có dấu tiếng Việt).
  const withoutParens = trimmed.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const hasVietnameseCore =
    withoutParens.length >= 8 && VIETNAMESE_DIACRITIC_REGEX.test(withoutParens);

  const targetToInspect = hasVietnameseCore ? withoutParens : trimmed;
  if (ENGLISH_FUNCTION_WORD_REGEX.test(targetToInspect)) {
    return { placeholder: false, english: true };
  }

  return { placeholder: false, english: false };
}

function resolveOptionalString(value) {
  if (value === null || value === undefined) return null;
  const trimmed = String(value).trim();
  return trimmed ? trimmed : null;
}

/**
 * Kiểm định 1 bản ghi từ vựng theo 8 quy tắc chất lượng nghiêm ngặt.
 * @param {Record<string, any>} record
 * @param {{
 *   defaultSourceTier?: 'core_verified' | 'expansion_verified' | 'expansion_draft',
 *   defaultPublished?: boolean,
 *   allowTraditionalFallback?: boolean,
 *   indexInGroup?: number
 * }} [options]
 * @returns {{ ok: boolean, errors: string[], normalizedRecord: Record<string, any> | null }}
 */
export function validateLexiconRecord(record, options = {}) {
  const errors = [];
  if (!record || typeof record !== 'object') {
    return { ok: false, errors: ['Bản ghi không phải object hợp lệ'], normalizedRecord: null };
  }

  const hanzi = String(record.hanzi || '').trim();
  const rawTraditional = resolveOptionalString(record.traditional);
  const traditional =
    rawTraditional || (options.allowTraditionalFallback ? hanzi : '');
  const pinyin = String(record.pinyin || '').trim();
  const pinyinPlain = normalizePinyinPlain(pinyin);
  const sinoVietnamese = resolveOptionalString(
    record.sino_vietnamese ?? record.sinoVietnamese ?? record.hanviet
  );
  const meaningVi = String(
    record.meaning_vi ?? record.meaningVi ?? record.meaning ?? ''
  ).trim();
  const posTag = resolveOptionalString(record.pos_tag ?? record.pos);

  // Cấp độ HSK 2.0 & 3.0
  let hsk2Level = parseNullableIntLevel(record.hsk2_level ?? record.hsk2Level);
  let hsk3Level = parseNullableIntLevel(record.hsk3_level ?? record.hsk3Level);

  if (
    hsk2Level === null &&
    hsk3Level === null &&
    record.level !== undefined &&
    record.level !== null &&
    record.level !== ''
  ) {
    const legacyLvl = parseNullableIntLevel(record.level);
    if (Number.isInteger(legacyLvl)) {
      if (legacyLvl >= 1 && legacyLvl <= 6) {
        hsk2Level = legacyLvl;
      } else if (legacyLvl >= 7 && legacyLvl <= 9) {
        hsk3Level = legacyLvl;
      } else {
        hsk2Level = legacyLvl;
      }
    } else {
      hsk2Level = NaN;
    }
  }

  const exampleHanzi = resolveOptionalString(
    record.example_hanzi ?? record.exampleHanzi ?? record.example?.hanzi
  );
  const examplePinyin = resolveOptionalString(
    record.example_pinyin ?? record.examplePinyin ?? record.example?.pinyin
  );
  const exampleVi = resolveOptionalString(
    record.example_vi ?? record.exampleVi ?? record.example?.meaning ?? record.example?.vi
  );

  const sourceTier = String(
    record.source_tier ?? options.defaultSourceTier ?? 'expansion_draft'
  ).trim();
  const isPublished =
    typeof record.is_published === 'boolean'
      ? record.is_published
      : Boolean(options.defaultPublished);

  // Quy tắc 1: hanzi
  if (!hanzi) {
    errors.push('Thiếu trường hanzi');
  } else if (!CJK_CHAR_REGEX.test(hanzi)) {
    errors.push(`hanzi "${hanzi}" không chứa chữ Hán hợp lệ`);
  }

  // Quy tắc 2: traditional
  if (!traditional) {
    errors.push('Thiếu trường traditional');
  } else if (hanzi && Array.from(traditional).length !== Array.from(hanzi).length) {
    errors.push(
      `traditional "${traditional}" không khớp độ dài ký tự với hanzi "${hanzi}"`
    );
  }

  // Quy tắc 3: pinyin
  if (!pinyin) {
    errors.push('Thiếu trường pinyin');
  } else {
    if (NUMERIC_PINYIN_REGEX.test(pinyin)) {
      errors.push(`pinyin "${pinyin}" chứa Pinyin số thô (cần dấu thanh chuẩn Unicode)`);
    }
    if (!/[a-z]/i.test(pinyinPlain)) {
      errors.push(`pinyin "${pinyin}" không chứa âm tiết Latin hợp lệ`);
    }
  }

  // Quy tắc 4: meaning_vi
  if (!meaningVi) {
    errors.push('Thiếu nghĩa tiếng Việt (meaning_vi)');
  } else {
    if (meaningVi.length < 2) {
      errors.push(`meaning_vi "${meaningVi}" quá ngắn (< 2 ký tự)`);
    }
    const leak = hasEnglishOrPlaceholderLeak(meaningVi);
    if (leak.placeholder) {
      errors.push(`meaning_vi "${meaningVi}" chứa chuỗi giữ chỗ chưa biên soạn`);
    }
    if (leak.english) {
      errors.push(`meaning_vi "${meaningVi}" bị lọt tiếng Anh CC-CEDICT`);
    }
  }

  // Quy tắc 5: example_* (tùy chọn nhưng nếu có phải đạt chuẩn)
  if (exampleHanzi && hanzi && !exampleHanzi.includes(hanzi)) {
    errors.push(`example_hanzi "${exampleHanzi}" không chứa từ mục tiêu "${hanzi}"`);
  }
  if (examplePinyin && NUMERIC_PINYIN_REGEX.test(examplePinyin)) {
    errors.push(`example_pinyin "${examplePinyin}" chứa Pinyin số thô`);
  }
  if (exampleVi) {
    const exLeak = hasEnglishOrPlaceholderLeak(exampleVi);
    if (exLeak.placeholder) {
      errors.push(`example_vi "${exampleVi}" chứa chuỗi giữ chỗ`);
    }
    if (exLeak.english) {
      errors.push(`example_vi "${exampleVi}" bị lọt tiếng Anh`);
    }
  }

  // Quy tắc 6: Cấp độ HSK
  if (hsk2Level !== null && (!Number.isInteger(hsk2Level) || hsk2Level < 1 || hsk2Level > 6)) {
    errors.push(`hsk2_level không hợp lệ (${String(record.hsk2_level ?? record.level)})`);
  }
  if (hsk3Level !== null && (!Number.isInteger(hsk3Level) || hsk3Level < 1 || hsk3Level > 9)) {
    errors.push(`hsk3_level không hợp lệ (${String(record.hsk3_level ?? record.level)})`);
  }
  if (hsk2Level === null && hsk3Level === null) {
    errors.push('Phải có ít nhất một cấp độ hợp lệ: hsk2_level (1..6) hoặc hsk3_level (1..9)');
  }

  // Quy tắc 7: id
  const rawId = resolveOptionalString(record.id);
  const id = rawId || (hanzi && pinyin ? generateStableLexiconId(hanzi, pinyin) : '');
  if (!id) {
    errors.push('Không thể xác định id hợp lệ cho bản ghi');
  }

  // Quy tắc 8: source_tier
  if (!ALLOWED_SOURCE_TIERS.includes(sourceTier)) {
    errors.push(
      `source_tier "${sourceTier}" không thuộc danh sách cho phép (${ALLOWED_SOURCE_TIERS.join(', ')})`
    );
  }

  if (errors.length > 0) {
    return { ok: false, errors, normalizedRecord: null };
  }

  let sortRank = null;
  if (Number.isInteger(record.sort_rank) && record.sort_rank > 0) {
    sortRank = record.sort_rank;
  } else {
    sortRank = computeDeterministicSortRank({
      hsk2Level,
      hsk3Level,
      isCore: sourceTier === 'core_verified',
      indexInGroup: options.indexInGroup ?? 0
    });
  }

  return {
    ok: true,
    errors: [],
    normalizedRecord: {
      id,
      hanzi,
      traditional,
      pinyin,
      pinyin_plain: pinyinPlain,
      sino_vietnamese: sinoVietnamese,
      meaning_vi: meaningVi,
      pos_tag: posTag,
      hsk2_level: hsk2Level,
      hsk3_level: hsk3Level,
      sort_rank: sortRank,
      example_hanzi: exampleHanzi,
      example_pinyin: examplePinyin,
      example_vi: exampleVi,
      source_tier: sourceTier,
      is_published: isPublished
    }
  };
}

/**
 * Kiểm định toàn bộ một lô bản ghi, khử trùng lặp theo (hanzi, pinyin)
 * và gán sort_rank cố định theo từng nhóm cấp độ.
 * @param {Array<Record<string, any>>} records
 * @param {Parameters<typeof validateLexiconRecord>[1]} [options]
 */
export function validateLexiconBatch(records, options = {}) {
  const inputList = Array.isArray(records) ? records : [];
  const validRecords = [];
  const rejectedRecords = [];
  const seenKeys = new Set();
  const groupCounters = new Map();
  const byHsk2Level = {};
  const byHsk3Level = {};
  let duplicateCount = 0;

  for (let i = 0; i < inputList.length; i += 1) {
    const raw = inputList[i];
    const previewHanzi = String(raw?.hanzi || '').trim();
    const previewPinyin = String(raw?.pinyin || '').trim();
    const dedupKey = `${previewHanzi}|${previewPinyin}`;

    if (previewHanzi && previewPinyin && seenKeys.has(dedupKey)) {
      duplicateCount += 1;
      continue;
    }

    // Kiểm tra trước không dựa vào index để biết nhóm cấp độ nhằm đếm indexInGroup riêng từng nhóm
    const preliminary = validateLexiconRecord(raw, { ...options, indexInGroup: 0 });
    if (!preliminary.ok || !preliminary.normalizedRecord) {
      rejectedRecords.push({
        lineOrIndex: raw?.__line ?? i + 1,
        hanzi: previewHanzi,
        pinyin: previewPinyin,
        errors: preliminary.errors
      });
      continue;
    }

    const rec = preliminary.normalizedRecord;
    const isCore = rec.source_tier === 'core_verified';
    const groupKey = rec.hsk2_level
      ? `hsk2:${rec.hsk2_level}:${isCore ? 'core' : 'exp'}`
      : `hsk3:${rec.hsk3_level}:${isCore ? 'core' : 'exp'}`;
    const indexInGroup = groupCounters.get(groupKey) || 0;
    groupCounters.set(groupKey, indexInGroup + 1);

    if (!Number.isInteger(raw?.sort_rank) || raw.sort_rank <= 0) {
      rec.sort_rank = computeDeterministicSortRank({
        hsk2Level: rec.hsk2_level,
        hsk3Level: rec.hsk3_level,
        isCore,
        indexInGroup
      });
    }

    seenKeys.add(`${rec.hanzi}|${rec.pinyin}`);
    validRecords.push(rec);

    if (rec.hsk2_level !== null) {
      const k = String(rec.hsk2_level);
      byHsk2Level[k] = (byHsk2Level[k] || 0) + 1;
    }
    if (rec.hsk3_level !== null) {
      const k = String(rec.hsk3_level);
      byHsk3Level[k] = (byHsk3Level[k] || 0) + 1;
    }
  }

  return {
    validRecords,
    rejectedRecords,
    duplicateCount,
    summary: {
      totalInput: inputList.length,
      validCount: validRecords.length,
      rejectedCount: rejectedRecords.length,
      duplicateCount,
      byHsk2Level,
      byHsk3Level
    }
  };
}

/**
 * Bảo vệ bất biến cho từ vựng lõi (core_verified):
 * - Không bao giờ ghi đè id, meaning_vi, sino_vietnamese, example_* của bản ghi lõi.
 * - Chỉ phát coreLevelPatches để bổ sung hsk3_level nếu bản ghi lõi đang là NULL.
 * @param {Array<Record<string, any>>} expansionRecords
 * @param {Map<string, Record<string, any>>} existingCoreMap Key `${hanzi}|${pinyin}`
 */
export function mergeExpansionWithCore(expansionRecords, existingCoreMap) {
  const recordsToUpsert = [];
  const coreLevelPatches = [];
  let skippedCoreCount = 0;
  const coreMap = existingCoreMap instanceof Map ? existingCoreMap : new Map();

  for (const exp of expansionRecords || []) {
    const key = `${String(exp.hanzi || '').trim()}|${String(exp.pinyin || '').trim()}`;
    const existingCore = coreMap.get(key);
    if (existingCore) {
      skippedCoreCount += 1;
      if (
        (existingCore.hsk3_level === null || existingCore.hsk3_level === undefined) &&
        Number.isInteger(exp.hsk3_level) &&
        exp.hsk3_level >= 1 &&
        exp.hsk3_level <= 9
      ) {
        coreLevelPatches.push({
          id: existingCore.id,
          hanzi: existingCore.hanzi,
          pinyin: existingCore.pinyin,
          hsk3_level: exp.hsk3_level
        });
      }
      continue;
    }
    recordsToUpsert.push(exp);
  }

  return {
    recordsToUpsert,
    coreLevelPatches,
    skippedCoreCount
  };
}

/**
 * Chia mảng thành các lô kích thước cố định (mặc định 500, giới hạn 50..500).
 * @template T
 * @param {T[]} items
 * @param {number} [chunkSize=500]
 * @returns {T[][]}
 */
export function chunkArray(items, chunkSize = 500) {
  const safeSize = Math.min(500, Math.max(50, Math.trunc(Number(chunkSize) || 500)));
  const chunks = [];
  for (let i = 0; i < items.length; i += safeSize) {
    chunks.push(items.slice(i, i + safeSize));
  }
  return chunks;
}

/**
 * Parse một dòng CSV chuẩn RFC-4180 (hỗ trợ dấu phẩy trong ngoặc kép & escape `""`).
 * @param {string} line
 * @returns {string[]}
 */
export function parseCsvLine(line) {
  const cells = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

/**
 * Đọc nội dung tệp đầu vào `.json`, `.jsonl`, hoặc `.csv` UTF-8 thành danh sách bản ghi.
 * @param {string} rawText
 * @param {string} filePath
 * @returns {Array<Record<string, any>>}
 */
export function parseInputContent(rawText, filePath = '') {
  const cleanText = String(rawText || '').replace(/^\uFEFF/, '');
  const lowerPath = String(filePath || '').toLowerCase();

  if (lowerPath.endsWith('.json')) {
    const parsed = JSON.parse(cleanText);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.items)) return parsed.items;
    throw new Error('File JSON đầu vào phải là mảng hoặc object có trường items[]');
  }

  if (lowerPath.endsWith('.jsonl') || lowerPath.endsWith('.ndjson')) {
    const rows = [];
    const lines = cleanText.split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      const trimmed = lines[i].trim();
      if (!trimmed) continue;
      const obj = JSON.parse(trimmed);
      rows.push({ ...obj, __line: i + 1 });
    }
    return rows;
  }

  if (lowerPath.endsWith('.csv')) {
    const lines = cleanText.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length < 2) return [];
    const headers = parseCsvLine(lines[0]);
    const rows = [];
    for (let i = 1; i < lines.length; i += 1) {
      const cols = parseCsvLine(lines[i]);
      const item = { __line: i + 1 };
      for (let c = 0; c < headers.length; c += 1) {
        const key = headers[c];
        if (!key) continue;
        item[key] = cols[c] ?? '';
      }
      rows.push(item);
    }
    return rows;
  }

  throw new Error(
    `Định dạng tệp "${filePath}" chưa hỗ trợ. Chỉ chấp nhận .json, .jsonl hoặc .csv`
  );
}
