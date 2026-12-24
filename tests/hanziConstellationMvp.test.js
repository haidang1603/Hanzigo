import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CONSTELLATION_MILESTONES,
  MAX_DOMINO_PER_ROOT,
  MAX_DOMINO_READY_STARS,
  buildConstellationGraph,
  computeConstellationSummary,
  computeMilestoneProgress,
  computeRadicalClusterProgress,
  filterNonOverlappingLabels,
  findNearestStarAtWorldPoint,
  getVisibleEdgesForView,
  pickDefaultSelectedStar,
} from '../src/utils/hanziConstellationEngine.ts';
import {
  buildWritingPracticeHash,
  parseWritingPracticeHash,
  sanitizeInternalReturnHash,
} from '../src/utils/hanziWritingEngine.ts';
import {
  resolveActiveNavKey,
  getSidebarNavigationForUser,
  SECTION_SUB_NAV_GROUPS,
} from '../src/components/navigation/navTreeConfig.js';

function listServerlessApiFiles(dir, rootDir = dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listServerlessApiFiles(fullPath, rootDir));
    } else if (entry.name.endsWith('.js') || entry.name.endsWith('.ts')) {
      results.push(path.relative(rootDir, fullPath));
    }
  }
  return results;
}

function scanStaticIdsImport(dir) {
  const hits = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      hits.push(...scanStaticIdsImport(fullPath));
    } else if (/\.(js|jsx|ts|tsx)$/.test(entry.name)) {
      const code = fs.readFileSync(fullPath, 'utf8');
      if (/import\s+.*hanzi-ids-3000\.json/i.test(code)) {
        hits.push(fullPath);
      }
    }
  }
  return hits;
}

test('1. Deterministic layout & 3,000-char scale: identical coords, zero NaN/Infinity, edges <= 650', () => {
  const sample = {};
  const radicals = ['一', '人', '口', '木', '水', '火', '土', '日', '月', '心', '手', '言'];
  for (let i = 0; i < 3000; i += 1) {
    const ch = String.fromCodePoint(0x4e00 + i);
    const rad = radicals[i % radicals.length];
    sample[ch] = {
      r: rad,
      d: `⿰${rad}丁`,
      c: [rad, '丁'],
      pho: i % 10 === 0 ? '丁' : '',
      lv: (i % 9) + 1,
    };
  }

  const g1 = buildConstellationGraph(sample, {}, {}, {});
  const g2 = buildConstellationGraph(sample, {}, {}, {});

  assert.equal(g1.nodes.length, 3000);
  assert.ok(g1.edges.length <= 650, `Expected <= 650 edges, got ${g1.edges.length}`);

  for (let i = 0; i < g1.nodes.length; i += 1) {
    const a = g1.nodes[i];
    const b = g2.nodes[i];
    assert.equal(a.char, b.char);
    assert.equal(a.x, b.x);
    assert.equal(a.y, b.y);
    assert.ok(Number.isFinite(a.x) && Number.isFinite(a.y), `Non-finite coords for ${a.char}`);
  }
});

