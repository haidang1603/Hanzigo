import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  extractHskLevels,
  normalizeCompleteHskEntry,
  prepareLexiconBatches
} from '../scripts/prepareLexiconBatches.mjs';
import { mergeLexiconParts } from '../scripts/mergeLexiconParts.mjs';
import {
  parseInputContent,
  validateLexiconBatch
} from '../scripts/lib/lexiconEtlValidator.mjs';

function makeQuietLogger() {
  return {
    log: () => {},
    warn: () => {},
    error: () => {}
  };
}

function makeMockEntry(hanzi, pinyin, levels, meanings = ['UNIQUE_ENGLISH_LEAK_MARKER'], freq = 100) {
  return {
    simplified: hanzi,
    level: levels,
    frequency: freq,
    pos: ['n'],
    forms: [
      {
        traditional: hanzi,
        transcriptions: { pinyin },
        meanings
      }
    ]
  };
}

test('Kịch bản 1: Level Mapping chuẩn xác old-* / o* và new-* / n*, new-7+ -> 7, không vượt biên 1..9', () => {
  assert.deepEqual(extractHskLevels(['old-5', 'new-4']), { hsk2_level: 5, hsk3_level: 4 });
  assert.deepEqual(extractHskLevels(['old-6', 'new-7+']), { hsk2_level: 6, hsk3_level: 7 });
  assert.deepEqual(extractHskLevels(['o5', 'n7', 't6']), { hsk2_level: 5, hsk3_level: 7 });
  assert.deepEqual(extractHskLevels(['old-7', 'new-10', 'new-0']), { hsk2_level: null, hsk3_level: null });

  const normalized = normalizeCompleteHskEntry({
    s: '前瞻性',
    l: ['n7'],
    q: 999,
    p: ['n'],
    f: [
      {
        t: '前瞻性',
        i: { y: 'qiánzhānxìng', n: 'qian2zhan1xing4' },
        m: ['forward-looking']
      }
    ]
  });
  assert.ok(normalized);
  assert.equal(normalized.hanzi, '前瞻性');
  assert.equal(normalized.pinyin_ref, 'qiánzhānxìng');
  assert.equal(normalized.hsk2_level, null);
  assert.equal(normalized.hsk3_level, 7);
});

