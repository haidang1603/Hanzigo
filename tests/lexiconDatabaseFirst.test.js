import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  DEFAULT_PAGE_LIMIT,
  MAX_LOOKUP_BATCH,
  PAGE_CACHE_MAX,
  fetchLexiconCounts,
  fetchLexiconPage,
  getLexiconCacheInspectStatsForTests,
  getTier2SrsSnapshots,
  lookupUnifiedChineseWordAsync,
  prefetchUnifiedChineseWords,
  resetLexiconServiceCachesForTests,
  saveTier2SrsSnapshot,
} from '../src/services/lexiconDatabaseService.js';
import { lookupUnifiedChineseWord } from '../src/services/unifiedLookupService.js';

const ROOT_DIR = process.cwd();
const MIGRATION_PATH = path.join(
  ROOT_DIR,
  'supabase',
  'migrations',
  '20261217_hsk_master_lexicon_rpc.sql'
);

function readRel(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
}

function makeMockLexiconRow(rank) {
  return {
    id: `lex-${String(rank).padStart(5, '0')}`,
    hanzi: `词${rank}`,
    traditional: `詞${rank}`,
    pinyin: 'cí',
    pinyin_plain: 'ci',
    sino_vietnamese: 'Từ',
    meaning_vi: `Từ vựng mở rộng số ${rank}`,
    pos_tag: 'Danh từ',
    hsk2_level: rank <= 50 ? 5 : 6,
    hsk3_level: rank <= 50 ? 5 : 8,
    sort_rank: rank,
    example_hanzi: `这是一个例句${rank}。`,
    example_pinyin: 'Zhè shì yí ge lìjù.',
    example_vi: `Đây là câu ví dụ ${rank}.`,
    source_tier: 'expansion_verified',
  };
}

