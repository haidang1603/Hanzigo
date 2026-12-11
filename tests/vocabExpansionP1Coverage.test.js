import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { VOCABULARY_LIST, TOPIC_FILTERS } from '../src/data/chineseData.js';
import {
  VOCAB_EXPANSION_METADATA,
  loadVocabExpansionPack,
  loadAllVocabUpTo,
  getLoadedExpansionVocab,
  getVocabCatalogStats,
} from '../src/data/vocab/vocabPackLoader.js';
import {
  ALL_180_LESSONS,
  buildSynthesizedLessonDetail,
  computeStageHskComparison,
} from '../src/features/curriculum/lessonContentSynthesizer.js';
import { lookupUnifiedChineseWord } from '../src/services/unifiedLookupService.js';
import { fetchHsk30FlashcardBatch } from '../src/services/hsk30FlashcardDeckService.js';
import { classifyMeaningQuality, NUMBERED_PINYIN_RE } from '../scripts/auditVocabularyVietnamese.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const RAW_ENGLISH_TERMS = /\b(win-win|job offer|quotation|counter-offer|checks and balances|bấm like)\b/i;

test('1. HSK 1-3 cumulative coverage reaches >= 600 words with zero duplicate IDs or Hanzi and cached lazy loading', async () => {
  const p1 = loadVocabExpansionPack(3);
  const p2 = loadVocabExpansionPack(3);
  assert.equal(p1, p2, 'Repeated loadVocabExpansionPack(3) must return cached Promise');

  const pack = await p1;
  assert.equal(pack.length, 187, `Expected 187 missing HSK 3 words in expansion pack, got ${pack.length}`);
  assert.equal(VOCAB_EXPANSION_METADATA[3].count, 187);

  const coreHanzi = new Set(VOCABULARY_LIST.map((v) => v.hanzi));
  const coreIds = new Set(VOCABULARY_LIST.map((v) => String(v.id)));
  const expHanzi = new Set();
  const expIds = new Set();

  for (const item of pack) {
    assert.equal(coreHanzi.has(item.hanzi), false, `Overlap with core VOCABULARY_LIST: ${item.hanzi}`);
    assert.equal(expHanzi.has(item.hanzi), false, `Duplicate hanzi in expansion pack: ${item.hanzi}`);
    assert.equal(coreIds.has(String(item.id)), false, `ID collision with core list: ${item.id}`);
    assert.equal(expIds.has(String(item.id)), false, `Duplicate ID in expansion pack: ${item.id}`);
    expHanzi.add(item.hanzi);
    expIds.add(String(item.id));
  }

  const hsk123Core = VOCABULARY_LIST.filter((v) =>
    ['HSK 1', 'HSK 2', 'HSK 3'].includes(String(v.level || ''))
  );
  const cumulativeHsk13 = hsk123Core.length + pack.length;
  assert.ok(cumulativeHsk13 >= 600, `Expected cumulative HSK 1-3 >= 600, got ${cumulativeHsk13}`);
  assert.equal(getLoadedExpansionVocab().length, 187);
});

test('2. 100% quality audit: all 187 HSK 3 expansion words have valid schema, tone-marked Pinyin, clean Vietnamese & examples', async () => {
  const pack = await loadVocabExpansionPack(3);
  const allowedTopics = new Set(TOPIC_FILTERS.filter((t) => t !== 'Tất cả'));

  for (const item of pack) {
    assert.match(item.id, /^v-hsk3-exp-\d{3}$/, `Invalid expansion ID: ${item.id}`);
    assert.equal(item.level, 3, `Expected numeric level 3 on ${item.hanzi}`);
    assert.equal(item.examSystem, 'both', `Expected examSystem 'both' on ${item.hanzi}`);
    assert.ok(item.sinoVietnamese && item.sinoVietnamese.trim(), `Missing sinoVietnamese on ${item.hanzi}`);
    assert.ok(allowedTopics.has(item.topic), `Invalid topic "${item.topic}" on ${item.hanzi}`);

    assert.ok(item.pinyin && item.pinyin.trim(), `Missing pinyin on ${item.hanzi}`);
    assert.equal(NUMBERED_PINYIN_RE.test(item.pinyin), false, `Numbered pinyin on ${item.hanzi}: ${item.pinyin}`);

    assert.equal(classifyMeaningQuality(item.meaningVi), 'ok', `Bad meaningVi on ${item.hanzi}: ${item.meaningVi}`);
    assert.equal(RAW_ENGLISH_TERMS.test(item.meaningVi), false, `English term leak on ${item.hanzi}: ${item.meaningVi}`);
    assert.equal(/đang cập nhật/i.test(item.meaningVi), false, `Placeholder meaning on ${item.hanzi}`);

    assert.ok(item.exampleHanzi && item.exampleHanzi.includes(item.hanzi), `Example missing target ${item.hanzi}: ${item.exampleHanzi}`);
    assert.ok(item.examplePinyin && !NUMBERED_PINYIN_RE.test(item.examplePinyin), `Bad examplePinyin on ${item.hanzi}`);
    assert.equal(classifyMeaningQuality(item.exampleVi), 'ok', `Bad exampleVi on ${item.hanzi}: ${item.exampleVi}`);
  }
});

