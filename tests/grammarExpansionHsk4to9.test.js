import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { HSK1_GRAMMAR_EXPANSION } from '../src/data/grammar/hsk1GrammarExpansion.js';
import { HSK2_GRAMMAR_EXPANSION } from '../src/data/grammar/hsk2GrammarExpansion.js';
import { HSK3_GRAMMAR_EXPANSION } from '../src/data/grammar/hsk3GrammarExpansion.js';
import { HSK4_GRAMMAR_EXPANSION } from '../src/data/grammar/hsk4GrammarExpansion.js';
import { HSK5_GRAMMAR_EXPANSION } from '../src/data/grammar/hsk5GrammarExpansion.js';
import { HSK6_GRAMMAR_EXPANSION } from '../src/data/grammar/hsk6GrammarExpansion.js';
import { HSK79_GRAMMAR_EXPANSION_PART_A } from '../src/data/grammar/hsk79GrammarExpansionPartA.js';
import { HSK79_GRAMMAR_EXPANSION_PART_B } from '../src/data/grammar/hsk79GrammarExpansionPartB.js';
import {
  getGrammarByLessonId,
  getGrammarCatalogStats,
  loadAllGrammarUpTo,
  loadGrammarExpansionPack,
  normalizeLessonCanonicalId,
  resetGrammarLoaderForTests,
} from '../src/data/grammar/grammarPackLoader.js';
import { HSK_4_LESSONS } from '../src/data/curriculum/hsk4Lessons.js';
import { HSK_5_LESSONS } from '../src/data/curriculum/hsk5Lessons.js';
import { HSK_6_LESSONS } from '../src/data/curriculum/hsk6Lessons.js';
import {
  ALL_180_LESSONS,
  computeStageHskComparison,
} from '../src/features/curriculum/lessonContentSynthesizer.js';

const ROOT_DIR = process.cwd();
const NUMBERED_PINYIN_RE = /[a-züǖǘǚǜ]+[1-5]\b/i;
const ENGLISH_LEAK_RE =
  /(?<![\p{L}\p{M}])(?:the|and|with|because|although|measure word|classifier|noun|verb|adjective|adverb|pronoun|particle|preposition|sentence)(?![\p{L}\p{M}])/iu;
const PLACEHOLDER_RE = /đang cập nhật|chưa cập nhật|\btbd\b/i;

function readRel(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
}

function makeLessonIdSet(prefix, start, end) {
  const s = new Set();
  for (let i = start; i <= end; i += 1) {
    s.add(`${prefix}${String(i).padStart(2, '0')}`);
  }
  return s;
}