test('2. 6 Star states & Domino effect: tier3->gold, tier2->silver, tier1->bronze, due->dimming, 青 unlocks 请/清/晴', () => {
  const entries = {
    青: { r: '青', d: '青', c: ['青'], hv: 'Thanh', lv: 2 },
    请: { r: '讠', d: '⿰讠青', c: ['讠', '青'], pho: '青', hv: 'Thỉnh', lv: 1 },
    清: { r: '氵', d: '⿰氵青', c: ['氵', '青'], pho: '青', hv: 'Thanh', lv: 3 },
    晴: { r: '日', d: '⿰日青', c: ['日', '青'], pho: '青', hv: 'Tình', lv: 2 },
    银: { r: '钅', d: '⿰钅艮', c: ['钅', '艮'], lv: 3 },
    铜: { r: '钅', d: '⿰钅同', c: ['钅', '同'], lv: 4 },
    旧: { r: '日', d: '⿰丨日', c: ['丨', '日'], lv: 2 },
    远: { r: '辶', d: '⿺辶元', c: ['辶', '元'], lv: 3 },
  };

  const makeMastery = (character, t1, t2, t3) => ({
    character,
    bestAccuracy: 95,
    totalAttempts: 3,
    totalMistakes: 0,
    tiersPassed: { tier1: t1, tier2: t2, tier3: t3 },
    isMastered: t3,
    masteryStatusLabel: '',
    lastPracticedAt: '2026-12-25T00:00:00.000Z',
  });

  const masteryMap = {
    青: makeMastery('青', true, true, true),
    银: makeMastery('银', true, true, false),
    铜: makeMastery('铜', true, false, false),
  };

  const srsMap = {
    旧: { learned: true, isDue: true, lapses: 4 },
  };

  const graph = buildConstellationGraph(entries, masteryMap, srsMap, {});
  const byChar = new Map(graph.nodes.map((n) => [n.char, n]));

  assert.equal(byChar.get('青').status, 'gold');
  assert.equal(byChar.get('银').status, 'silver');
  assert.equal(byChar.get('铜').status, 'bronze');
  assert.equal(byChar.get('旧').status, 'dimming');
  assert.equal(byChar.get('远').status, 'locked');

  for (const rel of ['请', '清', '晴']) {
    assert.equal(byChar.get(rel).status, 'domino_ready', `${rel} should be domino_ready via 青`);
    assert.ok(byChar.get(rel).dominoReasonVi.includes('青'));
    assert.ok(
      graph.edges.some(
        (e) =>
          (e.from === '青' && e.to === rel) ||
          (e.from === rel && e.to === '青')
      ),
      `Expected edge connecting 青 and ${rel}`
    );
  }
});

test('3. Summary computes strongestRadical and dimmingChars sorted by lapses desc (max 5)', () => {
  const entries = {
    河: { r: '氵', c: ['氵', '可'], lv: 2 },
    海: { r: '氵', c: ['氵', '每'], lv: 2 },
    湖: { r: '氵', c: ['氵', '胡'], lv: 3 },
    江: { r: '氵', c: ['氵', '工'], lv: 3 },
    木: { r: '木', c: ['木'], lv: 1 },
    林: { r: '木', c: ['木'], lv: 2 },
    森: { r: '木', c: ['木'], lv: 3 },
    山: { r: '山', c: ['山'], lv: 1 },
  };

  const srsMap = {
    河: { learned: true, isDue: true, lapses: 2 },
    海: { learned: true, isDue: true, lapses: 7 },
    湖: { learned: true, isDue: true, lapses: 5 },
    江: { learned: true, isDue: false, lapses: 0 },
    木: { learned: true, isDue: true, lapses: 9 },
    林: { learned: true, isDue: true, lapses: 1 },
    森: { learned: true, isDue: true, lapses: 6 },
    山: { learned: true, isDue: false, lapses: 0 },
  };

  const graph = buildConstellationGraph(entries, {}, srsMap, {});
  const summary = computeConstellationSummary(graph.allNodes, graph.edges);

  assert.equal(summary.dimmingChars.length, 5);
  assert.deepEqual(summary.dimmingChars, ['木', '海', '森', '湖', '河']);
  assert.equal(summary.strongestRadical.radical, '氵');
  assert.equal(summary.strongestRadical.count, 4);
});

test('4. Spatial hit-testing finds nearest star inside hitRadius and returns null outside', () => {
  const entries = {
    人: { r: '人', c: ['人'], lv: 1 },
    木: { r: '木', c: ['木'], lv: 1 },
  };
  const graph = buildConstellationGraph(entries, {}, {}, {});
  const ren = graph.nodes.find((n) => n.char === '人');

  const hit = findNearestStarAtWorldPoint(graph.nodes, ren.x + 3, ren.y - 2, 12);
  assert.equal(hit?.char, '人');

  const miss = findNearestStarAtWorldPoint(graph.nodes, ren.x + 5000, ren.y + 5000, 12);
  assert.equal(miss, null);
});