function collectVercelServerlessFunctions(dirPath) {
  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.name.startsWith('_')) continue;
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectVercelServerlessFunctions(full));
    } else if (entry.isFile() && /\.(js|ts)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

test('Database-First HSK Master Lexicon Architecture', async (t) => {
  t.after(() => {
    resetLexiconServiceCachesForTests();
  });

  await t.test('1. SQL Migration Contract: table, pg_trgm, 4 partial indexes, RLS & 3 secure RPCs', () => {
    assert.ok(fs.existsSync(MIGRATION_PATH), 'Phải tồn tại migration 20261217_hsk_master_lexicon_rpc.sql');
    const sql = fs.readFileSync(MIGRATION_PATH, 'utf8');

    assert.match(sql, /CREATE EXTENSION IF NOT EXISTS pg_trgm/i);
    assert.match(sql, /CREATE TABLE IF NOT EXISTS public\.hsk_master_lexicon/i);
    assert.match(sql, /UNIQUE\s*\(\s*hanzi\s*,\s*pinyin\s*\)/i);

    for (const idxName of [
      'idx_lexicon_hsk2_keyset',
      'idx_lexicon_hsk3_keyset',
      'idx_lexicon_hanzi_exact',
      'idx_lexicon_search_trgm',
    ]) {
      assert.ok(sql.includes(idxName), `Thiếu partial index ${idxName}`);
    }

    assert.match(sql, /ENABLE ROW LEVEL SECURITY/i);
    assert.match(sql, /USING\s*\(\s*is_published\s*=\s*true\s*\)/i);

    for (const fnName of [
      'get_hsk_lexicon_page',
      'lookup_hsk_lexicon_terms',
      'get_hsk_lexicon_counts',
    ]) {
      assert.ok(sql.includes(fnName), `Thiếu RPC ${fnName}`);
    }

    const invokerMatches = sql.match(/SECURITY INVOKER/gi) || [];
    const searchPathMatches = sql.match(/SET search_path = public, pg_temp/gi) || [];
    assert.ok(invokerMatches.length >= 3, 'Cả 3 RPC phải dùng SECURITY INVOKER');
    assert.ok(searchPathMatches.length >= 3, 'Cả 3 RPC phải khóa SET search_path = public, pg_temp');
    assert.ok(sql.includes('60'), 'RPC get_hsk_lexicon_page phải chặn trần p_limit <= 60');
    assert.ok(sql.includes('p_terms[1:20]'), 'RPC lookup_hsk_lexicon_terms phải cắt tối đa 20 từ');
  });

  await t.test('2. Zero New Vercel Functions: số lượng API Serverless giữ đúng 9 (<= 12)', () => {
    const fns = collectVercelServerlessFunctions(path.join(ROOT_DIR, 'api'));
    assert.equal(fns.length, 9, `Số Vercel Functions phải giữ nguyên 9, thực tế: ${fns.length}`);
  });

  await t.test('3. Keyset Pagination (40/trang), In-Flight Dedup & LRU Eviction (>60 trang)', async () => {
    resetLexiconServiceCachesForTests();
    let rpcCalls = 0;

    const mockSupabase = {
      rpc: async (fnName, params) => {
        rpcCalls += 1;
        assert.equal(fnName, 'get_hsk_lexicon_page');
        assert.equal(params.p_limit, DEFAULT_PAGE_LIMIT);
        const rows = Array.from({ length: 41 }, (_, i) => makeMockLexiconRow(i + 1));
        return { data: rows, error: null };
      },
    };

    // 2 lời gọi đồng thời cùng khóa chỉ bắn 1 RPC
    const [p1, p2] = await Promise.all([
      fetchLexiconPage({ system: 'hsk_3_0', level: 8, query: '', limit: 40 }, { supabase: mockSupabase }),
      fetchLexiconPage({ system: 'hsk_3_0', level: 8, query: '', limit: 40 }, { supabase: mockSupabase }),
    ]);

    assert.equal(rpcCalls, 1);
    assert.equal(p1.source, 'supabase_rpc');
    assert.equal(p1.items.length, 40);
    assert.equal(p1.hasMore, true);
    assert.deepEqual(p1.nextCursor, { rank: 40, id: 'lex-00040' });
    assert.strictEqual(p1, p2);

    // Gọi lại trang đã cache -> 0 RPC mới
    const p1Cached = await fetchLexiconPage(
      { system: 'hsk_3_0', level: 8, query: '', limit: 40 },
      { supabase: mockSupabase }
    );
    assert.equal(rpcCalls, 1);
    assert.equal(p1Cached.items.length, 40);

    // Chèn vượt 60 khóa để kiểm tra LRU đẩy trang cũ nhất
    for (let i = 1; i <= PAGE_CACHE_MAX + 5; i += 1) {
      await fetchLexiconPage(
        { system: 'hsk_2_0', level: 5, query: `tu${i}`, limit: 40 },
        { supabase: mockSupabase }
      );
    }
    const inspect = getLexiconCacheInspectStatsForTests();
    assert.equal(inspect.pageCacheSize, PAGE_CACHE_MAX);
    assert.equal(inspect.pageCacheKeys.includes('hsk_3_0:8::0::40'), false);
  });

  await t.test('4. Race-Condition Guard, 250ms Debounce & Zero XSS trong LexiconDatabaseExplorer', () => {
    const src = readRel('src/components/vocabulary/LexiconDatabaseExplorer.jsx');
    assert.ok(src.includes('requestSeqRef'), 'Phải có requestSeqRef chặn stale response');
    assert.ok(src.includes('250'), 'Phải có debounce 250ms cho ô tìm kiếm');
    assert.ok(src.includes('Tải thêm 40 từ'), 'Phải có nút Tải thêm 40 từ');
    assert.equal(src.includes('dangerouslySetInnerHTML'), false, 'Không được dùng dangerouslySetInnerHTML');
  });

  await t.test('5. Graceful Local Fallback khi RPC lỗi PGRST202 hoặc mất mạng', async () => {
    resetLexiconServiceCachesForTests();

    const pgrst202Supabase = {
      rpc: async () => ({ data: null, error: { code: 'PGRST202', message: 'Function missing' } }),
    };

    const res1 = await fetchLexiconPage(
      { system: 'hsk_2_0', level: null, query: '', limit: 40 },
      { supabase: pgrst202Supabase }
    );
    assert.equal(res1.source, 'local_fallback');
    assert.equal(res1.items.length, 40);
    assert.equal(res1.hasMore, true);
    assert.ok(res1.fallbackNotice.length > 0);

    resetLexiconServiceCachesForTests();
    const networkErrSupabase = {
      rpc: async () => {
        throw new Error('Failed to fetch');
      },
    };
    const res2 = await fetchLexiconPage(
      { system: 'hsk_3_0', level: 1, query: '', limit: 40 },
      { supabase: networkErrSupabase }
    );
    assert.equal(res2.source, 'local_fallback');
    assert.ok(res2.items.length > 0);

    const countsFallback = await fetchLexiconCounts({ supabase: networkErrSupabase });
    assert.equal(countsFallback.source, 'local_fallback');
    assert.ok(countsFallback.totalPublished >= 1600);
  });

  await t.test('6. 2-Tier Lookup (lookupUnifiedChineseWordAsync & prefetchUnifiedChineseWords)', async () => {
    resetLexiconServiceCachesForTests();
    let lookupRpcCalls = 0;
    let lastBatchTerms = [];

    const mockSupabase = {
      rpc: async (fnName, params) => {
        lookupRpcCalls += 1;
        assert.equal(fnName, 'lookup_hsk_lexicon_terms');
        lastBatchTerms = params.p_terms;
        return {
          data: params.p_terms.map((t, idx) => ({
            ...makeMockLexiconRow(9000 + idx),
            hanzi: t,
            meaning_vi: `Nghĩa chuẩn DB cho ${t}`,
          })),
          error: null,
        };
      },
    };

    // Từ thuộc Tầng 1 trả về ngay với 0 RPC
    const tier1 = await lookupUnifiedChineseWordAsync('我', { supabase: mockSupabase });
    assert.ok(tier1 && tier1.found);
    assert.equal(lookupRpcCalls, 0);

    // Từ chưa có trong Tầng 1 gọi RPC 1 lần rồi cache vào runtimeLexiconCache
    const tier2First = await lookupUnifiedChineseWordAsync('量子计算', { supabase: mockSupabase });
    assert.ok(tier2First && tier2First.found);
    assert.equal(tier2First.meaningVi, 'Nghĩa chuẩn DB cho 量子计算');
    assert.equal(lookupRpcCalls, 1);

    const tier2Second = await lookupUnifiedChineseWordAsync('量子计算', { supabase: mockSupabase });
    assert.ok(tier2Second && tier2Second.found);
    assert.equal(lookupRpcCalls, 1);

    // Đồng thời hook đồng bộ lookupUnifiedChineseWord cũng đọc được từ vừa cache
    const syncHit = lookupUnifiedChineseWord('量子计算');
    assert.equal(syncHit.found, true);
    assert.equal(syncHit.meaningVi, 'Nghĩa chuẩn DB cho 量子计算');

    // Prefetch 25 từ lạ bị cắt an toàn còn tối đa 20 từ trong 1 RPC
    const unknown25 = Array.from({ length: 25 }, (_, i) => `生词甲${i + 1}`);
    const prefetched = await prefetchUnifiedChineseWords(unknown25, { supabase: mockSupabase });
    assert.equal(lookupRpcCalls, 2);
    assert.equal(lastBatchTerms.length, MAX_LOOKUP_BATCH);
    assert.equal(prefetched.length, MAX_LOOKUP_BATCH);
  });

  await t.test('7. User-Scoped SRS Snapshot & Zero Static Bundle Leak', () => {
    const originalStorage = globalThis.localStorage;
    const store = new Map();
    globalThis.localStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => {
        store.set(k, String(v));
      },
      removeItem: (k) => {
        store.delete(k);
      },
    };

    try {
      const userA = { id: 'user-alpha' };
      const userB = { id: 'user-beta' };

      saveTier2SrsSnapshot(
        {
          id: 'lex-99001',
          hanzi: '量子力学',
          traditional: '量子力學',
          pinyin: 'liàngzǐ lìxué',
          meaningVi: 'Cơ học lượng tử',
          sinoVietnamese: 'Lượng tử lực học',
          hsk2Level: null,
          hsk3Level: 9,
        },
        userA
      );

      const listA = getTier2SrsSnapshots(userA);
      const listB = getTier2SrsSnapshots(userB);
      assert.equal(listA.length, 1);
      assert.equal(listA[0].hanzi, '量子力学');
      assert.equal(listA[0].hsk3Level, 9);
      assert.equal(listB.length, 0);
    } finally {
      globalThis.localStorage = originalStorage;
    }

    for (const rel of [
      'src/main.jsx',
      'src/App.jsx',
      'src/data/chineseData.js',
      'src/services/unifiedLookupService.js',
    ]) {
      if (!fs.existsSync(path.join(ROOT_DIR, rel))) continue;
      const src = readRel(rel);
      assert.equal(
        /lexiconDatabaseService/i.test(src),
        false,
        `${rel} không được import tĩnh lexiconDatabaseService`
      );
    }
  });
});
