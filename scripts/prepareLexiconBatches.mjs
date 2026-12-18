/**
 * =========================================================================
 * HANZIGO — AUTOMATED HSK VOCABULARY DOWNLOADER, FILTER & BATCH SPLITTER
 * =========================================================================
 * Tự động tải complete.min.json (drkameleon/complete-hsk-vocabulary),
 * trích xuất HSK 2.0 (o1..o6 / old-1..6) và HSK 3.0 (n1..n7 / new-1..9 / new-7+),
 * loại trừ 100% kho 1.689 từ lõi HanziGo, loại bỏ hoàn toàn trường tiếng Anh
 * meanings/m và chia thành các lô 500 từ (10 tệp con 50 từ/tệp .tsv).
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadCoreLexiconRaw } from './syncMasterLexicon.mjs';

export const DEFAULT_SOURCE_URL =
  'https://raw.githubusercontent.com/drkameleon/complete-hsk-vocabulary/main/complete.min.json';
export const DEFAULT_SOURCE_PATH = path.join('tmp', 'sources', 'complete-hsk.json');
export const DEFAULT_OUT_DIR = path.join('tmp', 'batches');
export const ALLOWED_SCOPES = Object.freeze(['hsk5', 'hsk6', 'hsk2_56', 'hsk3_missing']);

const CJK_REGEX = /[\u4e00-\u9fff]/;
const NUMERIC_PINYIN_REGEX = /(?<![a-z])[a-züǖǘǚǜ]+[1-5](?![a-z])/iu;

const POS_MAP = Object.freeze({
  n: 'n',
  noun: 'n',
  nr: 'n',
  ns: 'n',
  nt: 'n',
  nz: 'n',
  ng: 'n',
  t: 'n',
  f: 'n',
  s: 'n',
  v: 'v',
  verb: 'v',
  vn: 'v',
  vd: 'v',
  vg: 'v',
  vi: 'v',
  vl: 'v',
  a: 'adj',
  adj: 'adj',
  adjective: 'adj',
  ad: 'adj',
  an: 'adj',
  ag: 'adj',
  b: 'adj',
  z: 'adj',
  d: 'adv',
  adv: 'adv',
  adverb: 'adv',
  c: 'conj',
  conj: 'conj',
  conjunction: 'conj',
  p: 'prep',
  prep: 'prep',
  preposition: 'prep',
  q: 'mw',
  mw: 'mw',
  'measure word': 'mw',
  qv: 'mw',
  qt: 'mw',
  r: 'pron',
  pron: 'pron',
  pronoun: 'pron',
  i: 'chengyu',
  idiom: 'chengyu',
  chengyu: 'chengyu',
  l: 'phrase',
  phrase: 'phrase'
});

function sanitizeCell(value) {
  return String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim();
}

export function parsePrepareArgs(argv = []) {
  const opts = {
    scope: 'hsk2_56',
    source: DEFAULT_SOURCE_PATH,
    refresh: false,
    batchSize: 500,
    partSize: 50,
    outDir: DEFAULT_OUT_DIR,
    excludeFiles: [],
    help: false
  };

  for (const rawArg of argv) {
    const arg = String(rawArg || '');
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--refresh') {
      opts.refresh = true;
    } else if (arg.startsWith('--scope=')) {
      const scope = arg.slice('--scope='.length).trim().toLowerCase();
      if (!ALLOWED_SCOPES.includes(scope)) {
        throw new Error(
          `--scope chỉ hỗ trợ (${ALLOWED_SCOPES.join(' | ')}), nhận được "${scope}"`
        );
      }
      opts.scope = scope;
    } else if (arg.startsWith('--source=')) {
      opts.source = arg.slice('--source='.length).trim() || DEFAULT_SOURCE_PATH;
    } else if (arg.startsWith('--batch-size=')) {
      const n = Number.parseInt(arg.slice('--batch-size='.length).trim(), 10);
      if (!Number.isInteger(n) || n <= 0) {
        throw new Error('--batch-size phải là số nguyên dương');
      }
      opts.batchSize = n;
    } else if (arg.startsWith('--part-size=')) {
      const n = Number.parseInt(arg.slice('--part-size='.length).trim(), 10);
      if (!Number.isInteger(n) || n <= 0) {
        throw new Error('--part-size phải là số nguyên dương');
      }
      opts.partSize = n;
    } else if (arg.startsWith('--out-dir=')) {
      opts.outDir = arg.slice('--out-dir='.length).trim() || DEFAULT_OUT_DIR;
    } else if (arg.startsWith('--exclude=')) {
      const list = arg
        .slice('--exclude='.length)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      opts.excludeFiles.push(...list);
    }
  }

  return opts;
}

/**
 * Ánh xạ mã từ loại sang chuẩn gọn của HanziGo.
 * @param {string[] | string} posInput
 * @returns {string}
 */
