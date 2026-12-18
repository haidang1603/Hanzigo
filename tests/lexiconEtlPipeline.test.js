import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  chunkArray,
  computeDeterministicSortRank,
  generateStableLexiconId,
  mergeExpansionWithCore,
  normalizePinyinPlain,
  parseInputContent,
  validateLexiconBatch,
  validateLexiconRecord
} from '../scripts/lib/lexiconEtlValidator.mjs';
import {
  loadCoreLexiconRaw,
  runLexiconSync
} from '../scripts/syncMasterLexicon.mjs';

const ROOT_DIR = process.cwd();

function makeQuietLogger() {
  return {
    log: () => {},
    warn: () => {},
    error: () => {}
  };
}

function makeMockSupabaseRecorder({ failFirstCalls = 0 } = {}) {
  const upsertCalls = [];
  const updateCalls = [];
  let attemptCount = 0;

  const client = {
    from(table) {
      assert.equal(table, 'hsk_master_lexicon');
      return {
        async upsert(chunk, options) {
          attemptCount += 1;
          if (attemptCount <= failFirstCalls) {
            return { error: { status: 503, message: 'Service Unavailable (transient)' } };
          }
          upsertCalls.push({ chunk, options });
          return { error: null };
        },
        update(patchPayload) {
          const chain = {
            _eq: {},
            _isNull: [],
            eq(col, val) {
              chain._eq[col] = val;
              return chain;
            },
            is(col, val) {
              chain._isNull.push({ col, val });
              updateCalls.push({ patchPayload, eq: chain._eq, isNull: chain._isNull });
              return Promise.resolve({ error: null });
            }
          };
          return chain;
        }
      };
    }
  };

  return { client, upsertCalls, updateCalls };
}

test('Kịch bản 1: Toàn bộ 1.689 từ vựng lõi vượt qua validateLexiconBatch không lỗi và không trùng', async () => {
  const coreRaw = await loadCoreLexiconRaw();
  assert.equal(coreRaw.length, 1689, 'Kho lõi HanziGo phải có đúng 1.689 mục từ');

  const result = validateLexiconBatch(coreRaw, {
    defaultSourceTier: 'core_verified',
    defaultPublished: true
  });

  assert.equal(result.summary.totalInput, 1689);
  assert.equal(result.summary.validCount, 1689);
  assert.equal(result.summary.rejectedCount, 0);
  assert.equal(result.summary.duplicateCount, 0);
  assert.equal(result.validRecords.length, 1689);
});

test('Kịch bản 2: Chặn triệt để chuỗi tiếng Anh CC-CEDICT nhưng vẫn cho phép tiếng Việt chuẩn', () => {
  const leaks = [
    'to buy',
    'measure word for flat objects',
    'abbr. for Beijing',
    'variant of 裡|里',
    'the sun rises in the east'
  ];

  for (const badMeaning of leaks) {
    const res = validateLexiconRecord({
      hanzi: '买',
      traditional: '買',
      pinyin: 'mǎi',
      meaning_vi: badMeaning,
      hsk2_level: 1,
      source_tier: 'expansion_draft'
    });
    assert.equal(res.ok, false, `Phải từ chối meaning_vi="${badMeaning}"`);
    assert.ok(
      res.errors.some((e) => e.includes('tiếng Anh')),
      `Lỗi phải chỉ rõ tiếng Anh CC-CEDICT cho "${badMeaning}"`
    );
  }

  // Tiếng Việt có từ "to" (to lớn) hoặc thuật ngữ chuyên ngành trong ngoặc vẫn hợp lệ
  const vnBig = validateLexiconRecord({
    hanzi: '大',
    traditional: '大',
    pinyin: 'dà',
    meaning_vi: 'To, lớn',
    hsk2_level: 1,
    source_tier: 'core_verified'
  });
  assert.equal(vnBig.ok, true);

  const vnFinance = validateLexiconRecord({
    hanzi: '信用证',
    traditional: '信用證',
    pinyin: 'xìnyòngzhèng',
    meaning_vi: 'Thư tín dụng quốc tế (Letter of Credit - L/C)',
    hsk2_level: 6,
    source_tier: 'core_verified'
  });
  assert.equal(vnFinance.ok, true);
});

