import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

import { VOCABULARY_LIST } from '../src/data/chineseData.js';
import { FUNCTION_WORDS_VOCAB_LIST } from '../src/data/functionWordsData.js';
import { HSK79_VOCABULARY_ENTRIES } from '../src/data/hsk79VocabularyEntries.js';
import { HSK3_EXPANSION_PACK } from '../src/data/vocab/hsk3ExpansionPack.js';
import { HSK4_EXPANSION_PART_A } from '../src/data/vocab/hsk4ExpansionPartA.js';
import { HSK4_EXPANSION_PART_B } from '../src/data/vocab/hsk4ExpansionPartB.js';
import {
  HANZI_DECOMPOSITION_DATABASE,
  getHanziDecomposition,
  getHanziDecompositionAsync,
} from '../src/data/hanziDecomposition.js';
import {
  hydrateCompactIdsEntry,
  preloadHanziIdsDataset,
  resetHanziIdsLoaderForTests,
  setHanziIdsCacheForTests,
} from '../src/services/hanziDecompositionLoader.js';

const ROOT_DIR = process.cwd();
const DATASET_PATH = path.join(ROOT_DIR, 'public', 'data', 'hanzi-ids-3000.json');
const VERCEL_CONFIG_PATH = path.join(ROOT_DIR, 'vercel.json');
const CJK_GLOBAL_RE = /[\u4e00-\u9fff]/g;
const ENGLISH_LEAK_RE =
  /(?<![\p{L}\p{M}])(?:to|the|of|and|with|measure word|classifier|phonetic|semantic|pictograph|ideograph)(?![\p{L}\p{M}])/iu;

function loadGeneratedDataset() {
  assert.ok(fs.existsSync(DATASET_PATH), `Phải tồn tại tệp tĩnh ${DATASET_PATH}`);
  return JSON.parse(fs.readFileSync(DATASET_PATH, 'utf8'));
}