export function mapPosTag(posInput) {
  const firstRaw = Array.isArray(posInput) ? posInput[0] : posInput;
  const clean = sanitizeCell(firstRaw).toLowerCase();
  if (!clean) return '';
  return POS_MAP[clean] || clean.slice(0, 16);
}

/**
 * Tách cấp độ HSK 2.0 (1..6) và HSK 3.0 (1..9, riêng new-7+ -> 7) từ mảng level.
 * Hỗ trợ cả định dạng đầy đủ (old-5, new-7+) và định dạng minified (o5, n7).
 * @param {string[]} levels
 * @returns {{ hsk2_level: number | null, hsk3_level: number | null }}
 */
export function extractHskLevels(levels = []) {
  let hsk2Level = null;
  let hsk3Level = null;
  const arr = Array.isArray(levels) ? levels : [];

  for (const rawLvl of arr) {
    const token = String(rawLvl || '').trim();
    const m2 = token.match(/^(?:old-|o)([1-6])$/i);
    if (m2) {
      const n2 = Number.parseInt(m2[1], 10);
      if (n2 >= 1 && n2 <= 6) {
        hsk2Level = hsk2Level === null ? n2 : Math.min(hsk2Level, n2);
      }
      continue;
    }

    const m3 = token.match(/^(?:new-|n)([1-9])(?:\+)?$/i);
    if (m3) {
      const n3 = Number.parseInt(m3[1], 10);
      if (n3 >= 1 && n3 <= 9) {
        hsk3Level = hsk3Level === null ? n3 : Math.min(hsk3Level, n3);
      }
    }
  }

  return { hsk2_level: hsk2Level, hsk3_level: hsk3Level };
}

/**
 * Chuẩn hóa 1 bản ghi từ complete.min.json / complete.json.
 * Tuyệt đối không trích xuất trường meanings / m tiếng Anh.
 * @param {Record<string, any>} entry
 */
export function normalizeCompleteHskEntry(entry) {
  if (!entry || typeof entry !== 'object') return null;

  const hanzi = sanitizeCell(entry.simplified ?? entry.s ?? '');
  if (!hanzi || !CJK_REGEX.test(hanzi)) return null;

  const forms = Array.isArray(entry.forms)
    ? entry.forms
    : Array.isArray(entry.f)
      ? entry.f
      : [];
  const form0 = forms[0] && typeof forms[0] === 'object' ? forms[0] : {};

  const traditionalRef =
    sanitizeCell(form0.traditional ?? form0.t ?? hanzi) || hanzi;
  const pinyinRef = sanitizeCell(
    form0.transcriptions?.pinyin ?? form0.i?.y ?? ''
  );

  if (!pinyinRef || NUMERIC_PINYIN_REGEX.test(pinyinRef)) {
    return null;
  }

  const { hsk2_level, hsk3_level } = extractHskLevels(entry.level ?? entry.l ?? []);
  if (hsk2_level === null && hsk3_level === null) {
    return null;
  }

  const posRef = mapPosTag(entry.pos ?? entry.p ?? []);
  const rawFreq = Number(entry.frequency ?? entry.q);
  const frequency =
    Number.isFinite(rawFreq) && rawFreq >= 0 ? rawFreq : Number.MAX_SAFE_INTEGER;

  return {
    hanzi,
    traditional_ref: traditionalRef,
    pinyin_ref: pinyinRef,
    pos_ref: posRef,
    hsk2_level,
    hsk3_level,
    frequency
  };
}

