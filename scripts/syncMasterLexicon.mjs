/**
 * =========================================================================
 * HANZIGO — MASTER LEXICON ETL SYNC PIPELINE (SUPABASE hsk_master_lexicon)
 * =========================================================================
 * Đồng bộ 1.689 từ vựng lõi (core_verified) và nạp mở rộng lên 5.000 từ HSK 2.0
 * / 11.092 từ HSK 3.0 theo lô (batch upsert), mặc định chạy --dry-run an toàn.
 *
 * Bảo mật: Chỉ đọc SUPABASE_URL và SUPABASE_SERVICE_ROLE_KEY từ process.env.
 * Tuyệt đối không đọc biến VITE_* và không log giá trị secret ra terminal.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import {
  chunkArray,
  mergeExpansionWithCore,
  parseCsvLine,
  parseInputContent,
  validateLexiconBatch
} from './lib/lexiconEtlValidator.mjs';

export const DEFAULT_RETRY_DELAYS_MS = Object.freeze([500, 1500, 3500]);

export function parseCliArgs(argv = []) {
  const opts = {
    mode: 'core',
    input: null,
    hsk30Map: null,
    batchSize: 500,
    apply: false,
    publish: false,
    reportOut: null
  };

  for (const rawArg of argv) {
    const arg = String(rawArg || '');
    if (arg === '--apply') {
      opts.apply = true;
    } else if (arg === '--dry-run') {
      opts.apply = false;
    } else if (arg === '--publish') {
      opts.publish = true;
    } else if (arg.startsWith('--mode=')) {
      const m = arg.slice('--mode='.length).trim().toLowerCase();
      if (m !== 'core' && m !== 'expansion') {
        throw new Error(`--mode phải là "core" hoặc "expansion", nhận được "${m}"`);
      }
      opts.mode = m;
    } else if (arg.startsWith('--input=')) {
      opts.input = arg.slice('--input='.length).trim();
    } else if (arg.startsWith('--hsk30-map=')) {
      opts.hsk30Map = arg.slice('--hsk30-map='.length).trim();
    } else if (arg.startsWith('--batch-size=')) {
      const parsed = Number.parseInt(arg.slice('--batch-size='.length).trim(), 10);
      if (Number.isNaN(parsed)) {
        throw new Error('--batch-size phải là số nguyên hợp lệ');
      }
      opts.batchSize = Math.min(500, Math.max(50, parsed));
    } else if (arg.startsWith('--report-out=')) {
      opts.reportOut = arg.slice('--report-out='.length).trim();
    } else if (arg === '--help' || arg === '-h') {
      opts.help = true;
    }
  }

  return opts;
}

function parseCoreLevel(levelValue) {
  if (typeof levelValue === 'number' && Number.isInteger(levelValue)) {
    if (levelValue >= 1 && levelValue <= 6) return { hsk2Level: levelValue, hsk3Level: null };
    if (levelValue >= 7 && levelValue <= 9) return { hsk2Level: null, hsk3Level: levelValue };
  }
  const match = String(levelValue || '').trim().match(/^(?:HSK\s*)?(\d+)$/i);
  if (!match) return { hsk2Level: null, hsk3Level: null };
  const num = Number.parseInt(match[1], 10);
  if (num >= 1 && num <= 6) return { hsk2Level: num, hsk3Level: null };
  if (num >= 7 && num <= 9) return { hsk2Level: null, hsk3Level: num };
  return { hsk2Level: null, hsk3Level: null };
}

export async function loadHsk30LevelMap(mapFilePath) {
  const map = new Map();
  if (!mapFilePath) return map;

  const raw = (await fs.readFile(path.resolve(mapFilePath), 'utf8')).replace(/^\uFEFF/, '');
  const lower = mapFilePath.toLowerCase();

  if (lower.endsWith('.json')) {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      for (const row of parsed) {
        const hanzi = String(row?.hanzi || '').trim();
        const lvl = Number.parseInt(String(row?.hsk3_level ?? row?.hsk3Level ?? row?.level ?? ''), 10);
        if (hanzi && lvl >= 1 && lvl <= 9) map.set(hanzi, lvl);
      }
    } else if (parsed && typeof parsed === 'object') {
      for (const [hanzi, val] of Object.entries(parsed)) {
        const lvl = Number.parseInt(String(val), 10);
        if (hanzi.trim() && lvl >= 1 && lvl <= 9) map.set(hanzi.trim(), lvl);
      }
    }
    return map;
  }

  if (lower.endsWith('.csv')) {
    const lines = raw.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length < 2) return map;
    const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
    const hanziIdx = headers.indexOf('hanzi');
    const lvlIdx = headers.findIndex((h) => h === 'hsk3_level' || h === 'hsk3level' || h === 'level');
    if (hanziIdx === -1 || lvlIdx === -1) return map;
    for (let i = 1; i < lines.length; i += 1) {
      const cols = parseCsvLine(lines[i]);
      const hanzi = String(cols[hanziIdx] || '').trim();
      const lvl = Number.parseInt(String(cols[lvlIdx] || ''), 10);
      if (hanzi && lvl >= 1 && lvl <= 9) map.set(hanzi, lvl);
    }
    return map;
  }

  throw new Error(`--hsk30-map chỉ hỗ trợ .json hoặc .csv (nhận được "${mapFilePath}")`);
}

/**
 * Tải toàn bộ 1.689 từ vựng lõi hiện có của HanziGo (chineseData + P1 HSK3 + P1 HSK4 Part A/B).
 * @param {Map<string, number>} [hsk30Map]
 */