test('HSK 4–9 Grammar Expansion (GF 0025-2021 +242 điểm → 572/572 = 100%)', async (t) => {
  t.after(() => {
    resetGrammarLoaderForTests();
  });

  await t.test('1. Exact HSK 3.0 2025 Counts across HSK 1–9 (593 / 593 = 100%)', () => {
    assert.equal(HSK4_GRAMMAR_EXPANSION.length, 75);
    assert.equal(HSK5_GRAMMAR_EXPANSION.length, 50);
    assert.equal(HSK6_GRAMMAR_EXPANSION.length, 30);
    assert.equal(HSK79_GRAMMAR_EXPANSION_PART_A.length, 44);
    assert.equal(HSK79_GRAMMAR_EXPANSION_PART_B.length, 30);

    const stats = getGrammarCatalogStats();
    assert.equal(stats.byLevel[4].current, 95);
    assert.equal(stats.byLevel[4].target, 95);
    assert.equal(stats.byLevel[4].pct, 100);
    assert.equal(stats.cumulativeByLevel[4].current, 339);

    assert.equal(stats.byLevel[5].current, 70);
    assert.equal(stats.byLevel[5].target, 70);
    assert.equal(stats.byLevel[5].pct, 100);
    assert.equal(stats.cumulativeByLevel[5].current, 409);

    assert.equal(stats.byLevel[6].current, 50);
    assert.equal(stats.byLevel[6].target, 50);
    assert.equal(stats.byLevel[6].pct, 100);
    assert.equal(stats.cumulativeByLevel[6].current, 459);

    assert.equal(stats.byLevel[7].current, 134);
    assert.equal(stats.byLevel[7].target, 134);
    assert.equal(stats.byLevel[7].pct, 100);
    assert.equal(stats.cumulativeByLevel[7].current, 593);

    assert.equal(stats.totalCore, 180);
    assert.equal(stats.totalExpansion, 413);
    assert.equal(stats.totalCurrent, 593);
    assert.equal(stats.totalTarget, 593);
    assert.equal(stats.overallPct, 100);
  });

  await t.test('2. Zero Duplicate ID / Code / Pattern across all 242 new items and HSK 4–6 core lessons', () => {
    const allNew49 = [
      ...HSK4_GRAMMAR_EXPANSION,
      ...HSK5_GRAMMAR_EXPANSION,
      ...HSK6_GRAMMAR_EXPANSION,
      ...HSK79_GRAMMAR_EXPANSION_PART_A,
      ...HSK79_GRAMMAR_EXPANSION_PART_B,
    ];

    const coreFormulas = new Set();
    for (const lesson of [...HSK_4_LESSONS, ...HSK_5_LESSONS, ...HSK_6_LESSONS]) {
      const g = lesson.step4_grammar || {};
      if (g.formula) coreFormulas.add(g.formula.trim());
      if (g.pattern) coreFormulas.add(g.pattern.trim());
    }

    const ids = new Set();
    const codes = new Set();
    const patterns = new Set();
    for (const item of allNew49) {
      assert.ok(item.id && !ids.has(item.id), `Trùng id: ${item.id}`);
      ids.add(item.id);
      assert.ok(item.code && !codes.has(item.code), `Trùng code: ${item.code}`);
      codes.add(item.code);
      assert.ok(item.pattern && !patterns.has(item.pattern), `Trùng pattern: ${item.pattern}`);
      assert.equal(
        coreFormulas.has(item.pattern.trim()),
        false,
        `Trùng pattern với bài lõi HSK 4-6: ${item.pattern}`
      );
      patterns.add(item.pattern);
    }

    // Đảm bảo không trùng id/code với gói HSK 1–3
    const existingIds = new Set(
      [...HSK1_GRAMMAR_EXPANSION, ...HSK2_GRAMMAR_EXPANSION, ...HSK3_GRAMMAR_EXPANSION].map(
        (x) => x.id
      )
    );
    for (const item of allNew49) {
      assert.equal(existingIds.has(item.id), false, `Trùng id với HSK 1-3: ${item.id}`);
    }
  });

  await t.test('3. Valid relatedLessonId & 180 Lessons Unchanged', () => {
    assert.equal(ALL_180_LESSONS.length, 180);
    const valid4 = makeLessonIdSet('l-4', 1, 20);
    const valid5 = makeLessonIdSet('l-5', 1, 20);
    const valid6 = makeLessonIdSet('l-6', 1, 20);
    const valid79 = new Set();
    for (let i = 121; i <= 180; i += 1) valid79.add(`hsk79-${i}`);

    for (const item of HSK4_GRAMMAR_EXPANSION) {
      assert.equal(item.level, 4);
      assert.equal(item.examSystem, 'hsk_3_0');
      assert.ok(valid4.has(item.relatedLessonId), `Sai relatedLessonId HSK 4: ${item.relatedLessonId}`);
    }
    for (const item of HSK5_GRAMMAR_EXPANSION) {
      assert.equal(item.level, 5);
      assert.equal(item.examSystem, 'hsk_3_0');
      assert.ok(valid5.has(item.relatedLessonId), `Sai relatedLessonId HSK 5: ${item.relatedLessonId}`);
    }
    for (const item of HSK6_GRAMMAR_EXPANSION) {
      assert.equal(item.level, 6);
      assert.equal(item.examSystem, 'hsk_3_0');
      assert.ok(valid6.has(item.relatedLessonId), `Sai relatedLessonId HSK 6: ${item.relatedLessonId}`);
    }
    for (const item of [...HSK79_GRAMMAR_EXPANSION_PART_A, ...HSK79_GRAMMAR_EXPANSION_PART_B]) {
      assert.equal(item.level, 7);
      assert.equal(item.examSystem, 'hsk_3_0');
      assert.ok(valid79.has(item.relatedLessonId), `Sai relatedLessonId HSK 7-9: ${item.relatedLessonId}`);
    }
  });

  await t.test('4. Linguistic & Pinyin Purity across all 242 items (0 numbered Pinyin, 0 placeholders, 0 English leaks)', () => {
    const allNew49 = [
      ...HSK4_GRAMMAR_EXPANSION,
      ...HSK5_GRAMMAR_EXPANSION,
      ...HSK6_GRAMMAR_EXPANSION,
      ...HSK79_GRAMMAR_EXPANSION_PART_A,
      ...HSK79_GRAMMAR_EXPANSION_PART_B,
    ];

    for (const item of allNew49) {
      assert.ok(item.title && item.pattern && item.explanationVi && item.vietnamesePitfallVi);
      assert.ok(Array.isArray(item.examples) && item.examples.length >= 2, `Thiếu ví dụ ở ${item.id}`);

      const viText = [
        item.title,
        item.explanationVi,
        item.vietnamesePitfallVi,
        ...item.examples.map((ex) => ex.vi),
      ].join(' | ');

      assert.equal(PLACEHOLDER_RE.test(viText), false, `Placeholder ở ${item.id}`);
      assert.equal(ENGLISH_LEAK_RE.test(viText), false, `Tiếng Anh lọt ở ${item.id}: ${viText}`);

      for (const ex of item.examples) {
        assert.ok(ex.hanzi && ex.pinyin && ex.vi, `Thiếu trường ví dụ ở ${item.id}`);
        assert.equal(NUMBERED_PINYIN_RE.test(ex.pinyin), false, `Pinyin số thô ở ${item.id}: ${ex.pinyin}`);
        assert.equal(/[A-Za-z]/.test(ex.hanzi), false, `Chữ Latin lọt vào hanzi ở ${item.id}: ${ex.hanzi}`);
      }
    }
  });

  await t.test('5. Lazy Loader supports HSK 4–9, hsk79-xxx lesson IDs & Roadmap reaches 100%', async () => {
    resetGrammarLoaderForTests();
    assert.equal(normalizeLessonCanonicalId('hsk79-121'), 'hsk79-121');
    assert.equal(normalizeLessonCanonicalId('HSK79-180'), 'hsk79-180');
    assert.equal(normalizeLessonCanonicalId(121), 'hsk79-121');

    const loaded4 = await loadGrammarExpansionPack(4);
    const loaded5 = await loadGrammarExpansionPack(5);
    const loaded6 = await loadGrammarExpansionPack(6);
    const loaded79 = await loadGrammarExpansionPack('HSK 7-9');

    assert.equal(loaded4.length, 75);
    assert.equal(loaded5.length, 50);
    assert.equal(loaded6.length, 30);
    assert.equal(loaded79.length, 74);

    const all413 = await loadAllGrammarUpTo(7);
    assert.equal(all413.length, 413);

    // Xác nhận 100% 29 cấu trúc bổ sung theo tài liệu đối chiếu đã có mặt
    const corpus = JSON.stringify(all413);
    for (const cue of [
      '不得不', '来得及', '巴不得', '恨不得',
      '万一', '假如', '反之', '从此', '毫无疑问', '尽可能', '一向',
      '不料', '明明', '总算', '终究', '不至于', '断然', '只不过', '说到底',
      '反过来说', '从某种意义上说', '不难看出', '值得注意的是', '有待于',
      '加之', '好过', '话虽如此', '相较而言', '固然如此',
    ]) {
      assert.ok(corpus.includes(cue), `Thiếu cấu trúc đối chiếu: ${cue}`);
    }

    const lesson401 = await getGrammarByLessonId('l-401', 4);
    assert.ok(lesson401.length > 0 && lesson401.every((pt) => pt.relatedLessonId === 'l-401'));

    const lesson79 = await getGrammarByLessonId('hsk79-121', 7);
    assert.ok(lesson79.length > 0 && lesson79.every((pt) => pt.relatedLessonId === 'hsk79-121'));

    const cmp4 = computeStageHskComparison(4, []);
    const cmp5 = computeStageHskComparison(5, []);
    const cmp6 = computeStageHskComparison(6, []);
    const cmp7 = computeStageHskComparison(7, []);
    assert.equal(cmp4.grammarPct, 100);
    assert.equal(cmp5.grammarPct, 100);
    assert.equal(cmp6.grammarPct, 100);
    assert.equal(cmp7.grammarCurrent, 593);
    assert.equal(cmp7.grammarTarget, 593);
    assert.equal(cmp7.grammarPct, 100);
  });

  await t.test('6. Zero Static Bundle Leak into entry files or chineseData.js', () => {
    const entryFiles = ['src/main.jsx', 'src/App.jsx', 'src/data/chineseData.js'];
    for (const rel of entryFiles) {
      if (!fs.existsSync(path.join(ROOT_DIR, rel))) continue;
      const src = readRel(rel);
      assert.equal(
        /hsk(?:4|5|6|79)GrammarExpansion/i.test(src),
        false,
        `${rel} không được import tĩnh hsk4/5/6/79GrammarExpansion`
      );
    }
  });
});