/**
 * Kiểm tra tệp nguồn cục bộ hoặc tự động tải từ GitHub (timeout 30s, > 1 MB, JSON mảng hợp lệ).
 */
export async function ensureSourceFile(
  sourcePath = DEFAULT_SOURCE_PATH,
  {
    refresh = false,
    fetchFn = fetch,
    sourceUrl = DEFAULT_SOURCE_URL,
    minBytes = 1000000,
    timeoutMs = 30000,
    logger = console
  } = {}
) {
  const resolvedSource = path.resolve(sourcePath);

  if (!refresh) {
    try {
      const existingRaw = await fs.readFile(resolvedSource, 'utf8');
      const parsed = JSON.parse(existingRaw.replace(/^\uFEFF/, ''));
      if (Array.isArray(parsed) && parsed.length > 0) {
        return { rawData: parsed, sourcePath: resolvedSource, downloaded: false };
      }
    } catch {
      // Chưa có file hoặc file không hợp lệ -> tải mới
    }
  }

  logger.log(`⬇️  Đang tải nguồn từ vựng chuẩn từ ${sourceUrl}...`);
  const res = await fetchFn(sourceUrl, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res || !res.ok) {
    throw new Error(
      `Không thể tải complete.min.json (HTTP ${res?.status || 'UNKNOWN'})`
    );
  }

  const text = await res.text();
  const byteSize = Buffer.byteLength(text, 'utf8');
  if (byteSize <= minBytes) {
    throw new Error(
      `Tệp tải về có dung lượng ${byteSize} bytes (yêu cầu > ${minBytes} bytes)`
    );
  }

  const parsed = JSON.parse(text.replace(/^\uFEFF/, ''));
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('complete.min.json không phải JSON array hợp lệ');
  }

  await fs.mkdir(path.dirname(resolvedSource), { recursive: true });
  await fs.writeFile(resolvedSource, text, 'utf8');
  logger.log(
    `✅ Đã lưu nguồn (${(byteSize / (1024 * 1024)).toFixed(2)} MB, ${parsed.length} mục) tại ${resolvedSource}`
  );

  return { rawData: parsed, sourcePath: resolvedSource, downloaded: true };
}