export async function loadCoreLexiconRaw(hsk30Map = new Map()) {
  const [
    { VOCABULARY_LIST },
    { HSK3_EXPANSION_PACK },
    { HSK4_EXPANSION_PART_A },
    { HSK4_EXPANSION_PART_B }
  ] = await Promise.all([
    import('../src/data/chineseData.js'),
    import('../src/data/vocab/hsk3ExpansionPack.js'),
    import('../src/data/vocab/hsk4ExpansionPartA.js'),
    import('../src/data/vocab/hsk4ExpansionPartB.js')
  ]);

  const combined = [
    ...VOCABULARY_LIST,
    ...HSK3_EXPANSION_PACK,
    ...HSK4_EXPANSION_PART_A,
    ...HSK4_EXPANSION_PART_B
  ];

  return combined.map((item) => {
    const hanzi = String(item.hanzi || '').trim();
    const { hsk2Level, hsk3Level } = parseCoreLevel(item.level);
    const mappedHsk3 = hsk30Map.get(hanzi) ?? hsk3Level;

    return {
      id: String(item.id),
      hanzi,
      traditional: String(item.traditional || hanzi).trim(),
      pinyin: String(item.pinyin || '').trim(),
      sino_vietnamese: item.sinoVietnamese || item.hanviet || null,
      meaning_vi: item.meaningVi || item.meaning || '',
      pos_tag: item.pos || null,
      hsk2_level: hsk2Level,
      hsk3_level: mappedHsk3,
      example_hanzi: item.exampleHanzi || item.example?.hanzi || null,
      example_pinyin: item.examplePinyin || item.example?.pinyin || null,
      example_vi: item.exampleVi || item.example?.meaning || item.example?.vi || null,
      source_tier: 'core_verified',
      is_published: true
    };
  });
}

