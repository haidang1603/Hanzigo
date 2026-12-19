import test from 'node:test';
import assert from 'node:assert/strict';

import {
  segmentChineseSentenceToTiles,
  deterministicShuffleTokens,
  buildInteractiveDrillsFromGrammarPoints,
} from '../src/utils/grammarInteractiveDrillBuilder.js';
import {
  loadAllGrammarCombined,
  getGrammarCatalogStats,
  resetGrammarLoaderForTests,
} from '../src/data/grammar/grammarPackLoader.js';

test('Interactive Grammar Drill Builder (653 điểm HSK 1–9)', async (t) => {
  t.after(() => resetGrammarLoaderForTests());

  await t.test('1. segmentChineseSentenceToTiles attaches punctuation and respects maxTiles', () => {
    const shortTiles = segmentChineseSentenceToTiles('我是学生。', 8);
    assert.ok(shortTiles.length >= 2 && shortTiles.length <= 8);
    assert.equal(shortTiles.join(''), '我是学生。');

    const longSentence = '尽管全球供应链面临多重挑战，但通过技术创新与跨国合作，企业依然能够实现稳健增长。';
    const longTiles = segmentChineseSentenceToTiles(longSentence, 8);
    assert.ok(longTiles.length >= 2 && longTiles.length <= 8);
    assert.equal(longTiles.join(''), longSentence);
  });

  await t.test('2. deterministicShuffleTokens preserves multiset and avoids identical order', () => {
    const orig = ['我', '每天', '学习', '汉语。'];
    const s1 = deterministicShuffleTokens(orig, 'gf-h1-001');
    const s2 = deterministicShuffleTokens(orig, 'gf-h1-001');
    assert.deepEqual(s1, s2);
    assert.notEqual(s1.join(''), orig.join(''));
    assert.deepEqual([...s1].sort(), [...orig].sort());
  });

  await t.test('3. converts all 593 HSK 1–9 grammar points into playable interactive drills', async () => {
    const stats = getGrammarCatalogStats();
    assert.equal(stats.totalCurrent, 593);

    const allPoints = await loadAllGrammarCombined('all');
    assert.equal(allPoints.length, 593);

    const drills = buildInteractiveDrillsFromGrammarPoints(allPoints);
    assert.ok(drills.length >= 591, `Expected >= 591 playable sentence drills, got ${drills.length}`);

    for (const d of drills) {
      assert.ok(d.id && d.title && d.pattern && d.meaning, `Missing fields in ${d.id}`);
      assert.ok(d.correctTokens.length >= 2 && d.correctTokens.length <= 8, `Bad tile count in ${d.id}`);
      assert.equal(d.tokens.length, d.correctTokens.length);
      assert.deepEqual([...d.tokens].sort(), [...d.correctTokens].sort());
      assert.equal(d.correctTokens.join(''), d.fullSentence);
    }
  });
});