function splitIntoChunks(items, size) {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

function compareLexiconItems(a, b, scope = 'hsk2_56') {
  if (scope === 'hsk3_missing') {
    const a3 = a.hsk3_level ?? 99;
    const b3 = b.hsk3_level ?? 99;
    if (a3 !== b3) return a3 - b3;

    const a2 = a.hsk2_level ?? 99;
    const b2 = b.hsk2_level ?? 99;
    if (a2 !== b2) return a2 - b2;
  } else {
    const a2 = a.hsk2_level ?? 99;
    const b2 = b.hsk2_level ?? 99;
    if (a2 !== b2) return a2 - b2;

    const a3 = a.hsk3_level ?? 99;
    const b3 = b.hsk3_level ?? 99;
    if (a3 !== b3) return a3 - b3;
  }

  if (a.frequency !== b.frequency) return a.frequency - b.frequency;
  return a.hanzi.localeCompare(b.hanzi, 'zh-CN');
}

function buildScopeGroups(items, scope) {
  if (scope === 'hsk5') {
    return [{ key: 'hsk5', prefix: 'hsk5', items: items.filter((x) => x.hsk2_level === 5) }];
  }
  if (scope === 'hsk6') {
    return [{ key: 'hsk6', prefix: 'hsk6', items: items.filter((x) => x.hsk2_level === 6) }];
  }
  if (scope === 'hsk3_missing') {
    return [{ key: 'hsk3', prefix: 'hsk3', items: items.filter((x) => x.hsk3_level !== null) }];
  }
  return [
    { key: 'hsk5', prefix: 'hsk5', items: items.filter((x) => x.hsk2_level === 5) },
    { key: 'hsk6', prefix: 'hsk6', items: items.filter((x) => x.hsk2_level === 6) }
  ];
}

/**
 * Thực thi pipeline tải nguồn, lọc từ lõi và chia lô .tsv + manifest.json.
 */
export async function prepareLexiconBatches(argv = [], deps = {}) {
  const logger = deps.logger || console;
  const opts = parsePrepareArgs(argv);

  if (opts.help) {
    logger.log(
      'Cách dùng: node scripts/prepareLexiconBatches.mjs [--scope=hsk5|hsk6|hsk2_56|hsk3_missing] [--source=tmp/sources/complete-hsk.json] [--refresh] [--batch-size=500] [--part-size=50] [--out-dir=tmp/batches]'
    );
    return { exitCode: 0, help: true };
  }

  const { rawData, sourcePath } = deps.sourceDataOverride
    ? { rawData: deps.sourceDataOverride, sourcePath: path.resolve(opts.source) }
    : await ensureSourceFile(opts.source, {
        refresh: opts.refresh,
        fetchFn: deps.fetchFn || fetch,
        minBytes: deps.minBytes ?? 1000000,
        logger
      });

  const coreRaw = deps.coreRecordsOverride || (await loadCoreLexiconRaw());
  const coreHanziSet = new Set(coreRaw.map((c) => sanitizeCell(c.hanzi)).filter(Boolean));

  for (const excludePath of opts.excludeFiles) {
    const resolvedExclude = path.resolve(excludePath);
    const excludeRaw = (await fs.readFile(resolvedExclude, 'utf8')).replace(/^\uFEFF/, '');
    for (const line of excludeRaw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const obj = JSON.parse(trimmed);
      const h = sanitizeCell(obj?.hanzi);
      if (h) coreHanziSet.add(h);
    }
  }

  const seenKeys = new Set();
  const nonCoreItems = [];
  let normalizedCount = 0;
  let coreExcludedCount = 0;
  let duplicateRemovedCount = 0;
  let skippedInvalidCount = 0;

  for (const rawEntry of rawData) {
    const normalized = normalizeCompleteHskEntry(rawEntry);
    if (!normalized) {
      skippedInvalidCount += 1;
      continue;
    }
    normalizedCount += 1;

    if (coreHanziSet.has(normalized.hanzi)) {
      coreExcludedCount += 1;
      continue;
    }

    const dedupKey = `${normalized.hanzi}|${normalized.pinyin_ref}`;
    if (seenKeys.has(dedupKey)) {
      duplicateRemovedCount += 1;
      continue;
    }
    seenKeys.add(dedupKey);
    nonCoreItems.push(normalized);
  }

  const outRoot = path.resolve(opts.outDir);
  await fs.mkdir(outRoot, { recursive: true });

  const scopeGroups = buildScopeGroups(nonCoreItems, opts.scope);
  const missingByLevel = {};
  const groupsManifest = [];
  let totalMissingExported = 0;

  for (const group of scopeGroups) {
    const sorted = [...group.items].sort((a, b) => compareLexiconItems(a, b, opts.scope));
    missingByLevel[group.key] = sorted.length;
    totalMissingExported += sorted.length;

    const batchChunks = splitIntoChunks(sorted, opts.batchSize);
    const batchesMeta = [];
    let groupPartCount = 0;

    for (let bIdx = 0; bIdx < batchChunks.length; bIdx += 1) {
      const batchItems = batchChunks[bIdx];
      const folderName = `${group.prefix}-batch-${String(bIdx + 1).padStart(2, '0')}`;
      const batchDir = path.join(outRoot, folderName);
      await fs.mkdir(batchDir, { recursive: true });

      const partChunks = splitIntoChunks(batchItems, opts.partSize);
      const partsMeta = [];

      for (let pIdx = 0; pIdx < partChunks.length; pIdx += 1) {
        const partItems = partChunks[pIdx];
        const fileName = `part-${String(pIdx + 1).padStart(2, '0')}.tsv`;
        const partPath = path.join(batchDir, fileName);

        const lines = [
          'stt\thanzi\ttraditional_ref\tpinyin_ref\tpos_ref\thsk2_level\thsk3_level'
        ];
        const baseOffset = bIdx * opts.batchSize + pIdx * opts.partSize;

        for (let rIdx = 0; rIdx < partItems.length; rIdx += 1) {
          const item = partItems[rIdx];
          const stt = baseOffset + rIdx + 1;
          lines.push(
            [
              stt,
              item.hanzi,
              item.traditional_ref,
              item.pinyin_ref,
              item.pos_ref,
              item.hsk2_level === null ? 'null' : item.hsk2_level,
              item.hsk3_level === null ? 'null' : item.hsk3_level
            ].join('\t')
          );
        }

        await fs.writeFile(partPath, `${lines.join('\n')}\n`, 'utf8');
        groupPartCount += 1;
        partsMeta.push({
          partIndex: pIdx + 1,
          fileName,
          filePath: path.relative(process.cwd(), partPath).replace(/\\/g, '/'),
          itemCount: partItems.length,
          startStt: baseOffset + 1,
          endStt: baseOffset + partItems.length
        });
      }

      batchesMeta.push({
        batchIndex: bIdx + 1,
        folderName,
        folderPath: path.relative(process.cwd(), batchDir).replace(/\\/g, '/'),
        itemCount: batchItems.length,
        startStt: bIdx * opts.batchSize + 1,
        endStt: bIdx * opts.batchSize + batchItems.length,
        parts: partsMeta
      });
    }

    groupsManifest.push({
      groupKey: group.key,
      totalMissing: sorted.length,
      batchCount: batchesMeta.length,
      partCount: groupPartCount,
      batches: batchesMeta
    });
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    scope: opts.scope,
    sourcePath: path.relative(process.cwd(), sourcePath).replace(/\\/g, '/'),
    sourceTotalCount: rawData.length,
    normalizedCount,
    skippedInvalidCount,
    coreTotalCount: coreRaw.length,
    coreExcludedCount,
    duplicateRemovedCount,
    batchSize: opts.batchSize,
    partSize: opts.partSize,
    totalMissingExported,
    missingByLevel,
    groups: groupsManifest
  };

  const manifestPath = path.join(outRoot, 'manifest.json');
  await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  logger.log('====================================================================');
  logger.log(`HANZIGO PREPARE LEXICON BATCHES — SCOPE: ${opts.scope.toUpperCase()}`);
  logger.log('--------------------------------------------------------------------');
  logger.log(`Tổng mục từ nguồn      : ${rawData.length} (hợp lệ: ${normalizedCount})`);
  logger.log(`Kho từ lõi hiện có     : ${coreRaw.length} (đã loại trừ trùng lõi: ${coreExcludedCount})`);
  logger.log(`Khử trùng (hanzi,pinyin): ${duplicateRemovedCount}`);
  for (const grp of groupsManifest) {
    logger.log(
      `Nhóm ${grp.groupKey.toUpperCase().padEnd(6)}           : ${grp.totalMissing} từ thiếu -> ${grp.batchCount} lô (${opts.batchSize}/lô), ${grp.partCount} tệp (${opts.partSize}/part)`
    );
  }
  logger.log(`Manifest               : ${manifestPath}`);
  logger.log('====================================================================');

  return {
    exitCode: 0,
    manifest,
    manifestPath
  };
}

const isMainExecution =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMainExecution) {
  prepareLexiconBatches(process.argv.slice(2))
    .then((result) => {
      process.exit(result.exitCode);
    })
    .catch((err) => {
      console.error('❌ Lỗi prepareLexiconBatches:', err?.message || err);
      process.exit(1);
    });
}
