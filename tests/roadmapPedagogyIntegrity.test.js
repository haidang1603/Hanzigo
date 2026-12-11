import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ALL_180_LESSONS,
  buildSynthesizedLessonDetail,
  loadCuratedCurriculumLesson,
  computeStageHskComparison,
} from '../src/features/curriculum/lessonContentSynthesizer.js';
import { VOCABULARY_LIST } from '../src/data/chineseData.js';
import { lookupUnifiedChineseWord } from '../src/services/unifiedLookupService.js';
import { HSK_2_0_BLUEPRINTS, HSK_3_0_BLUEPRINTS } from '../src/data/hskExamBlueprints.js';
import { classifyMeaningQuality, NUMBERED_PINYIN_RE } from '../scripts/auditVocabularyVietnamese.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const FORBIDDEN_BOILERPLATE = ['深入研讨', '正式语境', '重点关注', '醍醐灌顶'];

test('1. Zero Level-Skip Boilerplate: Lessons 1-80 (HSK 1-4) & curated samples avoid HSK 7 templates and keep HSK 1-2 concise', async () => {
  for (let i = 1; i <= 80; i++) {
    const detail = buildSynthesizedLessonDetail(i);
    assert.ok(detail.dialogueLines?.length >= 2, `Lesson ${i} must have dialogueLines`);

    const serializedDialogue = JSON.stringify(detail.dialogueLines);
    const serializedQuiz = JSON.stringify(detail.masteryQuizzes || []);
    for (const phrase of FORBIDDEN_BOILERPLATE) {
      assert.equal(
        serializedDialogue.includes(phrase),
        false,
        `Lesson ${i} dialogue contains forbidden boilerplate "${phrase}"`
      );
      assert.equal(
        serializedQuiz.includes(phrase),
        false,
        `Lesson ${i} quizzes contain forbidden boilerplate "${phrase}"`
      );
    }

    if (detail.levelNum <= 2) {
      for (const line of detail.dialogueLines) {
        assert.ok(
          String(line.zh || '').length <= 42,
          `HSK ${detail.levelNum} Lesson ${i} line too long (${line.zh?.length} chars): ${line.zh}`
        );
        assert.ok(line.pinyin && !NUMBERED_PINYIN_RE.test(line.pinyin), `Invalid pinyin in Lesson ${i}: ${line.pinyin}`);
        assert.ok(line.vi && !/đang cập nhật/i.test(line.vi), `Invalid vi in Lesson ${i}: ${line.vi}`);
      }
    }
  }

  for (const curatedId of [1, 5, 21, 41, 61]) {
    const curated = await loadCuratedCurriculumLesson(curatedId);
    assert.ok(curated, `Curated lesson ${curatedId} should lazy-load cleanly`);
    const detail = buildSynthesizedLessonDetail(curatedId, [], null, curated);
    const blob = JSON.stringify({ d: detail.dialogueLines, q: detail.masteryQuizzes });
    for (const phrase of FORBIDDEN_BOILERPLATE) {
      assert.equal(blob.includes(phrase), false, `Curated lesson ${curatedId} leaked "${phrase}"`);
    }
  }
});