function isTransientError(error) {
  if (!error) return false;
  const status = Number(error.status || error.statusCode || 0);
  if (status === 429 || (status >= 500 && status <= 599)) return true;
  const msg = String(error.message || error.code || '').toLowerCase();
  return (
    msg.includes('fetch failed') ||
    msg.includes('network') ||
    msg.includes('timeout') ||
    msg.includes('etimedout') ||
    msg.includes('econnreset') ||
    msg.includes('429') ||
    msg.includes('502') ||
    msg.includes('503') ||
    msg.includes('504')
  );
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Thực thi upsert theo lô có exponential backoff tối đa 3 lần khi gặp lỗi mạng/429/5xx.
 */
export async function executeBatchUpsert(
  supabaseClient,
  records,
  {
    batchSize = 500,
    retryDelaysMs = DEFAULT_RETRY_DELAYS_MS,
    logger = console
  } = {}
) {
  const chunks = chunkArray(records, batchSize);
  let upsertedCount = 0;

  for (let idx = 0; idx < chunks.length; idx += 1) {
    const chunk = chunks[idx];
    let lastError = null;
    let succeeded = false;

    for (let attempt = 0; attempt <= retryDelaysMs.length; attempt += 1) {
      try {
        const { error } = await supabaseClient
          .from('hsk_master_lexicon')
          .upsert(chunk, { onConflict: 'hanzi,pinyin' });

        if (!error) {
          succeeded = true;
          upsertedCount += chunk.length;
          logger.log(
            `  [Batch ${idx + 1}/${chunks.length}] Upsert thành công ${chunk.length} từ (tổng ${upsertedCount}/${records.length})`
          );
          break;
        }
        lastError = error;
      } catch (err) {
        lastError = err;
      }

      if (attempt < retryDelaysMs.length && isTransientError(lastError)) {
        const delayMs = retryDelaysMs[attempt];
        logger.warn(
          `  [Batch ${idx + 1}/${chunks.length}] Lỗi tạm thời (${lastError?.message || 'unknown'}), thử lại sau ${delayMs}ms...`
        );
        await sleep(delayMs);
      } else {
        break;
      }
    }

    if (!succeeded) {
      throw new Error(
        `Upsert thất bại tại lô ${idx + 1}/${chunks.length}: ${lastError?.message || 'Lỗi không xác định'}`
      );
    }
  }

  return {
    totalBatches: chunks.length,
    batchSizes: chunks.map((c) => c.length),
    upsertedCount
  };
}

async function applyCoreLevelPatches(supabaseClient, coreLevelPatches, logger = console) {
  if (!Array.isArray(coreLevelPatches) || coreLevelPatches.length === 0) {
    return 0;
  }
  let patchedCount = 0;
  for (const patch of coreLevelPatches) {
    const { error } = await supabaseClient
      .from('hsk_master_lexicon')
      .update({ hsk3_level: patch.hsk3_level })
      .eq('id', patch.id)
      .eq('source_tier', 'core_verified')
      .is('hsk3_level', null);

    if (error) {
      throw new Error(
        `Không thể bổ sung hsk3_level cho từ lõi id=${patch.id}: ${error.message}`
      );
    }
    patchedCount += 1;
  }
  logger.log(`  [Core Patch] Đã bổ sung hsk3_level cho ${patchedCount} từ lõi (giữ nguyên toàn bộ nội dung lõi).`);
  return patchedCount;
}

function buildDefaultReportPath() {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  return path.join('tmp', `lexicon-rejected-${stamp}.json`);
}

async function writeRejectionReport(reportPath, rejectedRecords, summary) {
  const resolved = path.resolve(reportPath);
  await fs.mkdir(path.dirname(resolved), { recursive: true });
  await fs.writeFile(
    resolved,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        summary,
        rejectedRecords
      },
      null,
      2
    ),
    'utf8'
  );
  return resolved;
}

