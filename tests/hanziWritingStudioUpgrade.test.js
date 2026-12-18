import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

if (typeof globalThis.localStorage === 'undefined') {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
  };
}

import {
  WRITING_DIFFICULTY_TIERS,
  WRITING_DIFFICULTY_TIER_LIST,
  getStrokeOrderRuleTip,
  extractHanziQueue,
  computeWritingAttemptScore,
  mergeCharacterMastery,
  getWritingTierMasteryStorageKey,
  readUserTierMasteryMap,
  writeUserTierMasteryMap,
} from '../src/utils/hanziWritingEngine.ts';

describe('HanziWritingStudio 5-Pillar Upgrade', () => {
  beforeEach(() => {
    globalThis.localStorage.clear();
  });

  it('1. configures 3 difficulty tiers and blocks tier3 mastery when usedPeek is true', () => {
    assert.equal(WRITING_DIFFICULTY_TIER_LIST.length, 3);
    assert.equal(WRITING_DIFFICULTY_TIERS.tier1.showOutline, true);
    assert.equal(WRITING_DIFFICULTY_TIERS.tier1.hidePromptHanzi, false);
    assert.equal(WRITING_DIFFICULTY_TIERS.tier2.showOutline, false);
    assert.equal(WRITING_DIFFICULTY_TIERS.tier2.showHintAfterMisses, 3);
    assert.equal(WRITING_DIFFICULTY_TIERS.tier3.hidePromptHanzi, true);

    const peekScore = computeWritingAttemptScore({
      correctStrokes: 6,
      totalMistakes: 0,
      tier: 'tier3',
      usedPeek: true,
    });
    assert.equal(peekScore.usedPeek, true);
    assert.equal(peekScore.grantedTier3Mastery, false);

    const blindCleanScore = computeWritingAttemptScore({
      correctStrokes: 6,
      totalMistakes: 0,
      tier: 'tier3',
      usedPeek: false,
    });
    assert.equal(blindCleanScore.grantedTier3Mastery, true);

    const afterPeek = mergeCharacterMastery(undefined, {
      character: '好',
      tier: 'tier3',
      accuracyPct: 100,
      totalMistakes: 0,
      usedPeek: true,
      timestamp: '2026-12-18T00:00:01.000Z',
    });
    assert.equal(afterPeek.tiersPassed.tier3, false);

    const afterCleanBlind = mergeCharacterMastery(afterPeek, {
      character: '好',
      tier: 'tier3',
      accuracyPct: 100,
      totalMistakes: 0,
      usedPeek: false,
      timestamp: '2026-12-18T00:00:02.000Z',
    });
    assert.equal(afterCleanBlind.tiersPassed.tier3, true);
  });

  it('2. returns pure Vietnamese stroke-order tips across all 8 IDS structure codes', () => {
    const codes = ['lr', 'tb', 'lcr', 'tmb', 'full', 'surround', 'overlay', 'single'];
    const tips = new Set();
    for (const code of codes) {
      const tip = getStrokeOrderRuleTip(code);
      assert.ok(typeof tip === 'string' && tip.length > 10, `Missing tip for ${code}`);
      assert.equal(/\b(left|right|top|bottom|stroke|inside|outside)\b/i.test(tip), false, `English leak in tip: ${tip}`);
      tips.add(tip);
    }
    assert.ok(tips.size >= 6);
  });

  it('3. extracts and normalizes Hanzi queues across compound, array, and 30-char cap', () => {
    const deduped = extractHanziQueue('你好你好世界! abc 123', 30);
    assert.deepEqual(
      deduped.map((e) => e.character),
      ['你', '好', '世', '界']
    );

    const wordOrder = extractHanziQueue('你好你好', { maxChars: 30, preserveWordOrder: true });
    assert.deepEqual(
      wordOrder.map((e) => e.character),
      ['你', '好', '你', '好']
    );

    const fromObjects = extractHanziQueue(
      [
        { hanzi: '学习', pinyin: 'xuéxí', meaningVi: 'học tập', vocabId: 'v-1' },
        { hanzi: '汉语', pinyin: 'Hànyǔ', meaningVi: 'tiếng Hán', vocabId: 'v-2' },
      ],
      { maxChars: 30 }
    );
    assert.deepEqual(
      fromObjects.map((e) => e.character),
      ['学', '习', '汉', '语']
    );
    assert.equal(fromObjects[0].word, '学习');
    assert.equal(fromObjects[0].pinyin, 'xuéxí');
    assert.equal(fromObjects[0].meaning, 'học tập');
    assert.equal(fromObjects[0].vocabId, 'v-1');

    const longInput = '一二三四五六七八九十甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥';
    const capped = extractHanziQueue(longInput, 30);
    assert.equal(capped.length, 30);
  });

  it('4. clamps accuracy score to 0..100 and flags shouldRecordMistake at >= 3 mistakes', () => {
    const lowMistakes = computeWritingAttemptScore({
      correctStrokes: 8,
      totalMistakes: 2,
      tier: 'tier1',
    });
    assert.equal(lowMistakes.accuracyPct, 80);
    assert.equal(lowMistakes.shouldRecordMistake, false);

    const threeMistakes = computeWritingAttemptScore({
      correctStrokes: 7,
      totalMistakes: 3,
      tier: 'tier2',
    });
    assert.equal(threeMistakes.accuracyPct, 70);
    assert.equal(threeMistakes.shouldRecordMistake, true);

    const clampedLow = computeWritingAttemptScore({
      correctStrokes: 0,
      totalMistakes: 5,
    });
    assert.equal(clampedLow.accuracyPct, 0);
    assert.equal(clampedLow.shouldRecordMistake, true);

    const clampedHigh = computeWritingAttemptScore({
      correctStrokes: 10,
      totalMistakes: 0,
    });
    assert.equal(clampedHigh.accuracyPct, 100);
    assert.equal(clampedHigh.shouldRecordMistake, false);
  });

  it('5. merges character tier mastery and isolates localStorage progress per userId', () => {
    const userA = { id: 'user-a-123' };
    const userB = { id: 'user-b-456' };

    assert.notEqual(
      getWritingTierMasteryStorageKey(userA),
      getWritingTierMasteryStorageKey(userB)
    );

    const m1 = mergeCharacterMastery(undefined, {
      character: '汉',
      tier: 'tier1',
      accuracyPct: 95,
      totalMistakes: 1,
      timestamp: '2026-12-18T00:01:00.000Z',
    });
    const m2 = mergeCharacterMastery(m1, {
      character: '汉',
      tier: 'tier2',
      accuracyPct: 88,
      totalMistakes: 2,
      timestamp: '2026-12-18T00:02:00.000Z',
    });
    assert.equal(m2.tiersPassed.tier1, true);
    assert.equal(m2.tiersPassed.tier2, true);
    assert.equal(m2.tiersPassed.tier3, false);
    assert.equal(m2.bestAccuracy, 95);
    assert.equal(m2.totalAttempts, 2);

    writeUserTierMasteryMap(userA, { 汉: m2 });
    assert.equal(readUserTierMasteryMap(userA)['汉'].tiersPassed.tier2, true);
    assert.deepEqual(readUserTierMasteryMap(userB), {});
  });

  it('6. enforces touchAction none, safe DOM clear, inline SVG grid, IDS + mistake hooks, and SQL column alignment', () => {
    const root = process.cwd();
    const studioSrc = fs.readFileSync(
      path.join(root, 'src/features/writing-studio/HanziWritingStudio.tsx'),
      'utf8'
    );
    const canvasSrc = fs.readFileSync(
      path.join(root, 'src/features/writing-studio/HanziCanvasStage.tsx'),
      'utf8'
    );
    const hookSrc = fs.readFileSync(
      path.join(root, 'src/features/writing-studio/useHanziWriterStudio.ts'),
      'utf8'
    );
    const serviceSrc = fs.readFileSync(
      path.join(root, 'src/services/writingStudioService.ts'),
      'utf8'
    );
    const sqlSrc = fs.readFileSync(
      path.join(root, 'supabase/migrations/20261112_2703_hanzi_writing_studio.sql'),
      'utf8'
    );

    assert.match(canvasSrc, /touchAction:\s*'none'/);
    assert.match(canvasSrc, /overscrollBehavior:\s*'contain'/);
    assert.match(canvasSrc, /<svg\b/);
    assert.match(hookSrc, /replaceChildren\(\)/);
    assert.match(studioSrc, /getHanziDecompositionAsync/);
    assert.match(studioSrc, /recordMistakeEntry/);

    for (const fileSrc of [studioSrc, canvasSrc, hookSrc]) {
      assert.equal(/dangerouslySetInnerHTML/.test(fileSrc), false);
      assert.equal(/\.innerHTML\s*=/.test(fileSrc), false);
    }

    for (const col of [
      'user_id',
      'character',
      'mode',
      'source_vocab_id',
      'total_strokes',
      'mistake_count',
      'mistaken_stroke_indices',
      'accuracy_score',
      'duration_ms',
    ]) {
      assert.ok(sqlSrc.includes(col), `SQL missing column ${col}`);
      assert.ok(serviceSrc.includes(col), `Service missing column ${col}`);
    }
  });

  it('7. keeps hanzi-ids-3000.json out of static src imports and keeps Vercel api functions at 9/12', () => {
    const root = process.cwd();
    const srcFiles = [];
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(js|jsx|ts|tsx)$/.test(entry.name)) srcFiles.push(full);
      }
    };
    walk(path.join(root, 'src'));

    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      assert.equal(
        /import\s+[^;]*hanzi-ids-3000\.json/.test(content),
        false,
        `Static import of hanzi-ids-3000.json found in ${file}`
      );
    }

    const apiFiles = [];
    const walkApi = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name.startsWith('_')) continue;
          walkApi(full);
        } else if (entry.name.endsWith('.js') || entry.name.endsWith('.ts')) {
          apiFiles.push(full);
        }
      }
    };
    walkApi(path.join(root, 'api'));
    assert.equal(apiFiles.length, 9);
  });
});