test('5. Writing deep-link round-trip & flat 11-item Sidebar contract', () => {
  assert.equal(sanitizeInternalReturnHash('#constellation'), '#constellation');
  const hash = buildWritingPracticeHash({
    chars: '青请清',
    source: 'constellation',
    returnTo: '#constellation',
  });
  const parsed = parseWritingPracticeHash(hash);
  assert.equal(parsed.source, 'constellation');
  assert.equal(parsed.returnTo, '#constellation');
  assert.equal(parsed.chars, '青请清');

  assert.equal(resolveActiveNavKey('#constellation'), 'vocabulary');
  assert.equal(resolveActiveNavKey('constellation', '#constellation'), 'vocabulary');
  const nav = getSidebarNavigationForUser({ id: 'u1', role: 'student' });
  assert.equal(nav.primaryFlatCount, 11);
  assert.ok(SECTION_SUB_NAV_GROUPS.vocab_grammar.items.some((i) => i.id === 'constellation'));
});

test('6. Safe DOM, mobile touchAction, RAF cleanup, URL.revokeObjectURL, and zero static JSON import', () => {
  const canvasCode = fs.readFileSync(
    path.resolve('src/features/constellation/HanziConstellationCanvas.tsx'),
    'utf8'
  );
  assert.match(canvasCode, /touchAction:\s*'none'/);
  assert.match(canvasCode, /cancelAnimationFrame/);
  assert.doesNotMatch(canvasCode, /dangerouslySetInnerHTML/);
  assert.doesNotMatch(canvasCode, /innerHTML\s*=/);

  const pageCode = fs.readFileSync(
    path.resolve('src/features/constellation/HanziConstellationPage.tsx'),
    'utf8'
  );
  assert.match(pageCode, /URL\.revokeObjectURL/);
  assert.doesNotMatch(pageCode, /dangerouslySetInnerHTML/);
  assert.doesNotMatch(pageCode, /innerHTML\s*=/);

  const staticHits = scanStaticIdsImport(path.resolve('src'));
  assert.deepEqual(staticHits, [], `Found static hanzi-ids-3000.json imports: ${staticHits.join(', ')}`);
});

test('7. Zero Vercel Function bloat (stays exactly 9 / 12)', () => {
  const apiFiles = listServerlessApiFiles(path.resolve('api'));
  assert.equal(apiFiles.length, 9);
});

test('8. Non-overlapping cluster packing: large clusters (N >= 50) never collide and have 0 NaN', () => {
  const sample = {};
  const radicals = ['氵', '口', '木', '亻', '心', '手', '日', '言'];
  for (let i = 0; i < 3000; i += 1) {
    const ch = String.fromCodePoint(0x4e00 + i);
    const rad = radicals[i % radicals.length];
    sample[ch] = { r: rad, d: `⿰${rad}丁`, c: [rad, '丁'], lv: (i % 9) + 1 };
  }

  const graph = buildConstellationGraph(sample, {}, {}, {});
  assert.ok(graph.clustersMeta.length >= 8);
  for (const cm of graph.clustersMeta) {
    assert.ok(Number.isFinite(cm.cx) && Number.isFinite(cm.cy) && Number.isFinite(cm.radius));
  }
  for (let i = 0; i < graph.clustersMeta.length; i += 1) {
    for (let j = i + 1; j < graph.clustersMeta.length; j += 1) {
      const a = graph.clustersMeta[i];
      const b = graph.clustersMeta[j];
      const dist = Math.hypot(a.cx - b.cx, a.cy - b.cy);
      assert.ok(
        dist >= a.radius + b.radius,
        `Clusters ${a.radical} and ${b.radical} overlap: dist=${dist.toFixed(1)} < r1+r2=${(a.radius + b.radius).toFixed(1)}`
      );
    }
  }
});