test('3. All 20 HSK 3 lessons (l-301..l-320) reach >= 12 words/lesson with 100% SRS/lookup linkage', async () => {
  const pack = await loadVocabExpansionPack(3);
  const hsk3Lessons = ALL_180_LESSONS.filter((l) => l.level === 3);
  assert.equal(hsk3Lessons.length, 20, 'Must have exactly 20 HSK 3 lessons');

  const coveredExpansionWords = new Set();
  for (const lesson of hsk3Lessons) {
    const detail = buildSynthesizedLessonDetail(lesson.id, [], null, null, pack);
    assert.ok(
      detail.vocabularyList.length >= 12,
      `Lesson ${lesson.stringId} only has ${detail.vocabularyList.length} words (< 12)`
    );
    assert.ok(detail.coreVocabCount >= 6, `Lesson ${lesson.stringId} core vocab < 6`);
    assert.ok(detail.extensionVocabCount >= 8, `Lesson ${lesson.stringId} extension vocab < 8`);

    for (const v of detail.vocabularyList) {
      if (v.isExtension) coveredExpansionWords.add(v.simplified);
      const lookup = lookupUnifiedChineseWord(v.simplified);
      assert.equal(lookup.found, true, `lookupUnifiedChineseWord failed for ${v.simplified}`);
      assert.ok(lookup.meaningVi && !/đang cập nhật/i.test(lookup.meaningVi), `Invalid lookup meaning for ${v.simplified}`);
    }
  }

  assert.equal(coveredExpansionWords.size, 187, 'All 187 expansion words must be assigned across l-301..l-320');
});

test('4. RoadmapPage dynamic HSK 3 readiness reaches >= 100% HSK 2.0 and preserves lazy chunk isolation', () => {
  const stats = getVocabCatalogStats(VOCABULARY_LIST);
  assert.ok(stats.cumulativeByLevel[3] >= 600, `Expected cumulative HSK 1-3 >= 600, got ${stats.cumulativeByLevel[3]}`);
  assert.equal(stats.expansionTotal, 187 + 480);

  const cmp3 = computeStageHskComparison(3, VOCABULARY_LIST);
  assert.ok(cmp3.hsk20Pct >= 100, `Expected HSK 3 HSK 2.0 pct >= 100%, got ${cmp3.hsk20Pct}%`);
  assert.match(cmp3.summaryLabel, /Đủ chuẩn HSK 3 \(2\.0: 600 từ\)/);

  const chineseDataSrc = fs.readFileSync(path.join(ROOT, 'src/data/chineseData.js'), 'utf8');
  const roadmapSrc = fs.readFileSync(path.join(ROOT, 'src/pages/RoadmapPage.jsx'), 'utf8');
  assert.equal(/hsk3ExpansionPack/.test(chineseDataSrc), false, 'chineseData.js must NOT import hsk3ExpansionPack.js');
  assert.equal(/hsk3ExpansionPack/.test(roadmapSrc), false, 'RoadmapPage.jsx must NOT import hsk3ExpansionPack.js');
});

test('5. Flashcard batch & Supabase sync integrate lazy expansion packs cleanly', async () => {
  const loaded = await loadAllVocabUpTo(3);
  assert.equal(loaded.length, 187);

  const hsk3Batch = await fetchHsk30FlashcardBatch({ hskBand: 'HSK 3', page: 1, pageSize: 100 });
  assert.ok(hsk3Batch.totalCount >= 336, `Expected HSK 3 flashcard total >= 336, got ${hsk3Batch.totalCount}`);

  const syncSrc = fs.readFileSync(path.join(ROOT, 'scripts/syncSupabaseMaster.js'), 'utf8');
  assert.match(syncSrc, /loadAllVocabUpTo/);
});