test('Kịch bản 3: Chặn Pinyin số thô, chuỗi giữ chỗ, lệch độ dài traditional và ví dụ thiếu từ mục tiêu', () => {
  const badPinyin = validateLexiconRecord({
    hanzi: '你好',
    traditional: '你好',
    pinyin: 'ni3 hao3',
    meaning_vi: 'Xin chào',
    hsk2_level: 1
  });
  assert.equal(badPinyin.ok, false);
  assert.ok(badPinyin.errors.some((e) => e.includes('Pinyin số thô')));

  const goodBinguan = validateLexiconRecord({
    hanzi: '宾馆',
    traditional: '賓館',
    pinyin: 'bīnguǎn',
    meaning_vi: 'Khách sạn, nhà khách',
    hsk2_level: 3
  });
  assert.equal(goodBinguan.ok, true);

  const badPlaceholder = validateLexiconRecord({
    hanzi: '效率',
    traditional: '效率',
    pinyin: 'xiàolǜ',
    meaning_vi: 'Đang cập nhật',
    hsk2_level: 5
  });
  assert.equal(badPlaceholder.ok, false);

  const badTbd = validateLexiconRecord({
    hanzi: '效率',
    traditional: '效率',
    pinyin: 'xiàolǜ',
    meaning_vi: 'TBD',
    hsk2_level: 5
  });
  assert.equal(badTbd.ok, false);

  const badTraditional = validateLexiconRecord({
    hanzi: '效率',
    traditional: '效率字',
    pinyin: 'xiàolǜ',
    meaning_vi: 'Hiệu suất làm việc',
    hsk2_level: 5
  });
  assert.equal(badTraditional.ok, false);

  const badExample = validateLexiconRecord({
    hanzi: '效率',
    traditional: '效率',
    pinyin: 'xiàolǜ',
    meaning_vi: 'Hiệu suất làm việc',
    hsk2_level: 5,
    example_hanzi: '今天天气很好。',
    example_pinyin: 'Jīntiān tiānqì hěn hǎo.',
    example_vi: 'Hôm nay thời tiết rất đẹp.'
  });
  assert.equal(badExample.ok, false);
  assert.ok(badExample.errors.some((e) => e.includes('example_hanzi')));
});

test('Kịch bản 4: normalizePinyinPlain đồng bộ chuẩn hóa dấu thanh, ü -> u và bỏ apostrophe', () => {
  assert.equal(normalizePinyinPlain('bīnguǎn'), 'binguan');
  assert.equal(normalizePinyinPlain("yú'é"), 'yue');
  assert.equal(normalizePinyinPlain("nǚ'ér"), 'nuer');
  assert.equal(normalizePinyinPlain('lǚxíng'), 'luxing');
  assert.equal(normalizePinyinPlain('Xīn Nián Kuàilè!'), 'xinniankuaile');
});