function collectSourceFiles(dirPath) {
  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (entry.isFile() && /\.(js|jsx|ts|tsx|mjs|cjs)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

test('Hanzi IDS 3000 Dataset & 2-Tier Async Loader', async (t) => {
  const dataset = loadGeneratedDataset();

  t.after(() => {
    resetHanziIdsLoaderForTests();
  });

  await t.test('1. 100% Existing Repo Coverage (1.356+ chữ từ vựng HanziGo)', () => {
    resetHanziIdsLoaderForTests();
    setHanziIdsCacheForTests(dataset.entries);

    const vocabChars = new Set();
    const allVocab = [
      ...VOCABULARY_LIST,
      ...FUNCTION_WORDS_VOCAB_LIST,
      ...HSK3_EXPANSION_PACK,
      ...HSK4_EXPANSION_PART_A,
      ...HSK4_EXPANSION_PART_B,
      ...HSK79_VOCABULARY_ENTRIES,
    ];
    for (const item of allVocab) {
      for (const match of String(item?.hanzi || '').matchAll(CJK_GLOBAL_RE)) {
        vocabChars.add(match[0]);
      }
    }

    assert.ok(
      vocabChars.size >= 1356,
      `Kỳ vọng >= 1356 chữ từ vựng duy nhất trong repo, thực tế ${vocabChars.size}`
    );

    const unresolved = [];
    for (const ch of vocabChars) {
      const result = getHanziDecomposition(ch);
      if (!result || !result.ids || result.ids.endsWith('?') || !result.components?.length) {
        unresolved.push(ch);
      }
    }

    assert.equal(
      unresolved.length,
      0,
      `Còn ${unresolved.length} chữ chưa có chiết tự: ${unresolved.slice(0, 10).join(', ')}`
    );
  });

  await t.test('2. 3.000 HSK 3.0 Coverage, schema gọn & giới hạn dung lượng <= 90 KB gzip', () => {
    assert.ok(dataset.version, 'Thiếu metadata version');
    assert.match(dataset.license || '', /Make Me a Hanzi|Arphic/i, 'Thiếu metadata license');
    assert.ok(dataset.generatedAt, 'Thiếu metadata generatedAt');
    assert.ok(dataset.entries && typeof dataset.entries === 'object', 'Thiếu bản đồ entries');

    const keys = Object.keys(dataset.entries);
    assert.equal(dataset.totalChars, keys.length, 'totalChars phải khớp số lượng entries');
    assert.ok(keys.length >= 3000, `Cần >= 3000 chữ HSK 3.0, thực tế ${keys.length}`);

    for (const ch of keys) {
      const entry = dataset.entries[ch];
      assert.ok(entry.r && typeof entry.r === 'string', `Thiếu r cho ${ch}`);
      assert.ok(entry.d && typeof entry.d === 'string', `Thiếu d cho ${ch}`);
      assert.ok(entry.s && typeof entry.s === 'string', `Thiếu s cho ${ch}`);
      assert.ok(Array.isArray(entry.c) && entry.c.length > 0, `Thiếu mảng c cho ${ch}`);
      assert.ok(
        !entry.c.some((part) => part === '？' || part === '?'),
        `Mảng c của ${ch} còn ký tự lỗi '？'`
      );
    }

    assert.equal(dataset.entries['子']?.hv, 'Tử', 'Chữ 子 phải đồng bộ âm Hán-Việt là Tử');

    const rawBytes = fs.readFileSync(DATASET_PATH);
    const gzipKb = zlib.gzipSync(rawBytes).length / 1024;
    assert.ok(gzipKb <= 90, `File gzip quá lớn: ${gzipKb.toFixed(2)} KB > 90 KB`);
  });

  await t.test('3. Handcrafted Priority Guard: 325 chữ biên soạn tay luôn ưu tiên trước Tầng 2', () => {
    resetHanziIdsLoaderForTests();
    const handcraftedEntries = Object.entries(HANZI_DECOMPOSITION_DATABASE);
    assert.ok(
      handcraftedEntries.length >= 325,
      `Kỳ vọng >= 325 chữ thủ công, thực tế ${handcraftedEntries.length}`
    );

    setHanziIdsCacheForTests(dataset.entries);

    for (const [ch, manual] of handcraftedEntries) {
      const resolved = getHanziDecomposition(ch);
      assert.equal(resolved.ids, manual.ids, `Ưu tiên Tầng 1 bị ghi đè ids ở chữ ${ch}`);
      assert.equal(resolved.mnemonic, manual.mnemonic, `Ưu tiên Tầng 1 bị ghi đè mnemonic ở chữ ${ch}`);
      assert.deepEqual(
        resolved.components,
        manual.components,
        `Ưu tiên Tầng 1 bị ghi đè components ở chữ ${ch}`
      );
    }
  });

  await t.test('4. Zero English Leak & Zero placeholder trên 100% mục từ hydrate tiếng Việt', () => {
    const serializedEntries = JSON.stringify(dataset.entries);
    assert.ok(
      !ENGLISH_LEAK_RE.test(serializedEntries),
      'Phát hiện chuỗi tiếng Anh lọt vào payload JSON gốc'
    );

    for (const [ch, compact] of Object.entries(dataset.entries)) {
      const hydrated = hydrateCompactIdsEntry(ch, compact);
      assert.ok(hydrated, `Không hydrate được chữ ${ch}`);
      assert.ok(hydrated.mnemonic && hydrated.mnemonic.length > 10, `Thiếu mnemonic cho ${ch}`);
      assert.ok(hydrated.structureName && hydrated.symbol, `Thiếu cấu trúc cho ${ch}`);

      const auditText = [
        hydrated.structureName,
        hydrated.structureDesc,
        hydrated.radicalMeaning,
        hydrated.etymologyType,
        hydrated.mnemonic,
        ...(hydrated.components || []).map((c) => `${c.name} ${c.meaning}`),
      ].join(' | ');

      assert.ok(
        !ENGLISH_LEAK_RE.test(auditText),
        `Phát hiện từ tiếng Anh lọt sau hydrate ở chữ ${ch}: ${auditText}`
      );
      assert.ok(
        !/đang cập nhật|chưa cập nhật|\btbd\b/i.test(auditText),
        `Phát hiện chuỗi giữ chỗ ở chữ ${ch}: ${auditText}`
      );
    }
  });

  await t.test('5. Single-Flight Loader, getHanziDecompositionAsync & Offline Resilience', async () => {
    const originalFetch = globalThis.fetch;
    try {
      // 5a. Concurrent single-flight deduplication (3 calls -> 1 fetch)
      resetHanziIdsLoaderForTests();
      let fetchCalls = 0;
      globalThis.fetch = async (url) => {
        fetchCalls += 1;
        assert.equal(url, '/data/hanzi-ids-3000.json');
        return {
          ok: true,
          status: 200,
          json: async () => dataset,
        };
      };

      const [res1, res2, res3] = await Promise.all([
        preloadHanziIdsDataset(),
        preloadHanziIdsDataset(),
        preloadHanziIdsDataset(),
      ]);

      assert.equal(fetchCalls, 1, '3 lần gọi đồng thời chỉ được bắn đúng 1 request fetch');
      assert.ok(res1 instanceof Map && res1 === res2 && res2 === res3);

      // Calling getHanziDecompositionAsync for non-handcrafted HSK chars works via Tier 2
      const tier2Res = await getHanziDecompositionAsync('境');
      assert.ok(tier2Res && tier2Res.ids === dataset.entries['境'].d);
      assert.equal(fetchCalls, 1, 'Không fetch lại khi cache đã nạp');

      // 5b. Offline / network error returns null without crashing & permits retry
      resetHanziIdsLoaderForTests();
      globalThis.fetch = async () => {
        throw new Error('Network disconnected');
      };
      const offlineRes = await preloadHanziIdsDataset();
      assert.equal(offlineRes, null);

      // 5c. HTTP 500 returns null without crashing & still allows subsequent retry
      globalThis.fetch = async () => ({ ok: false, status: 500 });
      const err500Res = await preloadHanziIdsDataset();
      assert.equal(err500Res, null);

      // Recovery on retry
      globalThis.fetch = async () => ({
        ok: true,
        status: 200,
        json: async () => dataset,
      });
      const recovered = await preloadHanziIdsDataset();
      assert.ok(recovered instanceof Map && recovered.size >= 3000);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  await t.test('6. Static Serving (`vercel.json`) & Zero Bundle Bloat (`src/` isolation)', () => {
    const vercelConfig = JSON.parse(fs.readFileSync(VERCEL_CONFIG_PATH, 'utf8'));
    const spaFallback = (vercelConfig.rewrites || []).find(
      (r) => r.destination === '/index.html'
    );
    assert.ok(spaFallback, 'vercel.json phải có rewrite fallback SPA');
    assert.ok(
      spaFallback.source.includes('data/') && spaFallback.source.includes('json'),
      'Rewrite SPA fallback phải loại trừ /data/ và *.json'
    );

    const dataHeadersRule = (vercelConfig.headers || []).find((h) =>
      String(h.source || '').includes('/data/')
    );
    assert.ok(dataHeadersRule, 'vercel.json phải có rule header cho /data/(.*).json');
    const headerMap = Object.fromEntries(
      (dataHeadersRule.headers || []).map((item) => [item.key.toLowerCase(), item.value])
    );
    assert.match(headerMap['cache-control'] || '', /max-age=86400/);
    assert.match(headerMap['content-type'] || '', /application\/json/i);

    const srcFiles = collectSourceFiles(path.join(ROOT_DIR, 'src'));
    const staticJsonImports = [];
    for (const filePath of srcFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      if (/(?:import\s+[^;]*from|require\s*\()\s*['"][^'"]*hanzi-ids-3000\.json['"]/.test(content)) {
        staticJsonImports.push(path.relative(ROOT_DIR, filePath));
      }
    }
    assert.equal(
      staticJsonImports.length,
      0,
      `Không file nào trong src/ được import tĩnh hanzi-ids-3000.json: ${staticJsonImports.join(', ')}`
    );
  });
});
