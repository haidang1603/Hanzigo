/**
 * =========================================================================
 * HANZIGO — MERGE & VALIDATE JSONL LEXICON PARTS
 * =========================================================================
 * Đọc tất cả file part-*.jsonl trong một thư mục lô (ví dụ tmp/batches/hsk5-batch-01),
 * kiểm tra cú pháp JSON từng dòng, khử dòng trống và xuất 1 file .jsonl sạch
 * sẵn sàng chạy: npm run lexicon:import -- --input=<out>
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export function parseMergeArgs(argv = []) {
  const opts = {
    dir: null,
    out: null,
    help: false
  };

  for (const rawArg of argv) {
    const arg = String(rawArg || '');
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg.startsWith('--dir=')) {
      opts.dir = arg.slice('--dir='.length).trim();
    } else if (arg.startsWith('--out=')) {
      opts.out = arg.slice('--out='.length).trim();
    }
  }

  return opts;
}

/**
 * Nối các file part-*.jsonl trong --dir thành 1 file --out .jsonl sạch sau khi
 * kiểm định 100% cú pháp JSON từng dòng.
 */
export async function mergeLexiconParts(argv = [], deps = {}) {
  const logger = deps.logger || console;
  const opts = parseMergeArgs(argv);

  if (opts.help) {
    logger.log(
      'Cách dùng: node scripts/mergeLexiconParts.mjs --dir=tmp/batches/hsk5-batch-01 --out=tmp/hsk5-batch-01.jsonl'
    );
    return { exitCode: 0, help: true };
  }

  if (!opts.dir) {
    throw new Error('Bắt buộc truyền --dir=<thư-mục-chứa-part-*.jsonl>');
  }
  if (!opts.out) {
    throw new Error('Bắt buộc truyền --out=<đường-dẫn-file-jsonl-đầu-ra>');
  }

  const resolvedDir = path.resolve(opts.dir);
  const resolvedOut = path.resolve(opts.out);

  const entries = await fs.readdir(resolvedDir, { withFileTypes: true });
  const partFiles = entries
    .filter((entry) => entry.isFile() && /^part-.*\.jsonl$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

  if (partFiles.length === 0) {
    throw new Error(`Không tìm thấy file part-*.jsonl nào trong "${resolvedDir}"`);
  }

  const cleanLines = [];
  const syntaxErrors = [];
  const seenKeys = new Set();
  let blankLineCount = 0;
  let duplicateCount = 0;

  for (const fileName of partFiles) {
    const filePath = path.join(resolvedDir, fileName);
    const raw = (await fs.readFile(filePath, 'utf8')).replace(/^\uFEFF/, '');
    const normalized = raw.replace(/\r?\n$/, '');
    const lines = normalized ? normalized.split(/\r?\n/) : [];

    for (let i = 0; i < lines.length; i += 1) {
      const trimmed = lines[i].trim();
      if (!trimmed) {
        blankLineCount += 1;
        continue;
      }

      try {
        const parsed = JSON.parse(trimmed);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          syntaxErrors.push({
            file: fileName,
            line: i + 1,
            message: 'Mỗi dòng JSONL phải là một JSON object phẳng'
          });
          continue;
        }
        const hanzi = String(parsed.hanzi || '').trim();
        const pinyin = String(parsed.pinyin || '').trim();
        const dedupKey = hanzi && pinyin ? `${hanzi}|${pinyin}` : null;
        if (dedupKey && seenKeys.has(dedupKey)) {
          duplicateCount += 1;
          continue;
        }
        if (dedupKey) seenKeys.add(dedupKey);
        cleanLines.push(JSON.stringify(parsed));
      } catch (err) {
        syntaxErrors.push({
          file: fileName,
          line: i + 1,
          message: err?.message || 'Lỗi cú pháp JSON'
        });
      }
    }
  }

  if (syntaxErrors.length > 0) {
    logger.error(`❌ Phát hiện ${syntaxErrors.length} lỗi cú pháp JSONL — hủy xuất file đầu ra:`);
    for (const err of syntaxErrors.slice(0, 10)) {
      logger.error(`  - ${err.file}:${err.line} -> ${err.message}`);
    }
    return {
      exitCode: 1,
      partFiles,
      mergedCount: 0,
      blankLineCount,
      duplicateCount,
      syntaxErrors
    };
  }

  await fs.mkdir(path.dirname(resolvedOut), { recursive: true });
  const outputBody = cleanLines.length > 0 ? `${cleanLines.join('\n')}\n` : '';
  await fs.writeFile(resolvedOut, outputBody, 'utf8');

  logger.log('====================================================================');
  logger.log('HANZIGO MERGE LEXICON PARTS');
  logger.log('--------------------------------------------------------------------');
  logger.log(`Thư mục nguồn   : ${resolvedDir}`);
  logger.log(`Số file đã nối  : ${partFiles.length} (${partFiles[0]} .. ${partFiles[partFiles.length - 1]})`);
  logger.log(`Số bản ghi sạch : ${cleanLines.length} (bỏ qua ${blankLineCount} dòng trống, khử trùng: ${duplicateCount})`);
  logger.log(`Tệp đầu ra      : ${resolvedOut}`);
  logger.log('====================================================================');

  return {
    exitCode: 0,
    partFiles,
    mergedCount: cleanLines.length,
    blankLineCount,
    duplicateCount,
    syntaxErrors: [],
    outPath: resolvedOut
  };
}

const isMainExecution =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMainExecution) {
  mergeLexiconParts(process.argv.slice(2))
    .then((result) => {
      process.exit(result.exitCode);
    })
    .catch((err) => {
      console.error('❌ Lỗi mergeLexiconParts:', err?.message || err);
      process.exit(1);
    });
}