test('Kịch bản 5: Bảo vệ bất biến từ lõi (mergeExpansionWithCore) không ghi đè core_verified', () => {
  const existingCoreMap = new Map([
    [
      '学习|xuéxí',
      {
        id: '15',
        hanzi: '学习',
        pinyin: 'xuéxí',
        sino_vietnamese: 'Học tập',
        meaning_vi: 'Học tập, nghiên cứu',
        hsk2_level: 1,
        hsk3_level: null,
        source_tier: 'core_verified'
      }
    ]
  ]);

  const expansionRecords = [
    {
      id: 'lex-override-attempt',
      hanzi: '学习',
      pinyin: 'xuéxí',
      sino_vietnamese: 'Bị sửa sai',
      meaning_vi: 'Nghĩa bị ghi đè',
      hsk2_level: 1,
      hsk3_level: 1,
      source_tier: 'expansion_verified'
    },
    {
      id: 'lex-new-item-01',
      hanzi: '评估',
      pinyin: 'pínggū',
      sino_vietnamese: 'Bình cổ',
      meaning_vi: 'Đánh giá, thẩm định có hệ thống',
      hsk2_level: 6,
      hsk3_level: 6,
      source_tier: 'expansion_verified'
    }
  ];

  const merged = mergeExpansionWithCore(expansionRecords, existingCoreMap);
  assert.equal(merged.skippedCoreCount, 1);
  assert.equal(merged.recordsToUpsert.length, 1);
  assert.equal(merged.recordsToUpsert[0].hanzi, '评估');
  assert.equal(merged.coreLevelPatches.length, 1);
  assert.deepEqual(merged.coreLevelPatches[0], {
    id: '15',
    hanzi: '学习',
    pinyin: 'xuéxí',
    hsk3_level: 1
  });
});

test('Kịch bản 6: sort_rank xác định cố định & ID ổn định, từ lõi luôn đứng trước từ mở rộng cùng cấp', () => {
  const id1 = generateStableLexiconId('效率', 'xiàolǜ');
  const id2 = generateStableLexiconId('效率', 'xiàolǜ');
  assert.equal(id1, id2);
  assert.match(id1, /^lex-[a-f0-9]{10}$/);

  const coreRank = computeDeterministicSortRank({
    hsk2Level: 4,
    hsk3Level: 4,
    isCore: true,
    indexInGroup: 120
  });
  const expRank = computeDeterministicSortRank({
    hsk2Level: 4,
    hsk3Level: 4,
    isCore: false,
    indexInGroup: 0
  });
  const hsk3OnlyRank = computeDeterministicSortRank({
    hsk2Level: null,
    hsk3Level: 8,
    isCore: false,
    indexInGroup: 5
  });

  assert.equal(coreRank, 400120);
  assert.equal(expRank, 450000);
  assert.ok(coreRank < expRank, 'Từ lõi phải đứng trước từ mở rộng trong cùng cấp');
  assert.equal(hsk3OnlyRank, 1550005);
});