test('6. HSK 1-4 cumulative coverage reaches >= 1,200 words (480 unique Part A+B entries, zero overlap, cached lazy Promise)', async () => {
  const p1 = loadVocabExpansionPack(4);
  const p2 = loadVocabExpansionPack(4);
  assert.equal(p1, p2, 'Repeated loadVocabExpansionPack(4) must return cached Promise');

  const pack4 = await p1;
  assert.equal(pack4.length, 480, `Expected 480 missing HSK 4 words in expansion pack, got ${pack4.length}`);
  assert.equal(VOCAB_EXPANSION_METADATA[4].count, 480);
  assert.equal(VOCAB_EXPANSION_METADATA[4].available, true);

  const pack3 = await loadVocabExpansionPack(3);
  const existingHanzi = new Set([...VOCABULARY_LIST, ...pack3].map((v) => v.hanzi));
  const existingIds = new Set([...VOCABULARY_LIST, ...pack3].map((v) => String(v.id)));
  const exp4Hanzi = new Set();
  const exp4Ids = new Set();

  for (const item of pack4) {
    assert.equal(existingHanzi.has(item.hanzi), false, `Overlap with core+HSK3: ${item.hanzi}`);
    assert.equal(exp4Hanzi.has(item.hanzi), false, `Duplicate hanzi in HSK 4 pack: ${item.hanzi}`);
    assert.equal(existingIds.has(String(item.id)), false, `ID collision with core+HSK3: ${item.id}`);
    assert.equal(exp4Ids.has(String(item.id)), false, `Duplicate ID in HSK 4 pack: ${item.id}`);
    exp4Hanzi.add(item.hanzi);
    exp4Ids.add(String(item.id));
  }

  for (const requiredSynonym of [
    '适合',
    '合适',
    '到底',
    '本来',
    '原来',
    '偶然',
    '严肃',
    '确实',
    '实在',
    '似乎',
    '好像',
    '也许',
    '及时',
  ]) {
    assert.equal(exp4Hanzi.has(requiredSynonym), true, `Missing required HSK 4 near-synonym: ${requiredSynonym}`);
  }

  const hsk1234Core = VOCABULARY_LIST.filter((v) =>
    ['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4'].includes(String(v.level || ''))
  );
  const cumulativeHsk14 = hsk1234Core.length + pack3.length + pack4.length;
  assert.ok(cumulativeHsk14 >= 1200, `Expected cumulative HSK 1-4 >= 1,200, got ${cumulativeHsk14}`);
});

test('7. 100% quality audit: all 480 HSK 4 Part A+B words have valid schema, tone-marked Pinyin, clean Vietnamese & examples', async () => {
  const pack4 = await loadVocabExpansionPack(4);
  const allowedTopics = new Set(TOPIC_FILTERS.filter((t) => t !== 'Tất cả'));

  for (const item of pack4) {
    assert.match(item.id, /^v-hsk4-exp-\d{3}$/, `Invalid HSK 4 expansion ID: ${item.id}`);
    assert.equal(item.level, 4, `Expected numeric level 4 on ${item.hanzi}`);
    assert.equal(item.examSystem, 'both', `Expected examSystem 'both' on ${item.hanzi}`);
    assert.ok(item.sinoVietnamese && item.sinoVietnamese.trim(), `Missing sinoVietnamese on ${item.hanzi}`);
    assert.ok(allowedTopics.has(item.topic), `Invalid topic "${item.topic}" on ${item.hanzi}`);

    assert.ok(item.pinyin && item.pinyin.trim(), `Missing pinyin on ${item.hanzi}`);
    assert.equal(NUMBERED_PINYIN_RE.test(item.pinyin), false, `Numbered pinyin on ${item.hanzi}: ${item.pinyin}`);
    assert.equal(/[?]|->/.test(`${item.pinyin}|${item.hanzi}|${item.meaningVi}`), false, `Draft marker on ${item.hanzi}`);

    assert.equal(classifyMeaningQuality(item.meaningVi), 'ok', `Bad meaningVi on ${item.hanzi}: ${item.meaningVi}`);
    assert.equal(RAW_ENGLISH_TERMS.test(item.meaningVi), false, `English term leak on ${item.hanzi}: ${item.meaningVi}`);
    assert.equal(/đang cập nhật/i.test(item.meaningVi), false, `Placeholder meaning on ${item.hanzi}`);

    assert.ok(item.exampleHanzi && item.exampleHanzi.includes(item.hanzi), `Example missing target ${item.hanzi}: ${item.exampleHanzi}`);
    assert.ok(item.examplePinyin && !NUMBERED_PINYIN_RE.test(item.examplePinyin), `Bad examplePinyin on ${item.hanzi}`);
    assert.equal(classifyMeaningQuality(item.exampleVi), 'ok', `Bad exampleVi on ${item.hanzi}: ${item.exampleVi}`);
  }
});

