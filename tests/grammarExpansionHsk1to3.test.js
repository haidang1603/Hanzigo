import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { HSK1_GRAMMAR_EXPANSION } from '../src/data/grammar/hsk1GrammarExpansion.js';
import { HSK2_GRAMMAR_EXPANSION } from '../src/data/grammar/hsk2GrammarExpansion.js';
import { HSK3_GRAMMAR_EXPANSION } from '../src/data/grammar/hsk3GrammarExpansion.js';
import {
  getGrammarByLessonId,
  getGrammarCatalogStats,
  loadAllGrammarUpTo,
  loadGrammarExpansionPack,
  matchLoadedGrammarForText,
  resetGrammarLoaderForTests,
} from '../src/data/grammar/grammarPackLoader.js';
import { HSK_1_LESSONS } from '../src/data/curriculum/hsk1Lessons.js';
import { HSK_2_LESSONS } from '../src/data/curriculum/hsk2Lessons.js';
import { HSK_3_LESSONS } from '../src/data/curriculum/hsk3Lessons.js';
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

function makeLessonIdSet(prefix, start = 1, end = 20) {
  const s = new Set();
  for (let i = start; i <= end; i += 1) {
    s.add(`${prefix}${String(i).padStart(2, '0')}`);
  }
  return s;
}