test('9. Domino cap (<= 80), HSK-first ordering & root diversity (<= 2 per root)', () => {
  const data = JSON.parse(fs.readFileSync(path.resolve('public/data/hanzi-ids-3000.json'), 'utf8'));
  const unlocked = ['人', '木', '日', '青', '羊', '水', '口', '心', '手', '言'];
  const srsMap = Object.fromEntries(unlocked.map((c) => [c, { learned: true, isDue: false, lapses: 0 }]));

  const graph = buildConstellationGraph(data.entries, {}, srsMap, {});
  const summary = computeConstellationSummary(graph.allNodes, graph.edges);

  assert.ok(summary.dominoReadyCount <= MAX_DOMINO_READY_STARS, `dominoReadyCount ${summary.dominoReadyCount} > ${MAX_DOMINO_READY_STARS}`);
  assert.ok(summary.dominoSuggestions.length > 0);

  const rootCounts = new Map();
  let prevLevel = 0;
  for (const sug of summary.dominoSuggestions) {
    const lv = sug.hskLevel ?? 9;
    assert.ok(lv >= prevLevel, `Expected HSK level ascending order, got ${lv} after ${prevLevel}`);
    prevLevel = lv;
    const cnt = (rootCounts.get(sug.rootChar) || 0) + 1;
    rootCounts.set(sug.rootChar, cnt);
    assert.ok(cnt <= MAX_DOMINO_PER_ROOT, `Root "${sug.rootChar}" repeated ${cnt} times > ${MAX_DOMINO_PER_ROOT}`);
  }
});

test('10. Label collision guard keeps highest-priority stars and drops overlapping labels', () => {
  const placed = filterNonOverlappingLabels(
    [
      { char: '锁', sx: 100, sy: 100, priority: 10 },
      { char: '金', sx: 105, sy: 102, priority: 80 },
      { char: '选', sx: 108, sy: 104, priority: 100 },
      { char: '远', sx: 180, sy: 180, priority: 20 },
    ],
    22,
    22
  );
  assert.deepEqual(
    placed.map((p) => p.char),
    ['选', '远']
  );
});

test('11. Edge visibility filter separates intra-cluster overview vs cross-cluster focus rays', () => {
  const entries = {
    青: { r: '青', c: ['青'], lv: 2 },
    请: { r: '讠', c: ['讠', '青'], pho: '青', lv: 1 },
    清: { r: '氵', c: ['氵', '青'], pho: '青', lv: 2 },
    晴: { r: '日', c: ['日', '青'], pho: '青', lv: 2 },
    河: { r: '氵', c: ['氵', '可'], lv: 2 },
  };
  const srsMap = { 青: { learned: true, isDue: false, lapses: 0 } };
  const graph = buildConstellationGraph(entries, {}, srsMap, {});

  const overviewEdges = getVisibleEdgesForView(graph.edges, graph.allNodes, null);
  assert.ok(overviewEdges.every((e) => e.sameCluster), 'Overview edges must all be intra-cluster');

  const focusedEdges = getVisibleEdgesForView(graph.edges, graph.allNodes, '青');
  for (const rel of ['请', '清', '晴']) {
    assert.ok(
      focusedEdges.some((e) => e.from === '青' && e.to === rel),
      `Focused view on 青 should show cross-cluster ray to ${rel}`
    );
  }
});

