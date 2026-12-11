import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  scheduleNextReview,
  applyCrossModuleLookupPenalty,
  computeWorkspaceStats,
  buildReviewSessionItems,
  ensureDefaultVocabDeck,
  upsertWorkspaceVocabItem,
  deleteWorkspaceVocabItem,
  listVocabDecks,
  listVocabItems,
  isVocabItemMastered,
  markVocabItemAsMastered,
} from '../src/services/vocabWorkspaceService.ts';
import { captureWeakVocabulary } from '../src/utils/srsEngine.js';

function createMemoryStorage() {
  const store = new Map();
  return {
    get length() {
      return store.size;
    },
    key(idx) {
      return Array.from(store.keys())[idx] ?? null;
    },
    getItem(k) {
      return store.has(k) ? store.get(k) : null;
    },
    setItem(k, v) {
      store.set(String(k), String(v));
    },
    removeItem(k) {
      store.delete(String(k));
    },
    clear() {
      store.clear();
    },
  };
}

if (typeof globalThis.localStorage === 'undefined') {
  globalThis.localStorage = createMemoryStorage();
}

test('scheduleNextReview updates SRS intervals and lapses accurately across ratings 1-4', async () => {
  const items = await listVocabItems(null);
  const base = items[0];
  const now = new Date('2026-11-12T10:00:00.000Z');

  // Rating 1: Again -> lapses++, interval = 1
  const again = scheduleNextReview(base, 1, now);
  assert.equal(again.lapses, base.lapses + 1);
  assert.equal(again.interval_days, 1);
  assert.ok(again.ease_factor < base.ease_factor);

  // Rating 3: Good -> increases repetitions and interval
  const good1 = scheduleNextReview({ ...base, repetitions: 0, interval_days: 0 }, 3, now);
  assert.equal(good1.interval_days, 1);
  const good2 = scheduleNextReview(good1, 3, now);
  assert.equal(good2.interval_days, 6);
  assert.equal(good2.srs_state, 'review');

  // Rating 4: Easy -> larger interval & higher ease
  const easy = scheduleNextReview({ ...base, repetitions: 0, interval_days: 0 }, 4, now);
  assert.equal(easy.interval_days, 4);
  assert.ok(easy.ease_factor >= 2.5);
});

test('applyCrossModuleLookupPenalty halves interval_days for review items', () => {
  const now = new Date('2026-11-12T10:00:00.000Z');
  const reviewItem = {
    id: 'test-1',
    deck_id: 'deck-1',
    simplified: '氛围',
    pinyin: 'fēnwéi',
    han_viet: 'PHÂN VI',
    meaning_vi: 'Bầu không khí',
    hsk_level: 5,
    personal_mnemonic: '',
    tags: [],
    source_context: [],
    srs_state: 'review',
    stability: 10,
    difficulty: 4,
    ease_factor: 2.5,
    interval_days: 10,
    repetitions: 4,
    lapses: 0,
    next_review_at: '2026-11-22T10:00:00.000Z',
    last_reviewed_at: now.toISOString(),
    meaning_mastery: 85,
    writing_mastery: 60,
    pronunciation_mastery: 80,
  };

  const penalized = applyCrossModuleLookupPenalty(reviewItem, now);
  assert.equal(penalized.interval_days, 5);
  assert.ok(penalized.stability < reviewItem.stability);
});

test('computeWorkspaceStats computes dueToday, leechCount, and 7-day forecast', async () => {
  const items = await listVocabItems(null);
  const stats = computeWorkspaceStats(items);
  assert.ok(stats.dueToday >= 1);
  assert.ok(stats.leechCount >= 1);
  assert.equal(stats.forecast7Days.length, 7);
});

test('buildReviewSessionItems generates multi-modal cards with context cloze', async () => {
  const items = await listVocabItems(null);
  const cards = buildReviewSessionItems(items, items, 'mixed');
  // Mastered items (e.g. interval >= 7 days) are excluded from the review queue
  assert.ok(cards.length > 0 && cards.length <= items.length);
  const clozeCard = cards.find((c) => c.mode === 'context_cloze');
  assert.ok(clozeCard);
  assert.ok(clozeCard.clozePrompt?.includes('______'));
});

test('markVocabItemAsMastered excludes the item from future review sessions', async () => {
  const items = await listVocabItems(null);
  const target = items[0];
  const updatedList = await markVocabItemAsMastered(target.id, null);
  const updated = updatedList.find((it) => it.id === target.id);
  assert.ok(updated);
  assert.equal(isVocabItemMastered(updated), true);

  const newCards = buildReviewSessionItems([updated], [updated], 'mixed');
  assert.equal(newCards.length, 0); // Excluded from review
});

test('vocabulary workspace SQL migration defines vocab_decks and user_vocab_items', () => {
  const sqlPath = path.resolve('supabase/migrations/20261112_2706_vocabulary_workspace.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');
  assert.match(sql, /CREATE TABLE IF NOT EXISTS public\.vocab_decks/i);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS public\.user_vocab_items/i);
  assert.match(sql, /UNIQUE \(user_id, simplified\)/i);
  assert.match(sql, /ENABLE ROW LEVEL SECURITY/i);
});