test('HSK 1–3 Grammar Expansion (GF 0025-2021 +150 điểm)', async (t) => {
  t.after(() => {
    resetGrammarLoaderForTests();
  });

  await t.test('1. Exact HSK 3.0 2025 Counts: HSK 1 (70), HSK 2 (78), HSK 3 (96) -> Total 593', () => {
    assert.equal(HSK1_GRAMMAR_EXPANSION.length, 50);
    assert.equal(HSK2_GRAMMAR_EXPANSION.length, 58);
    assert.equal(HSK3_GRAMMAR_EXPANSION.length, 76);

    const stats = getGrammarCatalogStats();
    assert.equal(stats.byLevel[1].current, 70);
    assert.equal(stats.byLevel[1].target, 70);
    assert.equal(stats.byLevel[2].current, 78);
    assert.equal(stats.cumulativeByLevel[2].current, 148);
    assert.equal(stats.byLevel[3].current, 96);
    assert.equal(stats.cumulativeByLevel[3].current, 244);
    assert.equal(stats.totalCore, 180);
    assert.equal(stats.totalExpansion, 413);
    assert.equal(stats.totalCurrent, 593);
    assert.equal(stats.totalTarget, 593);
    assert.equal(stats.overallPct, 100);
  });

  await t.test('2. Zero Duplicate ID / Code / Pattern across 150 new items and 60 core lessons', () => {
    const allNew = [
      ...HSK1_GRAMMAR_EXPANSION,
      ...HSK2_GRAMMAR_EXPANSION,
      ...HSK3_GRAMMAR_EXPANSION,
    ];

    const coreFormulas = new Set();
    for (const lesson of [...HSK_1_LESSONS, ...HSK_2_LESSONS, ...HSK_3_LESSONS]) {
      const g = lesson.step4_grammar || {};
      if (g.formula) coreFormulas.add(g.formula.trim());
      if (g.pattern) coreFormulas.add(g.pattern.trim());
    }

    const ids = new Set();
    const codes = new Set();
    const patterns = new Set();

    for (const item of allNew) {
      assert.ok(item.id && !ids.has(item.id), `Trùng id: ${item.id}`);
      ids.add(item.id);
      assert.ok(item.code && !codes.has(item.code), `Trùng code: ${item.code}`);
      codes.add(item.code);
      assert.ok(item.pattern && !patterns.has(item.pattern), `Trùng pattern: ${item.pattern}`);
      assert.equal(
        coreFormulas.has(item.pattern.trim()),
        false,
        `Trùng pattern với bài lõi HSK 1-3: ${item.pattern}`
      );
      patterns.add(item.pattern);
    }
  });

  await t.test('3. Valid relatedLessonId & 180 Lessons Unchanged', () => {
    assert.equal(ALL_180_LESSONS.length, 180);
    const valid1 = makeLessonIdSet('l-1');
    const valid2 = makeLessonIdSet('l-2');
    const valid3 = makeLessonIdSet('l-3');

    for (const item of HSK1_GRAMMAR_EXPANSION) {
      assert.equal(item.level, 1);
      assert.equal(item.examSystem, 'hsk_3_0');
      assert.ok(valid1.has(item.relatedLessonId), `Sai relatedLessonId HSK 1: ${item.relatedLessonId}`);
    }
    for (const item of HSK2_GRAMMAR_EXPANSION) {
      assert.equal(item.level, 2);
      assert.equal(item.examSystem, 'hsk_3_0');
      assert.ok(valid2.has(item.relatedLessonId), `Sai relatedLessonId HSK 2: ${item.relatedLessonId}`);
    }
    for (const item of HSK3_GRAMMAR_EXPANSION) {
      assert.equal(item.level, 3);
      assert.equal(item.examSystem, 'hsk_3_0');
      assert.ok(valid3.has(item.relatedLessonId), `Sai relatedLessonId HSK 3: ${item.relatedLessonId}`);
    }
  });

  await t.test('4. Linguistic & Pinyin Purity (0 numbered Pinyin, 0 placeholders, 0 English leaks)', () => {
    const allNew = [
      ...HSK1_GRAMMAR_EXPANSION,
      ...HSK2_GRAMMAR_EXPANSION,
      ...HSK3_GRAMMAR_EXPANSION,
    ];

    for (const item of allNew) {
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

  await t.test('5. Single-Flight Lazy Loader, getGrammarByLessonId & Roadmap comparison stats', async () => {
    resetGrammarLoaderForTests();
    let calls = 0;
    const mockImporters = {
      1: async () => {
        calls += 1;
        return HSK1_GRAMMAR_EXPANSION;
      },
      2: async () => HSK2_GRAMMAR_EXPANSION,
      3: async () => HSK3_GRAMMAR_EXPANSION,
    };

    const [a, b, c] = await Promise.all([
      loadGrammarExpansionPack(1, mockImporters),
      loadGrammarExpansionPack(1, mockImporters),
      loadGrammarExpansionPack('HSK 1', mockImporters),
    ]);

    assert.equal(calls, 1, 'Gọi đồng thời loadGrammarExpansionPack(1) 3 lần chỉ được nạp 1 lần');
    assert.equal(a.length, 50);
    assert.strictEqual(a, b);
    assert.strictEqual(b, c);

    const lesson107 = await getGrammarByLessonId('l-107', 1, mockImporters);
    assert.ok(lesson107.length > 0 && lesson107.every((pt) => pt.relatedLessonId === 'l-107'));

    const allLoaded = await loadAllGrammarUpTo(3, mockImporters);
    assert.equal(allLoaded.length, 184);

    const matched = matchLoadedGrammarForText('他把苹果吃完了');
    assert.ok(matched && matched.id);

    const cmp3 = computeStageHskComparison(3, []);
    assert.equal(cmp3.grammarCurrent, 244);
    assert.equal(cmp3.grammarTarget, 244);
    assert.equal(cmp3.grammarPct, 100);
  });

  await t.test('6. Zero Static Bundle Leak into entry files or chineseData.js', () => {
    const entryFiles = ['src/main.jsx', 'src/App.jsx', 'src/data/chineseData.js'];
    for (const rel of entryFiles) {
      if (!fs.existsSync(path.join(ROOT_DIR, rel))) continue;
      const src = readRel(rel);
      assert.equal(
        /hsk[123]GrammarExpansion/i.test(src),
        false,
        `${rel} không được import tĩnh hsk1/2/3GrammarExpansion`
      );
    }
  });

  await t.test('7. Zero XSS: new grammar components never use dangerouslySetInnerHTML', () => {
    const uiFiles = [
      'src/components/grammar/GrammarExpansionLibraryPanel.jsx',
      'src/components/grammar/LessonGrammarTab.jsx',
      'src/components/depth/GrammarEngineView.jsx',
    ];
    for (const rel of uiFiles) {
      const src = readRel(rel);
      assert.equal(
        src.includes('dangerouslySetInnerHTML'),
        false,
        `${rel} không được dùng dangerouslySetInnerHTML`
      );
    }
  });
});