test('12. Default initial selection priority & 5-color legend contract', () => {
  const nodes = [
    { char: '人', x: 0, y: 0, radius: 3, status: 'locked', radical: '人', radicalNameVi: 'Nhân', ids: '人', phonetic: '', semantic: '', components: ['人'], hanviet: 'Nhân', level: 1, lapses: 0, isClusterLead: true, dominoRoot: '', dominoKind: '', dominoReasonVi: '', dominoRelatives: [] },
    { char: '青', x: 10, y: 0, radius: 8, status: 'gold', radical: '青', radicalNameVi: 'Thanh', ids: '青', phonetic: '', semantic: '', components: ['青'], hanviet: 'Thanh', level: 2, lapses: 0, isClusterLead: true, dominoRoot: '', dominoKind: '', dominoReasonVi: '', dominoRelatives: [] },
  ];
  assert.equal(pickDefaultSelectedStar({ totalChars: 2, unlockedCount: 1, goldCount: 1, silverCount: 0, bronzeCount: 0, dimmingCount: 0, dominoReadyCount: 0, dimmingChars: [], dominoSuggestions: [], strongestRadical: null }, nodes), '青');
  assert.equal(pickDefaultSelectedStar({ totalChars: 2, unlockedCount: 1, goldCount: 0, silverCount: 0, bronzeCount: 0, dimmingCount: 1, dominoReadyCount: 0, dimmingChars: ['旧'], dominoSuggestions: [], strongestRadical: null }, nodes), '旧');

  const pageCode = fs.readFileSync(path.resolve('src/features/constellation/HanziConstellationPage.tsx'), 'utf8');
  assert.match(pageCode, /pickDefaultSelectedStar/);
  assert.doesNotMatch(pageCode, /dangerouslySetInnerHTML/);

  const canvasCode = fs.readFileSync(path.resolve('src/features/constellation/HanziConstellationCanvas.tsx'), 'utf8');
  for (const label of ['Vàng: Viết mù', 'Bạc: Nhớ nét', 'Đồng: Tập đồ', 'Cam: Sắp tắt', 'Xanh: Domino']) {
    assert.ok(canvasCode.includes(label), `Missing legend item: ${label}`);
  }
});

test('13. Milestone snapping across boundary values (0, 9, 10, 38, 3000)', () => {
  assert.deepEqual(
    [...CONSTELLATION_MILESTONES],
    [10, 30, 50, 100, 200, 350, 500, 800, 1200, 1800, 2400, 3000]
  );

  const p0 = computeMilestoneProgress({ totalChars: 3307, unlockedCount: 0, goldCount: 0, silverCount: 0, bronzeCount: 0, dimmingCount: 0 }, 'all');
  assert.equal(p0.target, 10);
  assert.equal(p0.remaining, 10);
  assert.equal(p0.overallPct, 0);
  assert.equal(p0.isMilestoneMode, true);
  assert.equal(p0.label, 'Mốc 10 sao');

  const p9 = computeMilestoneProgress({ totalChars: 3307, unlockedCount: 9, goldCount: 3, silverCount: 3, bronzeCount: 2, dimmingCount: 1 }, 'all');
  assert.equal(p9.target, 10);
  assert.equal(p9.remaining, 1);
  assert.equal(p9.overallPct, 90);
  assert.equal(p9.bronzeCount, 3);

  const p10 = computeMilestoneProgress({ totalChars: 3307, unlockedCount: 10, goldCount: 5, silverCount: 3, bronzeCount: 2, dimmingCount: 0 }, 'all');
  assert.equal(p10.target, 30);
  assert.equal(p10.remaining, 20);

  const p38 = computeMilestoneProgress({ totalChars: 3307, unlockedCount: 38, goldCount: 10, silverCount: 12, bronzeCount: 14, dimmingCount: 2 }, 'all');
  assert.equal(p38.target, 50);
  assert.equal(p38.remaining, 12);
  assert.equal(p38.overallPct, 76);
  assert.equal(p38.bronzeCount, 16);

  const p3000 = computeMilestoneProgress({ totalChars: 3307, unlockedCount: 3000, goldCount: 1000, silverCount: 1000, bronzeCount: 1000, dimmingCount: 0 }, 'all');
  assert.equal(p3000.target, 3000);
  assert.equal(p3000.remaining, 0);
  assert.equal(p3000.overallPct, 100);
});