test('upsertWorkspaceVocabItem ensures default deck, isolates users, and supports deletion', async () => {
  globalThis.localStorage.clear();
  const userA = { id: 'workspace-user-a' };
  const userB = { id: 'workspace-user-b' };

  const deckA = await ensureDefaultVocabDeck(userA);
  assert.ok(deckA.id);

  const decksA = await listVocabDecks(userA);
  assert.ok(decksA.length >= 1);

  const saved = await upsertWorkspaceVocabItem(
    {
      simplified: '笔记本',
      pinyin: 'bǐjìběn',
      meaning_vi: 'Sổ tay / Laptop',
      hsk_level: 3,
      tags: ['tra-nhanh'],
      source_context: [
        {
          source_type: 'reading',
          sentence_zh: '我买了一个新笔记本。',
          sentence_pinyin: 'Wǒ mǎi le yí gè xīn bǐjìběn.',
          sentence_vi: 'Tôi đã mua một quyển sổ tay mới.',
        },
      ],
    },
    userA,
  );
  assert.ok(saved);
  assert.equal(saved.deck_id, deckA.id);

  const itemsA = await listVocabItems(userA);
  const itemsB = await listVocabItems(userB);
  assert.equal(itemsA.some((it) => it.simplified === '笔记本'), true);
  assert.equal(itemsB.some((it) => it.simplified === '笔记本'), false);

  const afterDeleteA = await deleteWorkspaceVocabItem(saved.id, userA);
  assert.equal(afterDeleteA.some((it) => it.simplified === '笔记本'), false);
});

test('listVocabItems bridges words captured via captureWeakVocabulary into Workspace SRS', async () => {
  globalThis.localStorage.clear();
  const user = { id: 'srs-bridge-user-1' };

  captureWeakVocabulary(
    {
      hanzi: '图书馆',
      pinyin: 'túshūguǎn',
      meaning: 'Thư viện',
      hanviet: 'ĐỒ THƯ QUÁN',
      level: 'HSK 2',
    },
    'lesson_manual',
    user,
  );

  const items = await listVocabItems(user);
  const bridged = items.find((it) => it.simplified === '图书馆');
  assert.ok(bridged, 'Captured SRS word must appear in Workspace SRS listVocabItems');
  assert.equal(bridged.hsk_level, 2);
  assert.equal(bridged.meaning_vi, 'Thư viện');

  const masteredCards = buildReviewSessionItems([
    { ...bridged, srs_state: 'review', interval_days: 14 },
  ], items, 'mixed', true);
  assert.equal(masteredCards.length, 1);
});

test('all quick-save entrypoints route through upsertWorkspaceVocabItem with valid deck_id', () => {
  const callers = [
    'src/core/ecosystem/UnifiedToolsContext.tsx',
    'src/pages/LessonPage.jsx',
    'src/features/hsk-exam/components/Hsk7to9IntegratedExamSimulator.jsx',
  ];
  for (const rel of callers) {
    const src = fs.readFileSync(path.resolve(rel), 'utf8');
    assert.match(src, /upsertWorkspaceVocabItem/, `${rel} must call upsertWorkspaceVocabItem`);
    assert.equal(
      /from\(['"]user_vocab_items['"]\)\.upsert\(/.test(src),
      false,
      `${rel} must not bypass ensureDefaultVocabDeck with raw user_vocab_items.upsert()`,
    );
  }
});

test('markVocabItemAsMastered preserves all initial bridged SRS words for logged-in users', async () => {
  globalThis.localStorage.clear();
  const user = { id: 'srs-mastered-preserve-user' };

  captureWeakVocabulary({ hanzi: '学习', pinyin: 'xuéxí', meaning: 'Học tập', level: 'HSK 1' }, 'lesson', user);
  captureWeakVocabulary({ hanzi: '工作', pinyin: 'gōngzuò', meaning: 'Làm việc', level: 'HSK 1' }, 'lesson', user);
  captureWeakVocabulary({ hanzi: '朋友', pinyin: 'péngyou', meaning: 'Bạn bè', level: 'HSK 1' }, 'lesson', user);

  const before = await listVocabItems(user);
  assert.equal(before.length, 3);

  const first = before.find((it) => it.simplified === '学习');
  assert.ok(first);

  const afterMastered = await markVocabItemAsMastered(first.id, user);
  assert.equal(afterMastered.length, 3, 'All remaining vocabulary items must stay intact');

  const updatedFirst = afterMastered.find((it) => it.simplified === '学习');
  assert.ok(updatedFirst);
  assert.equal(isVocabItemMastered(updatedFirst), true);

  const reloaded = await listVocabItems(user);
  assert.equal(reloaded.length, 3, 'All items must persist cleanly after reload');
  assert.equal(isVocabItemMastered(reloaded.find((it) => it.simplified === '学习')), true);
  assert.equal(isVocabItemMastered(reloaded.find((it) => it.simplified === '工作')), false);
});