test('2. Quiz Diversity & Quality: 180 lessons rotate multiple patterns, balance A/B/C/D correctIndex, and avoid placeholders', () => {
  const slotCounts = [0, 0, 0, 0];
  let oldTemplateCount = 0;

  for (let i = 1; i <= 180; i++) {
    const detail = buildSynthesizedLessonDetail(i);
    const quizzes = detail.masteryQuizzes || [];
    assert.ok(quizzes.length >= 2, `Lesson ${i} must have at least 2 quizzes`);

    if (/^Từ\/Thuật ngữ trọng tâm .* có nghĩa chính xác là gì\?$/.test(quizzes[0]?.prompt || '')) {
      oldTemplateCount += 1;
    }

    for (const q of quizzes) {
      if (q.type === 'reorder') {
        assert.ok(Array.isArray(q.shuffledTokens) && q.shuffledTokens.length >= 2, `Lesson ${i} reorder quiz missing tokens`);
        assert.ok(q.correctAnswer, `Lesson ${i} reorder quiz missing correctAnswer`);
        const reorderBlob = `${q.prompt} ${q.shuffledTokens.join(' ')} ${q.explanation || ''}`.replace(/\bHSK[1-9]/gi, '');
        assert.equal(NUMBERED_PINYIN_RE.test(reorderBlob), false, `Numbered pinyin in Lesson ${i} reorder quiz: ${reorderBlob}`);
        assert.equal(/đang cập nhật/i.test(reorderBlob), false, `Placeholder text in Lesson ${i} reorder quiz`);
        continue;
      }

      assert.ok(Array.isArray(q.options) && q.options.length === 4, `Lesson ${i} quiz ${q.id} must have 4 options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3, `Lesson ${i} quiz ${q.id} invalid correctIndex`);
      slotCounts[q.correctIndex] += 1;

      const textBlob = `${q.prompt} ${q.options.join(' ')} ${q.explanation || ''}`
        .replace(/\bHSK\s*[1-9]\b/gi, '')
        .replace(/\bG[1-9]-[A-Z0-9-]+\b/g, '');
      assert.equal(NUMBERED_PINYIN_RE.test(textBlob), false, `Numbered pinyin in Lesson ${i} quiz: ${textBlob}`);
      assert.equal(/đang cập nhật/i.test(textBlob), false, `Placeholder text in Lesson ${i} quiz`);
    }
  }

  assert.ok(oldTemplateCount < 20, `Old boilerplate question 1 repeated ${oldTemplateCount} times`);
  for (let slot = 0; slot < 4; slot++) {
    assert.ok(slotCounts[slot] >= 30, `Answer slot ${slot} underrepresented: ${JSON.stringify(slotCounts)}`);
  }
});

test('3. 100% Roadmap <-> VOCABULARY_LIST / SRS & lookupUnifiedChineseWord coverage across all 180 lessons', () => {
  const vocabByHanzi = new Map(VOCABULARY_LIST.map((v) => [v.hanzi, v]));
  assert.equal(vocabByHanzi.size, VOCABULARY_LIST.length, 'VOCABULARY_LIST must contain unique hanzi');
  assert.equal(VOCABULARY_LIST.length, 1022);

  const missingInVocab = [];
  const missingInLookup = [];

  for (const lesson of ALL_180_LESSONS) {
    for (const word of lesson.keyVocab || []) {
      const entry = vocabByHanzi.get(word);
      if (!entry) {
        missingInVocab.push(`${lesson.stringId || lesson.id}:${word}`);
        continue;
      }
      assert.equal(
        NUMBERED_PINYIN_RE.test(entry.pinyin || ''),
        false,
        `Numbered pinyin on ${word}: ${entry.pinyin}`
      );
      assert.equal(
        classifyMeaningQuality(entry.meaning),
        'ok',
        `Meaning quality check failed on ${word}: ${entry.meaning}`
      );

      const lookup = lookupUnifiedChineseWord(word);
      if (!lookup?.found || !lookup?.meaningVi || /đang cập nhật/i.test(lookup.meaningVi)) {
        missingInLookup.push(`${word}:${JSON.stringify(lookup)}`);
      }
    }
  }

  assert.deepEqual(missingInVocab, [], `Missing keyVocab in VOCABULARY_LIST: ${missingInVocab.join(', ')}`);
  assert.deepEqual(missingInLookup, [], `Missing lookupUnifiedChineseWord: ${missingInLookup.join(', ')}`);
});

test('4. HSK 2.0 vs HSK 3.0 Stage Comparison dynamically aligns with hskExamBlueprints.js and RoadmapPage.jsx', () => {
  const expected20Targets = { 1: 150, 2: 300, 3: 600, 4: 1200, 5: 2500, 6: 5000 };
  const expected30Targets = { 1: 500, 2: 1272, 3: 2245, 4: 3245, 5: 4316, 6: 5456, 7: 11092, 8: 11092, 9: 11092 };

  for (let lvl = 1; lvl <= 6; lvl++) {
    const cmp = computeStageHskComparison(lvl, VOCABULARY_LIST);
    const bp20 = HSK_2_0_BLUEPRINTS[`HSK ${lvl}`];
    const bp30 = HSK_3_0_BLUEPRINTS[`HSK ${lvl}`];
    assert.equal(cmp.hsk20Target, expected20Targets[lvl]);
    assert.equal(cmp.hsk30Target, expected30Targets[lvl]);
    assert.equal(cmp.hsk20Duration, bp20.durationMinutes);
    assert.equal(cmp.hsk30Duration, bp30.durationMinutes);
    assert.ok(cmp.summaryLabel.includes(`HSK ${lvl}`), `Level ${lvl} summaryLabel missing HSK tag`);
  }

  for (let lvl = 7; lvl <= 9; lvl++) {
    const cmp = computeStageHskComparison(lvl, VOCABULARY_LIST);
    const bp30 = HSK_3_0_BLUEPRINTS['HSK 7-9'];
    assert.equal(cmp.hsk20Target, null);
    assert.equal(cmp.hsk30Target, expected30Targets[lvl]);
    assert.equal(cmp.hsk30Duration, bp30.durationMinutes);
    assert.match(cmp.summaryLabel, /Chuẩn HSK 3\.0 Cao cấp · 5 kỹ năng/);
  }

  const roadmapSrc = fs.readFileSync(path.join(ROOT, 'src/pages/RoadmapPage.jsx'), 'utf8');
  assert.match(roadmapSrc, /computeStageHskComparison\s*\(\s*stage\.level\s*,\s*VOCABULARY_LIST\s*\)/);
  assert.match(roadmapSrc, /HSK 2\.0/);
  assert.match(roadmapSrc, /HSK 3\.0/);
});

test('5. Zero Regressions: all 180 lesson IDs and original 812 VOCABULARY_LIST IDs remain intact', () => {
  assert.equal(ALL_180_LESSONS.length, 180);
  for (let i = 1; i <= 180; i++) {
    const lesson = ALL_180_LESSONS[i - 1];
    assert.equal(lesson.numericId || lesson.id, i, `Lesson index ${i} ID drifted`);
    if (i <= 120) {
      assert.match(lesson.stringId || '', /^l-[1-6]\d{2}$/, `Expected legacy l-XYZ id for lesson ${i}, got ${lesson.stringId}`);
    } else {
      assert.equal(lesson.stringId, `hsk79-${i}`, `Expected hsk79-${i} id for lesson ${i}`);
    }
  }

  const originalEntries = VOCABULARY_LIST.filter((v) => Number(v.id) <= 830);
  assert.equal(originalEntries.length, 812, 'All 812 original VOCABULARY_LIST entries must keep IDs <= 830');
  const seenIds = new Set(VOCABULARY_LIST.map((v) => v.id));
  assert.equal(seenIds.size, VOCABULARY_LIST.length, 'Every VOCABULARY_LIST entry must have a unique id');
});