function formatLevelSummary(byHsk2Level, byHsk3Level) {
  const hsk2Parts = Object.keys(byHsk2Level)
    .sort((a, b) => Number(a) - Number(b))
    .map((lvl) => `HSK ${lvl}: ${byHsk2Level[lvl]}`);
  const hsk3Parts = Object.keys(byHsk3Level)
    .sort((a, b) => Number(a) - Number(b))
    .map((lvl) => `HSK 3.0-${lvl}: ${byHsk3Level[lvl]}`);
  return {
    hsk2Line: hsk2Parts.length ? hsk2Parts.join(' | ') : '(không có)',
    hsk3Line: hsk3Parts.length ? hsk3Parts.join(' | ') : '(không có)'
  };
}

function createServerSupabaseClient(env = process.env) {
  const supabaseUrl = env.SUPABASE_URL;
  const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      'Thiếu SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY trong biến môi trường server để chạy --apply.'
    );
  }
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
}

/**
 * Điều phối toàn bộ pipeline ETL (có thể gọi trực tiếp trong test với mock client).
 */
export async function runLexiconSync(argv = [], deps = {}) {
  const logger = deps.logger || console;
  const opts = parseCliArgs(argv);

  if (opts.help) {
    logger.log(
      'Cách dùng: node scripts/syncMasterLexicon.mjs --mode=core|expansion [--input=path] [--hsk30-map=path] [--batch-size=500] [--apply] [--publish] [--report-out=path]'
    );
    return { exitCode: 0, mode: opts.mode, applied: false };
  }

  let validation;
  let recordsToUpsert = [];
  let coreLevelPatches = [];
  let skippedCoreCount = 0;

  if (opts.mode === 'core') {
    const hsk30Map = await loadHsk30LevelMap(opts.hsk30Map);
    const rawCore = deps.coreRecordsOverride || (await loadCoreLexiconRaw(hsk30Map));
    validation = validateLexiconBatch(rawCore, {
      defaultSourceTier: 'core_verified',
      defaultPublished: true
    });
    recordsToUpsert = validation.validRecords;
  } else {
    if (!opts.input) {
      throw new Error('Chế độ --mode=expansion bắt buộc truyền --input=<đường-dẫn-file>');
    }
    const inputText =
      typeof deps.inputRawTextOverride === 'string'
        ? deps.inputRawTextOverride
        : await fs.readFile(path.resolve(opts.input), 'utf8');
    const parsedRows = parseInputContent(inputText, opts.input);

    const sourceTier = opts.publish ? 'expansion_verified' : 'expansion_draft';
    const isPublished = Boolean(opts.publish);
    validation = validateLexiconBatch(parsedRows, {
      defaultSourceTier: sourceTier,
      defaultPublished: isPublished
    });

    // Tải tập lõi để bảo vệ 100% bất biến từ lõi (Core Immutability)
    const rawCore = deps.coreRecordsOverride || (await loadCoreLexiconRaw());
    const coreValidated = validateLexiconBatch(rawCore, {
      defaultSourceTier: 'core_verified',
      defaultPublished: true
    });
    const coreMap = new Map(
      coreValidated.validRecords.map((item) => [`${item.hanzi}|${item.pinyin}`, item])
    );

    const merged = mergeExpansionWithCore(validation.validRecords, coreMap);
    recordsToUpsert = merged.recordsToUpsert;
    coreLevelPatches = merged.coreLevelPatches;
    skippedCoreCount = merged.skippedCoreCount;
  }

  let reportFilePath = null;
  if (validation.rejectedRecords.length > 0 && !deps.skipReportWrite) {
    const targetReportPath = opts.reportOut || buildDefaultReportPath();
    reportFilePath = await writeRejectionReport(
      targetReportPath,
      validation.rejectedRecords,
      validation.summary
    );
  }

  const levelStrings = formatLevelSummary(
    validation.summary.byHsk2Level,
    validation.summary.byHsk3Level
  );

  logger.log('====================================================================');
  logger.log(
    `HANZIGO MASTER LEXICON ETL — MODE: ${opts.mode.toUpperCase()} (${opts.apply ? 'APPLY' : 'DRY-RUN'})`
  );
  logger.log('--------------------------------------------------------------------');
  logger.log(`Tổng đầu vào         : ${validation.summary.totalInput}`);
  logger.log(`Hợp lệ sau kiểm định : ${validation.summary.validCount}`);
  logger.log(`Bị từ chối           : ${validation.summary.rejectedCount}`);
  logger.log(`Trùng khóa (hanzi,pinyin): ${validation.summary.duplicateCount}`);
  if (opts.mode === 'expansion') {
    logger.log(`Giữ nguyên từ lõi    : ${skippedCoreCount} (patch hsk3_level: ${coreLevelPatches.length})`);
    logger.log(`Sẵn sàng upsert mới  : ${recordsToUpsert.length}`);
    logger.log(
      `Trạng thái xuất bản  : ${opts.publish ? 'expansion_verified (is_published=true)' : 'expansion_draft (is_published=false)'}`
    );
  }
  logger.log(`Phân bố HSK 2.0      : ${levelStrings.hsk2Line}`);
  logger.log(`Phân bố HSK 3.0      : ${levelStrings.hsk3Line}`);
  if (reportFilePath) {
    logger.log(`Báo cáo bản ghi lỗi  : ${reportFilePath}`);
  }
  logger.log('====================================================================');

  // Cổng Publish Nghiêm ngặt: Nếu --mode=expansion --publish và có >= 1 bản ghi lỗi -> chặn cứng!
  if (opts.mode === 'expansion' && opts.publish && validation.rejectedRecords.length > 0) {
    logger.error(
      `❌ TỪ CHỐI XUẤT BẢN (--publish): Phát hiện ${validation.rejectedRecords.length} bản ghi không đạt chuẩn. Không ghi vào Supabase.`
    );
    return {
      exitCode: 1,
      mode: opts.mode,
      applied: false,
      blockedByStrictPublish: true,
      validation,
      recordsToUpsert,
      coreLevelPatches,
      skippedCoreCount,
      reportFilePath
    };
  }

  if (!opts.apply) {
    const simulatedChunks = chunkArray(recordsToUpsert, opts.batchSize);
    logger.log(
      `ℹ️ Chế độ --dry-run hoàn tất: sẽ chia thành ${simulatedChunks.length} lô (batchSize=${opts.batchSize}) nếu chạy với --apply. Không có dữ liệu nào bị ghi lên Supabase.`
    );
    return {
      exitCode: 0,
      mode: opts.mode,
      applied: false,
      validation,
      recordsToUpsert,
      coreLevelPatches,
      skippedCoreCount,
      reportFilePath,
      batchSummary: {
        totalBatches: simulatedChunks.length,
        batchSizes: simulatedChunks.map((c) => c.length),
        upsertedCount: 0
      }
    };
  }

  const supabaseClient = deps.supabaseClient || createServerSupabaseClient(deps.env || process.env);
  const batchSummary = await executeBatchUpsert(supabaseClient, recordsToUpsert, {
    batchSize: opts.batchSize,
    retryDelaysMs: deps.retryDelaysMs || DEFAULT_RETRY_DELAYS_MS,
    logger
  });

  let patchedCoreCount = 0;
  if (opts.mode === 'expansion' && coreLevelPatches.length > 0) {
    patchedCoreCount = await applyCoreLevelPatches(supabaseClient, coreLevelPatches, logger);
  }

  return {
    exitCode: 0,
    mode: opts.mode,
    applied: true,
    validation,
    recordsToUpsert,
    coreLevelPatches,
    patchedCoreCount,
    skippedCoreCount,
    reportFilePath,
    batchSummary
  };
}

const isMainExecution =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMainExecution) {
  runLexiconSync(process.argv.slice(2))
    .then((result) => {
      process.exitCode = result.exitCode;
    })
    .catch((err) => {
      console.error('❌ Lỗi pipeline ETL hsk_master_lexicon:', err?.message || err);
      process.exitCode = 1;
    });
}