test('8. All 20 HSK 4 lessons (l-401..l-420) promote 12 core + 18 expansion words with 100% SRS/lookup linkage', async () => {
  const pack4 = await loadVocabExpansionPack(4);
  const hsk4Lessons = ALL_180_LESSONS.filter((l) => l.level === 4);
  assert.equal(hsk4Lessons.length, 20, 'Must have exactly 20 HSK 4 lessons');

  const coveredExpansionWords = new Set();
  for (const lesson of hsk4Lessons) {
    const detail = buildSynthesizedLessonDetail(lesson.id, [], null, null, pack4);
    assert.ok(
      detail.coreVocabCount >= 10 && detail.coreVocabCount <= 12,
      `Lesson ${lesson.stringId} core vocab ${detail.coreVocabCount} outside 10-12`
    );
    assert.ok(
      detail.extensionVocabCount >= 12 && detail.extensionVocabCount <= 18,
      `Lesson ${lesson.stringId} extension vocab ${detail.extensionVocabCount} outside 12-18`
    );
    assert.ok(
      detail.vocabularyList.length >= 24 && detail.vocabularyList.length <= 32,
      `Lesson ${lesson.stringId} total vocab ${detail.vocabularyList.length} unexpected`
    );

    for (const v of detail.vocabularyList) {
      if ((lesson.expansionVocabWords || []).includes(v.simplified)) {
        coveredExpansionWords.add(v.simplified);
      }
      const lookup = lookupUnifiedChineseWord(v.simplified);
      assert.equal(lookup.found, true, `lookupUnifiedChineseWord failed for ${v.simplified}`);
      assert.ok(lookup.meaningVi && !/đang cập nhật/i.test(lookup.meaningVi), `Invalid lookup meaning for ${v.simplified}`);
    }
  }

  assert.equal(coveredExpansionWords.size, 480, 'All 480 HSK 4 expansion words must be assigned across l-401..l-420');
});

test('9. RoadmapPage dynamic HSK 4 readiness reaches >= 100% HSK 2.0 (1,200) and keeps lazy Part A+B chunks isolated', async () => {
  const stats = getVocabCatalogStats(VOCABULARY_LIST);
  assert.ok(stats.cumulativeByLevel[4] >= 1200, `Expected cumulative HSK 1-4 >= 1,200, got ${stats.cumulativeByLevel[4]}`);
  assert.equal(stats.byLevel[4], 596);

  const cmp4 = computeStageHskComparison(4, VOCABULARY_LIST);
  assert.ok(cmp4.hsk20Pct >= 100, `Expected HSK 4 HSK 2.0 pct >= 100%, got ${cmp4.hsk20Pct}%`);
  assert.equal(cmp4.hsk30Target, 3245);
  assert.match(cmp4.summaryLabel, /Đủ chuẩn HSK 4 \(2\.0: 1\.200 từ\)/);

  const chineseDataSrc = fs.readFileSync(path.join(ROOT, 'src/data/chineseData.js'), 'utf8');
  const roadmapSrc = fs.readFileSync(path.join(ROOT, 'src/pages/RoadmapPage.jsx'), 'utf8');
  assert.equal(/hsk4ExpansionPart[AB]/.test(chineseDataSrc), false, 'chineseData.js must NOT import hsk4ExpansionPartA/B');
  assert.equal(/hsk4ExpansionPart[AB]/.test(roadmapSrc), false, 'RoadmapPage.jsx must NOT import hsk4ExpansionPartA/B');

  const allLoaded = await loadAllVocabUpTo(4);
  assert.equal(allLoaded.length, 187 + 480);

  const hsk4Batch = await fetchHsk30FlashcardBatch({ hskBand: 'HSK 4', page: 1, pageSize: 100 });
  assert.ok(hsk4Batch.totalCount >= 596, `Expected HSK 4 flashcard total >= 596, got ${hsk4Batch.totalCount}`);
});