test('Kịch bản 2 & 3: Core Exclusion (loại từ thuộc 1.689 từ lõi) & Zero English Leak trong .tsv', async () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hanzigo-prep-core-'));
  try {
    const mockSource = [
      // Có trong kho 1.689 từ lõi -> bắt buộc bị loại bỏ
      makeMockEntry('学习', 'xuéxí', ['old-1', 'new-1'], ['to study; to learn'], 10),
      makeMockEntry('电脑', 'diànnǎo', ['old-2', 'new-1'], ['computer'], 20),
      // Chưa có trong kho lõi -> giữ lại, tuyệt đối không lọt meanings tiếng Anh
      makeMockEntry('效率', 'xiàolǜ', ['old-5', 'new-4'], ['UNIQUE_ENGLISH_LEAK_EFFICIENCY'], 30),
      makeMockEntry('评估', 'pínggū', ['old-6', 'new-6'], ['UNIQUE_ENGLISH_LEAK_EVALUATE'], 40)
    ];

    const outDir = path.join(tempRoot, 'batches');
    const res = await prepareLexiconBatches(
      ['--scope=hsk2_56', `--out-dir=${outDir}`],
      {
        logger: makeQuietLogger(),
        sourceDataOverride: mockSource
      }
    );

    assert.equal(res.exitCode, 0);
    assert.equal(res.manifest.coreTotalCount, 1689);
    assert.equal(res.manifest.missingByLevel.hsk5, 1);
    assert.equal(res.manifest.missingByLevel.hsk6, 1);

    const hsk5Tsv = fs.readFileSync(
      path.join(outDir, 'hsk5-batch-01', 'part-01.tsv'),
      'utf8'
    );
    const hsk6Tsv = fs.readFileSync(
      path.join(outDir, 'hsk6-batch-01', 'part-01.tsv'),
      'utf8'
    );

    assert.equal(hsk5Tsv.includes('学习'), false);
    assert.equal(hsk5Tsv.includes('电脑'), false);
    assert.equal(hsk5Tsv.includes('UNIQUE_ENGLISH_LEAK'), false);
    assert.equal(hsk6Tsv.includes('UNIQUE_ENGLISH_LEAK'), false);
    assert.ok(hsk5Tsv.startsWith('stt\thanzi\ttraditional_ref\tpinyin_ref\tpos_ref\thsk2_level\thsk3_level\n'));
    assert.ok(hsk5Tsv.includes('1\t效率\t效率\txiàolǜ\tn\t5\t4\n'));
    assert.ok(hsk6Tsv.includes('1\t评估\t评估\tpínggū\tn\t6\t6\n'));
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('Kịch bản 4: Exact 500 / 50 Chunking chia đúng 530 từ thành batch-01 (10x50) và batch-02 (1x30)', async () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hanzigo-prep-530-'));
  try {
    const toAlpha = (n) =>
      String(n)
        .split('')
        .map((d) => String.fromCharCode(97 + Number(d)))
        .join('');

    const mock530 = [];
    for (let i = 0; i < 530; i += 1) {
      const ch = String.fromCharCode(0x4e00 + (i % 1500));
      mock530.push(
        makeMockEntry(`词${ch}${i}`, `cí ${toAlpha(i)}`, ['old-5', 'new-5'], ['english meaning'], i + 1)
      );
    }

    const outDir = path.join(tempRoot, 'batches');
    const res = await prepareLexiconBatches(
      ['--scope=hsk5', '--batch-size=500', '--part-size=50', `--out-dir=${outDir}`],
      {
        logger: makeQuietLogger(),
        sourceDataOverride: mock530,
        coreRecordsOverride: []
      }
    );

    assert.equal(res.exitCode, 0);
    assert.equal(res.manifest.missingByLevel.hsk5, 530);

    const hsk5Group = res.manifest.groups.find((g) => g.groupKey === 'hsk5');
    assert.equal(hsk5Group.batchCount, 2);
    assert.equal(hsk5Group.partCount, 11);
    assert.equal(hsk5Group.batches[0].itemCount, 500);
    assert.equal(hsk5Group.batches[0].parts.length, 10);
    assert.equal(hsk5Group.batches[1].itemCount, 30);
    assert.equal(hsk5Group.batches[1].parts.length, 1);

    const part10Lines = fs
      .readFileSync(path.join(outDir, 'hsk5-batch-01', 'part-10.tsv'), 'utf8')
      .trim()
      .split('\n');
    const batch2Part1Lines = fs
      .readFileSync(path.join(outDir, 'hsk5-batch-02', 'part-01.tsv'), 'utf8')
      .trim()
      .split('\n');

    assert.equal(part10Lines.length, 51); // 1 header + 50 rows
    assert.equal(batch2Part1Lines.length, 31); // 1 header + 30 rows
    assert.ok(batch2Part1Lines[1].startsWith('501\t'));
    assert.ok(batch2Part1Lines[30].startsWith('530\t'));
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('Kịch bản 5: JSONL Merge gộp đúng thứ tự part-01..10, khử trùng nội bộ & báo chính xác file/dòng khi lỗi', async () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hanzigo-merge-prep-'));
  try {
    const batchDir = path.join(tempRoot, 'hsk5-batch-01');
    fs.mkdirSync(batchDir, { recursive: true });

    const row1 = {
      hanzi: '效率',
      traditional: '效率',
      pinyin: 'xiàolǜ',
      meaning_vi: 'Hiệu suất làm việc',
      hsk2_level: 5,
      hsk3_level: 4
    };
    const row2 = {
      hanzi: '评估',
      traditional: '評估',
      pinyin: 'pínggū',
      meaning_vi: 'Đánh giá, thẩm định có hệ thống',
      hsk2_level: 5,
      hsk3_level: 6
    };
    const row10 = {
      hanzi: '冗余',
      traditional: '冗餘',
      pinyin: 'rǒngyú',
      meaning_vi: 'Dư thừa, không cần thiết',
      hsk2_level: 5,
      hsk3_level: 7
    };

    // Thêm bản sao row1 vào part-02 để kiểm chứng khử trùng nội bộ
    fs.writeFileSync(path.join(batchDir, 'part-01.jsonl'), `\uFEFF${JSON.stringify(row1)}\n\n`, 'utf8');
    fs.writeFileSync(
      path.join(batchDir, 'part-02.jsonl'),
      `${JSON.stringify(row1)}\n${JSON.stringify(row2)}\n`,
      'utf8'
    );
    fs.writeFileSync(path.join(batchDir, 'part-10.jsonl'), `${JSON.stringify(row10)}\n`, 'utf8');

    const outJsonl = path.join(tempRoot, 'merged.jsonl');
    const mergeRes = await mergeLexiconParts(
      [`--dir=${batchDir}`, `--out=${outJsonl}`],
      { logger: makeQuietLogger() }
    );

    assert.equal(mergeRes.exitCode, 0);
    assert.deepEqual(mergeRes.partFiles, ['part-01.jsonl', 'part-02.jsonl', 'part-10.jsonl']);
    assert.equal(mergeRes.mergedCount, 3);
    assert.equal(mergeRes.duplicateCount, 1);
    assert.equal(mergeRes.blankLineCount, 1);

    const parsed = parseInputContent(fs.readFileSync(outJsonl, 'utf8'), outJsonl);
    const validated = validateLexiconBatch(parsed, {
      defaultSourceTier: 'expansion_verified',
      defaultPublished: true
    });
    assert.equal(validated.summary.validCount, 3);
    assert.equal(validated.summary.rejectedCount, 0);

    // Kiểm tra báo lỗi chính xác file & dòng khi JSON hỏng
    const badDir = path.join(tempRoot, 'bad-batch');
    fs.mkdirSync(badDir, { recursive: true });
    fs.writeFileSync(
      path.join(badDir, 'part-03.jsonl'),
      `${JSON.stringify(row1)}\n{"hanzi": "坏"\n`,
      'utf8'
    );

    const badOut = path.join(tempRoot, 'bad.jsonl');
    const badRes = await mergeLexiconParts(
      [`--dir=${badDir}`, `--out=${badOut}`],
      { logger: makeQuietLogger() }
    );
    assert.equal(badRes.exitCode, 1);
    assert.equal(badRes.syntaxErrors[0].file, 'part-03.jsonl');
    assert.equal(badRes.syntaxErrors[0].line, 2);
    assert.equal(fs.existsSync(badOut), false);
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});