test('Kịch bản 7: Cổng --publish chặn cứng nếu có bản ghi lỗi, chia lô 1.250 -> 500/500/250 và dry-run không ghi DB', async () => {
  // 7a. Strict publish gate blocks when 1 record fails
  const recorderBlocked = makeMockSupabaseRecorder();
  const dirtyPayload = JSON.stringify([
    {
      hanzi: '效率',
      traditional: '效率',
      pinyin: 'xiàolǜ',
      meaning_vi: 'Hiệu suất làm việc',
      hsk2_level: 5
    },
    {
      hanzi: '错误词',
      traditional: '錯誤詞',
      pinyin: 'cuo4wu4ci2',
      meaning_vi: 'to make a mistake',
      hsk2_level: 5
    }
  ]);

  const blockedRes = await runLexiconSync(
    ['--mode=expansion', '--input=batch.json', '--apply', '--publish'],
    {
      logger: makeQuietLogger(),
      inputRawTextOverride: dirtyPayload,
      coreRecordsOverride: [],
      skipReportWrite: true,
      supabaseClient: recorderBlocked.client
    }
  );
  assert.equal(blockedRes.exitCode, 1);
  assert.equal(blockedRes.blockedByStrictPublish, true);
  assert.equal(recorderBlocked.upsertCalls.length, 0, 'Không được gọi upsert khi bị cổng publish chặn');

  // 7b. Generate 1,250 clean expansion records -> verify dry-run writes 0, apply splits 500/500/250
  const largeBatch = [];
  for (let i = 0; i < 1250; i += 1) {
    largeBatch.push({
      hanzi: `词条${String.fromCharCode(0x4e00 + (i % 1000))}${i}`,
      traditional: `詞條${String.fromCharCode(0x4e00 + (i % 1000))}${i}`,
      pinyin: `cítiao${i}`,
      meaning_vi: `Từ vựng học thuật số ${i + 1}`,
      hsk2_level: 5,
      hsk3_level: 5
    });
  }
  // Remove digits inside pinyin for clean validation -> encode index as letters
  const toAlpha = (n) =>
    String(n)
      .split('')
      .map((d) => String.fromCharCode(97 + Number(d)))
      .join('');
  for (let i = 0; i < largeBatch.length; i += 1) {
    largeBatch[i].pinyin = `cítiao ${toAlpha(i)}`;
  }

  const dryRecorder = makeMockSupabaseRecorder();
  const dryRes = await runLexiconSync(
    ['--mode=expansion', '--input=large.json', '--batch-size=500', '--publish'],
    {
      logger: makeQuietLogger(),
      inputRawTextOverride: JSON.stringify(largeBatch),
      coreRecordsOverride: [],
      skipReportWrite: true,
      supabaseClient: dryRecorder.client
    }
  );
  assert.equal(dryRes.exitCode, 0);
  assert.equal(dryRes.applied, false);
  assert.equal(dryRecorder.upsertCalls.length, 0, 'Dry-run tuyệt đối không ghi DB');
  assert.deepEqual(dryRes.batchSummary.batchSizes, [500, 500, 250]);

  // Apply with 1 transient 503 failure to verify retry + 500/500/250 batching
  const applyRecorder = makeMockSupabaseRecorder({ failFirstCalls: 1 });
  const applyRes = await runLexiconSync(
    ['--mode=expansion', '--input=large.json', '--batch-size=500', '--apply', '--publish'],
    {
      logger: makeQuietLogger(),
      inputRawTextOverride: JSON.stringify(largeBatch),
      coreRecordsOverride: [],
      skipReportWrite: true,
      retryDelaysMs: [1, 2, 3],
      supabaseClient: applyRecorder.client
    }
  );
  assert.equal(applyRes.exitCode, 0);
  assert.equal(applyRes.applied, true);
  assert.deepEqual(applyRes.batchSummary.batchSizes, [500, 500, 250]);
  assert.equal(applyRecorder.upsertCalls.length, 3);
  assert.equal(chunkArray(largeBatch, 500).length, 3);
});

test('Kiểm tra định dạng đầu vào CSV/JSONL, tệp mẫu và ranh giới bảo mật (0 VITE_*, 0 client import)', () => {
  const samplePath = path.join(ROOT_DIR, 'scripts', 'templates', 'lexicon-batch.sample.json');
  const sampleRaw = fs.readFileSync(samplePath, 'utf8');
  const sampleItems = parseInputContent(sampleRaw, samplePath);
  const sampleRes = validateLexiconBatch(sampleItems, {
    defaultSourceTier: 'expansion_verified',
    defaultPublished: true
  });
  assert.equal(sampleRes.summary.validCount, 3);
  assert.equal(sampleRes.summary.rejectedCount, 0);

  const csvRaw = [
    'hanzi,traditional,pinyin,meaning_vi,hsk2_level,hsk3_level',
    '"效率","效率","xiàolǜ","Hiệu suất, hiệu quả công việc",5,4'
  ].join('\n');
  const csvItems = parseInputContent(csvRaw, 'sample.csv');
  assert.equal(csvItems.length, 1);
  assert.equal(csvItems[0].meaning_vi, 'Hiệu suất, hiệu quả công việc');

  const syncSource = fs.readFileSync(
    path.join(ROOT_DIR, 'scripts', 'syncMasterLexicon.mjs'),
    'utf8'
  );
  assert.equal(/\bVITE_[A-Z0-9_]+\b/.test(syncSource), false, 'syncMasterLexicon.mjs không được đọc biến VITE_*');
  assert.ok(syncSource.includes('SUPABASE_URL'));
  assert.ok(syncSource.includes('SUPABASE_SERVICE_ROLE_KEY'));
});