test('14. Filter-scoped denominator (HSK 1–3) and zero / overflow guards', () => {
  const band = computeMilestoneProgress(
    { totalChars: 600, unlockedCount: 142, goldCount: 40, silverCount: 52, bronzeCount: 45, dimmingCount: 5 },
    '1-3'
  );
  assert.equal(band.isMilestoneMode, false);
  assert.equal(band.target, 600);
  assert.equal(band.label, 'Tiến độ HSK 1–3');
  assert.equal(band.remaining, 458);
  assert.equal(band.bronzeCount, 50);
  assert.ok(band.goldPct + band.silverPct + band.bronzePct <= 100);

  const bandAlt = computeMilestoneProgress({ totalChars: 600, unlockedCount: 100, goldCount: 100, silverCount: 0, bronzeCount: 0, dimmingCount: 0 }, 'HSK 1–3');
  assert.equal(bandAlt.target, 600);
  assert.equal(bandAlt.isMilestoneMode, false);

  const zero = computeMilestoneProgress({ totalChars: 0, unlockedCount: 0, goldCount: 0, silverCount: 0, bronzeCount: 0, dimmingCount: 0 }, '1-3');
  assert.ok(zero.goldPct + zero.silverPct + zero.bronzePct <= 100);
  for (const val of [zero.target, zero.remaining, zero.overallPct, zero.goldPct, zero.silverPct, zero.bronzePct]) {
    assert.ok(Number.isFinite(val), `Expected finite number, got ${val}`);
  }

  const overflow = computeMilestoneProgress(
    { totalChars: 600, unlockedCount: 900, goldCount: 400, silverCount: 300, bronzeCount: 200, dimmingCount: 0 },
    '1-3'
  );
  assert.equal(overflow.remaining, 0);
  assert.equal(overflow.overallPct, 100);
  assert.ok(
    Math.round((overflow.goldPct + overflow.silverPct + overflow.bronzePct) * 10) <= 1000,
    `Segment percentages overflowed 100%: ${overflow.goldPct + overflow.silverPct + overflow.bronzePct}`
  );
  for (const val of [overflow.overallPct, overflow.goldPct, overflow.silverPct, overflow.bronzePct]) {
    assert.ok(Number.isFinite(val), `Expected finite number, got ${val}`);
  }
});

test('15. Radical cluster progress counts dimming stars in unlocked/bronze and guards unknown radical', () => {
  const mkNode = (char, radical, status) => ({
    char,
    x: 0,
    y: 0,
    radius: 3,
    status,
    radical,
    radicalNameVi: radical === '氵' ? 'Thủy' : 'Mộc',
    ids: char,
    phonetic: '',
    semantic: '',
    components: [radical],
    hanviet: '',
    level: 1,
    lapses: 0,
    isClusterLead: false,
    dominoRoot: '',
    dominoKind: '',
    dominoReasonVi: '',
    dominoRelatives: [],
  });

  const nodes = [
    mkNode('河', '氵', 'gold'),
    mkNode('江', '氵', 'silver'),
    mkNode('海', '氵', 'bronze'),
    mkNode('湖', '氵', 'dimming'),
    mkNode('清', '氵', 'domino_ready'),
    mkNode('深', '氵', 'locked'),
    mkNode('木', '木', 'gold'),
  ];

  const water = computeRadicalClusterProgress(nodes, '氵', 'Thủy');
  assert.ok(water);
  assert.equal(water.total, 6);
  assert.equal(water.gold, 1);
  assert.equal(water.silver, 1);
  assert.equal(water.bronze, 2);
  assert.equal(water.unlocked, 4);
  assert.equal(water.remaining, 2);
  assert.equal(water.overallPct, 67);
  assert.ok(Math.round((water.goldPct + water.silverPct + water.bronzePct) * 10) <= 1000);

  assert.equal(computeRadicalClusterProgress(nodes, '火', 'Hỏa'), null);
});

test('16. UI progressbar accessibility, zero arbitrary bar CSS bloat, and zero XSS', () => {
  const pageCode = fs.readFileSync(
    path.resolve('src/features/constellation/HanziConstellationPage.tsx'),
    'utf8'
  );
  assert.match(pageCode, /computeMilestoneProgress/);
  assert.match(pageCode, /computeRadicalClusterProgress/);
  assert.match(pageCode, /role="progressbar"/);
  assert.match(pageCode, /aria-valuenow/);
  assert.doesNotMatch(pageCode, /\b(?:h|w)-\[\d+px\]/);
  assert.doesNotMatch(pageCode, /\bbg-\[#(?:fbbf24|cbd5e1|94a3b8|fb923c)\]/i);
  assert.doesNotMatch(pageCode, /dangerouslySetInnerHTML/);
  assert.doesNotMatch(pageCode, /innerHTML\s*=/);
});
