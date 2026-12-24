/**
 * =========================================================================
 * HANZIGO — LIVING HANZI CONSTELLATION PURE ENGINE (ZERO DOM / ZERO CSS)
 * =========================================================================
 * Deterministic O(N) Radical Cluster Packing (sqrt(N) radius + pairwise
 * separation), tightened Domino unlock (<= 80 cap, root diversity <= 2),
 * screen-space label collision guard, overview/focus edge visibility,
 * spatial hit-testing, and 1200×630 Canvas 2D milestone poster renderer.
 * =========================================================================
 */

import { KANGXI_RADICALS } from '../data/radicalsData.js';
import type { CharacterTierMasteryProgress } from './hanziWritingEngine.ts';

export type StarStatus =
  | 'gold'
  | 'silver'
  | 'bronze'
  | 'dimming'
  | 'domino_ready'
  | 'locked';

export interface CompactIdsEntry {
  r?: string;       // Primary radical
  d?: string;       // IDS string
  s?: string;       // Structure code
  c?: string[];     // Components
  t?: string;       // Etymology type: 'ph' | 'i' | 'p'
  sem?: string;     // Semantic component
  pho?: string;     // Phonetic component
  hv?: string;      // Sino-Vietnamese
  lv?: number;      // HSK 3.0 level (1..9)
}

export interface SrsCharStatus {
  learned: boolean;
  isDue: boolean;
  lapses: number;
}

export interface ConstellationFilter {
  level?: 'all' | '1-3' | '4-6' | '7-9' | number;
  radical?: 'all' | string;
  mode?: 'all' | 'my_sky' | 'domino';
}

export interface ConstellationClusterMeta {
  radical: string;
  cx: number;
  cy: number;
  radius: number;
  count: number;
}

export interface ConstellationNode {
  char: string;
  x: number;
  y: number;
  radius: number;
  status: StarStatus;
  radical: string;
  radicalNameVi: string;
  ids: string;
  phonetic: string;
  semantic: string;
  components: string[];
  hanviet: string;
  level: number | null;
  lapses: number;
  isClusterLead: boolean;
  dominoRoot: string;
  dominoKind: 'phonetic' | 'component' | '';
  dominoReasonVi: string;
  dominoRelatives: string[];
}

export type EdgeKind = 'phonetic' | 'component' | 'radical';

export interface ConstellationEdge {
  from: string;
  to: string;
  kind: EdgeKind;
  isHighlighted: boolean;
  sameCluster: boolean;
}

export interface ConstellationGraph {
  nodes: ConstellationNode[];
  allNodes: ConstellationNode[];
  edges: ConstellationEdge[];
  clustersMeta: ConstellationClusterMeta[];
}

export interface DominoSuggestion {
  char: string;
  rootChar: string;
  kind: 'phonetic' | 'component' | '';
  reasonVi: string;
  hskLevel: number | null;
  level: number | null;
  pinyin: string;
  radical: string;
  relativeCount: number;
}

export interface ConstellationSummary {
  totalChars: number;
  unlockedCount: number;
  goldCount: number;
  silverCount: number;
  bronzeCount: number;
  dimmingCount: number;
  dominoReadyCount: number;
  dimmingChars: string[];
  dominoSuggestions: DominoSuggestion[];
  strongestRadical: {
    radical: string;
    nameVi: string;
    count: number;
  } | null;
}

export interface LabelCandidate {
  char: string;
  sx: number;
  sy: number;
  priority: number;
}

export const CONSTELLATION_PALETTE: Record<StarStatus, { core: string; halo: string }> = {
  gold: { core: '#fbbf24', halo: 'rgba(251, 191, 36, 0.24)' },
  silver: { core: '#e2e8f0', halo: 'rgba(226, 232, 240, 0.20)' },
  bronze: { core: '#fb923c', halo: 'rgba(251, 146, 60, 0.16)' },
  dimming: { core: '#f59e0b', halo: 'rgba(245, 158, 11, 0.45)' },
  domino_ready: { core: '#38bdf8', halo: 'rgba(56, 189, 248, 0.14)' },
  locked: { core: 'rgba(71, 85, 105, 0.45)', halo: 'rgba(71, 85, 105, 0)' },
};

export const STAR_Z_ORDER: ReadonlyArray<StarStatus> = [
  'locked',
  'domino_ready',
  'bronze',
  'silver',
  'dimming',
  'gold',
];

const GOLDEN_ANGLE = 2.3999632679;
const MAX_DEGREE_PER_STAR = 4;
const MAX_DEFAULT_EDGES = 650;
export const MAX_DOMINO_READY_STARS = 80;
export const MAX_DOMINO_PER_ROOT = 2;
const CLUSTER_PADDING_PX = 28;
const STAR_MIN_STEP_PX = 15;
const TRIVIAL_COMPONENTS = new Set(['一', '丨', '丶', '丿', '乙', '亅', '乚', '乛', '？', '?']);

const STATUS_CORE_SORT_ORDER: Record<StarStatus, number> = {
  gold: 0,
  silver: 1,
  bronze: 2,
  dimming: 3,
  domino_ready: 4,
  locked: 5,
};

const RADICAL_META_MAP: Map<string, { hanviet: string; meaning: string }> = (() => {
  const map = new Map<string, { hanviet: string; meaning: string }>();
  for (const item of KANGXI_RADICALS) {
    const info = { hanviet: item.hanviet, meaning: item.meaning };
    map.set(item.radical, info);
    if (Array.isArray(item.variants)) {
      for (const v of item.variants) {
        const clean = String(v).split('(')[0].trim();
        if (clean) map.set(clean, info);
      }
    }
  }
  return map;
})();

export function getRadicalNameVi(radical: string): string {
  const info = RADICAL_META_MAP.get(radical);
  return info ? info.hanviet : radical;
}

function getStarRadius(status: StarStatus, isClusterLead: boolean): number {
  switch (status) {
    case 'gold':
      return 8.5;
    case 'silver':
      return 7.0;
    case 'bronze':
      return 5.8;
    case 'dimming':
      return 6.6;
    case 'domino_ready':
      return 3.8;
    default:
      return isClusterLead ? 2.4 : 1.8;
  }
}

function isUnlockedStatus(status: StarStatus): boolean {
  return status === 'gold' || status === 'silver' || status === 'bronze' || status === 'dimming';
}

function isActiveDominoSource(status: StarStatus): boolean {
  return status === 'gold' || status === 'silver' || status === 'bronze';
}

function toEntryList(
  idsEntries: Map<string, CompactIdsEntry> | Record<string, CompactIdsEntry> | null | undefined
): Array<[string, CompactIdsEntry]> {
  if (!idsEntries) return [];
  if (idsEntries instanceof Map) {
    return Array.from(idsEntries.entries());
  }
  return Object.entries(idsEntries);
}

export function matchesLevelFilter(
  level: number | null,
  filterLevel: ConstellationFilter['level']
): boolean {
  if (!filterLevel || filterLevel === 'all') return true;
  if (typeof filterLevel === 'number') return level === filterLevel;
  if (filterLevel === '1-3') return level !== null && level >= 1 && level <= 3;
  if (filterLevel === '4-6') return level !== null && level >= 4 && level <= 6;
  if (filterLevel === '7-9') return level !== null && level >= 7 && level <= 9;
  return true;
}

function getEdgeKey(a: string, b: string): string {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

function sanitizeFinite(n: number): number {
  return Number.isFinite(n) ? n : 0;
}

/**
 * Deterministic pairwise circle packing separating radical clusters so no two
 * clusters overlap (dist >= r1 + r2 + padding).
 */
export function deterministicCirclePack(
  clusters: Array<{ radical: string; radius: number; count: number }>,
  padding = CLUSTER_PADDING_PX,
  maxPasses = 60
): ConstellationClusterMeta[] {
  if (clusters.length === 0) return [];

  const placed: ConstellationClusterMeta[] = [];
  let cumArea = 0;

  for (let i = 0; i < clusters.length; i += 1) {
    const c = clusters[i];
    const effR = c.radius + padding * 0.5;
    if (i === 0) {
      placed.push({ radical: c.radical, cx: 0, cy: 0, radius: c.radius, count: c.count });
      cumArea = Math.PI * effR * effR;
    } else {
      const approxR = Math.sqrt((cumArea + Math.PI * effR * effR) / Math.PI) * 1.18 + effR * 0.35;
      const theta = i * GOLDEN_ANGLE;
      placed.push({
        radical: c.radical,
        cx: sanitizeFinite(approxR * Math.cos(theta)),
        cy: sanitizeFinite(approxR * Math.sin(theta)),
        radius: c.radius,
        count: c.count,
      });
      cumArea += Math.PI * effR * effR;
    }
  }

  for (let pass = 0; pass < maxPasses; pass += 1) {
    let anyMoved = false;
    for (let i = 0; i < placed.length; i += 1) {
      const a = placed[i];
      for (let j = i + 1; j < placed.length; j += 1) {
        const b = placed[j];
        const minDist = a.radius + b.radius + padding;
        let dx = b.cx - a.cx;
        let dy = b.cy - a.cy;
        let dist = Math.hypot(dx, dy);
        if (dist < minDist) {
          anyMoved = true;
          if (dist < 0.001) {
            const angle = (i * 7 + j * 13) * GOLDEN_ANGLE;
            dx = Math.cos(angle);
            dy = Math.sin(angle);
            dist = 1;
          }
          const overlap = minDist - dist;
          const nx = dx / dist;
          const ny = dy / dist;
          if (i === 0) {
            // Keep anchor cluster 0 stationary for spatial memory
            b.cx = sanitizeFinite(b.cx + nx * (overlap + 0.5));
            b.cy = sanitizeFinite(b.cy + ny * (overlap + 0.5));
          } else {
            const push = overlap * 0.52 + 0.25;
            a.cx = sanitizeFinite(a.cx - nx * push);
            a.cy = sanitizeFinite(a.cy - ny * push);
            b.cx = sanitizeFinite(b.cx + nx * push);
            b.cy = sanitizeFinite(b.cy + ny * push);
          }
        }
      }
    }
    if (!anyMoved) break;
  }

  return placed;
}

/**
 * Build deterministic Radical Cluster + Golden Angle Spiral constellation graph
 * with dynamic sqrt(N) cluster radii, non-overlapping circle packing, and
 * tightened Domino unlock (phonetic/component only, HSK-bounded, <= 80 cap).
 */
export function buildConstellationGraph(
  idsEntries: Map<string, CompactIdsEntry> | Record<string, CompactIdsEntry>,
  masteryMap: Record<string, CharacterTierMasteryProgress | undefined> = {},
  srsDueMap: Record<string, SrsCharStatus | undefined> = {},
  filter: ConstellationFilter = {}
): ConstellationGraph {
  const rawList = toEntryList(idsEntries).filter(([ch]) => ch && /[\u4e00-\u9fff]/.test(ch));

  const statusByChar = new Map<string, StarStatus>();
  const entryByChar = new Map<string, CompactIdsEntry>();
  const clusters = new Map<string, string[]>();
  let maxUnlockedLevel = 0;

  // Pass 1: initial mastery & SRS status
  for (const [char, entry] of rawList) {
    const safeEntry = entry || {};
    entryByChar.set(char, safeEntry);

    const mastery = masteryMap?.[char];
    const srs = srsDueMap?.[char];
    const hasTier1 = Boolean(mastery?.tiersPassed?.tier1);
    const hasTier2 = Boolean(mastery?.tiersPassed?.tier2);
    const hasTier3 = Boolean(mastery?.tiersPassed?.tier3);
    const isLearned = hasTier1 || hasTier2 || hasTier3 || Boolean(srs?.learned);

    let status: StarStatus = 'locked';
    if (isLearned && (srs?.isDue || (srs?.lapses || 0) > 0)) {
      status = 'dimming';
    } else if (hasTier3) {
      status = 'gold';
    } else if (hasTier2) {
      status = 'silver';
    } else if (hasTier1 || srs?.learned) {
      status = 'bronze';
    }
    statusByChar.set(char, status);

    if (isUnlockedStatus(status) && typeof safeEntry.lv === 'number') {
      if (safeEntry.lv > maxUnlockedLevel) maxUnlockedLevel = safeEntry.lv;
    }

    const radical = safeEntry.r || char;
    const bucket = clusters.get(radical);
    if (bucket) bucket.push(char);
    else clusters.set(radical, [char]);
  }

  // Pass 2: index active unlocked stars by char / phonetic / non-radical component
  const unlockedByChar = new Set<string>();
  const unlockedByPhonetic = new Map<string, string[]>();
  const unlockedByComponent = new Map<string, string[]>();

  const pushIndex = (map: Map<string, string[]>, key: string, char: string) => {
    if (!key) return;
    const arr = map.get(key);
    if (arr) {
      if (arr.length < 10) arr.push(char);
    } else {
      map.set(key, [char]);
    }
  };

  for (const [char, status] of statusByChar.entries()) {
    if (!isActiveDominoSource(status)) continue;
    const entry = entryByChar.get(char) || {};
    unlockedByChar.add(char);
    if (entry.pho && !TRIVIAL_COMPONENTS.has(entry.pho)) {
      pushIndex(unlockedByPhonetic, entry.pho, char);
    }
    if (Array.isArray(entry.c)) {
      for (const comp of entry.c) {
        if (comp && comp !== entry.r && !TRIVIAL_COMPONENTS.has(comp)) {
          pushIndex(unlockedByComponent, comp, char);
        }
      }
    }
  }

  // Pass 3: tightened Domino candidate scoring (phonetic or non-radical component only, HSK-bounded)
  const maxDominoLevel = maxUnlockedLevel <= 2 ? 4 : Math.min(9, maxUnlockedLevel + 2);
  const dominoInfoByChar = new Map<
    string,
    { root: string; kind: 'phonetic' | 'component'; relatives: string[]; reasonVi: string; level: number }
  >();
  const dominoCandidates: Array<{
    char: string;
    kind: 'phonetic' | 'component';
    level: number;
    relCount: number;
  }> = [];

  for (const [char, status] of statusByChar.entries()) {
    if (status !== 'locked') continue;
    const entry = entryByChar.get(char) || {};
    const nodeLevel = typeof entry.lv === 'number' ? entry.lv : 9;
    if (nodeLevel > maxDominoLevel) continue;

    const radical = entry.r || char;
    const pho = entry.pho || '';
    const phoRelatives: string[] = [];
    if (pho && pho !== radical && !TRIVIAL_COMPONENTS.has(pho)) {
      if (unlockedByChar.has(pho)) phoRelatives.push(pho);
      for (const rel of unlockedByPhonetic.get(pho) || []) {
        if (rel !== char && !phoRelatives.includes(rel)) phoRelatives.push(rel);
      }
    }

    if (phoRelatives.length > 0) {
      const sliced = phoRelatives.slice(0, 6);
      dominoInfoByChar.set(char, {
        root: pho,
        kind: 'phonetic',
        relatives: sliced,
        reasonVi: `Chung gốc ${pho} với ${sliced.slice(0, 2).join(', ')}`,
        level: nodeLevel,
      });
      dominoCandidates.push({ char, kind: 'phonetic', level: nodeLevel, relCount: sliced.length });
      continue;
    }

    if (Array.isArray(entry.c)) {
      for (const comp of entry.c) {
        if (!comp || comp === radical || TRIVIAL_COMPONENTS.has(comp)) continue;
        const compList: string[] = [];
        if (unlockedByChar.has(comp)) compList.push(comp);
        for (const rel of unlockedByComponent.get(comp) || []) {
          if (rel !== char && !compList.includes(rel)) compList.push(rel);
        }
        if (compList.length > 0) {
          const sliced = compList.slice(0, 6);
          dominoInfoByChar.set(char, {
            root: comp,
            kind: 'component',
            relatives: sliced,
            reasonVi: `Chung gốc ${comp} với ${sliced.slice(0, 2).join(', ')}`,
            level: nodeLevel,
          });
          dominoCandidates.push({ char, kind: 'component', level: nodeLevel, relCount: sliced.length });
          break;
        }
      }
    }
  }

  // Promote at most MAX_DOMINO_READY_STARS (80), prioritized by HSK level asc -> phonetic -> relCount desc
  dominoCandidates.sort((a, b) => {
    if (a.level !== b.level) return a.level - b.level;
    if (a.kind !== b.kind) return a.kind === 'phonetic' ? -1 : 1;
    if (b.relCount !== a.relCount) return b.relCount - a.relCount;
    return (a.char.codePointAt(0) || 0) - (b.char.codePointAt(0) || 0);
  });

  for (let i = 0; i < Math.min(MAX_DOMINO_READY_STARS, dominoCandidates.length); i += 1) {
    statusByChar.set(dominoCandidates[i].char, 'domino_ready');
  }

  // Pass 4: dynamic cluster radius sqrt(N)*14 + deterministic non-overlapping circle packing
  const sortedClusters = Array.from(clusters.entries()).sort((a, b) => {
    const diff = b[1].length - a[1].length;
    if (diff !== 0) return diff;
    return (a[0].codePointAt(0) || 0) - (b[0].codePointAt(0) || 0);
  });

  const clustersMeta = deterministicCirclePack(
    sortedClusters.map(([radical, members]) => ({
      radical,
      radius: Math.max(26, Math.sqrt(members.length) * 14),
      count: members.length,
    }))
  );

  const allNodes: ConstellationNode[] = [];
  const nodeByChar = new Map<string, ConstellationNode>();

  for (let i = 0; i < sortedClusters.length; i += 1) {
    const [radical, members] = sortedClusters[i];
    const meta = clustersMeta[i];
    const radicalNameVi = getRadicalNameVi(radical);

    // Put unlocked stars closest to cluster core so they stand out cleanly
    members.sort((a, b) => {
      const sa = STATUS_CORE_SORT_ORDER[statusByChar.get(a) || 'locked'];
      const sb = STATUS_CORE_SORT_ORDER[statusByChar.get(b) || 'locked'];
      if (sa !== sb) return sa - sb;
      const la = entryByChar.get(a)?.lv ?? 9;
      const lb = entryByChar.get(b)?.lv ?? 9;
      if (la !== lb) return la - lb;
      return (a.codePointAt(0) || 0) - (b.codePointAt(0) || 0);
    });

    const maxInnerR = Math.max(12, meta.radius - 6);
    for (let j = 0; j < members.length; j += 1) {
      const char = members[j];
      const entry = entryByChar.get(char) || {};
      const status = statusByChar.get(char) || 'locked';
      const domino = status === 'domino_ready' ? dominoInfoByChar.get(char) : undefined;
      const isClusterLead = j === 0;

      const rawLocalR = j === 0 ? 0 : Math.max(STAR_MIN_STEP_PX, 12.2 * Math.sqrt(j));
      const localR = members.length === 1 ? 0 : Math.min(maxInnerR, rawLocalR);
      const localAngle = j * GOLDEN_ANGLE;
      const x = sanitizeFinite(meta.cx + localR * Math.cos(localAngle));
      const y = sanitizeFinite(meta.cy + localR * Math.sin(localAngle));

      const node: ConstellationNode = {
        char,
        x,
        y,
        radius: getStarRadius(status, isClusterLead),
        status,
        radical,
        radicalNameVi,
        ids: entry.d || char,
        phonetic: entry.pho || '',
        semantic: entry.sem || '',
        components: Array.isArray(entry.c) ? entry.c : [],
        hanviet: entry.hv || '',
        level: typeof entry.lv === 'number' ? entry.lv : null,
        lapses: Number(srsDueMap?.[char]?.lapses || 0),
        isClusterLead,
        dominoRoot: domino?.root || '',
        dominoKind: domino?.kind || '',
        dominoReasonVi: domino?.reasonVi || '',
        dominoRelatives: domino?.relatives || [],
      };

      allNodes.push(node);
      nodeByChar.set(char, node);
    }
  }

  // Pass 5: apply display filters
  const filteredNodes = allNodes.filter((node) => {
    if (!matchesLevelFilter(node.level, filter.level)) return false;
    if (filter.radical && filter.radical !== 'all' && node.radical !== filter.radical) return false;
    if (filter.mode === 'my_sky' && !isUnlockedStatus(node.status)) return false;
    if (filter.mode === 'domino' && !isUnlockedStatus(node.status) && node.status !== 'domino_ready') {
      return false;
    }
    return true;
  });

  const visibleSet = new Set(filteredNodes.map((n) => n.char));

  // Pass 6: smart anti-spaghetti edges with explicit `sameCluster` tag
  const edges: ConstellationEdge[] = [];
  const edgeKeys = new Set<string>();
  const degree = new Map<string, number>();

  const tryAddEdge = (from: string, to: string, kind: EdgeKind, isHighlighted: boolean): boolean => {
    if (edges.length >= MAX_DEFAULT_EDGES) return false;
    if (from === to || !visibleSet.has(from) || !visibleSet.has(to)) return false;
    const key = getEdgeKey(from, to);
    if (edgeKeys.has(key)) return false;
    const dFrom = degree.get(from) || 0;
    const dTo = degree.get(to) || 0;
    if (dFrom >= MAX_DEGREE_PER_STAR || dTo >= MAX_DEGREE_PER_STAR) return false;

    const nFrom = nodeByChar.get(from);
    const nTo = nodeByChar.get(to);
    if (!nFrom || !nTo) return false;

    edgeKeys.add(key);
    degree.set(from, dFrom + 1);
    degree.set(to, dTo + 1);
    edges.push({
      from,
      to,
      kind,
      isHighlighted,
      sameCluster: nFrom.radical === nTo.radical,
    });
    return true;
  };

  // Priority A: intra-cluster hub edges (clean overview astronomy lines)
  for (const [, members] of sortedClusters) {
    if (edges.length >= MAX_DEFAULT_EDGES) break;
    const visibleMembers = members.filter((c) => visibleSet.has(c));
    if (visibleMembers.length < 2) continue;
    const hub = visibleMembers[0];
    for (let k = 1; k < Math.min(visibleMembers.length, 5); k += 1) {
      tryAddEdge(hub, visibleMembers[k], 'radical', false);
    }
  }

  // Priority B: unlocked <-> domino_ready links (visible when focused / tested)
  for (const node of filteredNodes) {
    if (edges.length >= MAX_DEFAULT_EDGES) break;
    if (node.status !== 'domino_ready' || node.dominoRelatives.length === 0) continue;
    const kind: EdgeKind = node.dominoKind === 'phonetic' ? 'phonetic' : 'component';
    for (const rel of node.dominoRelatives) {
      tryAddEdge(rel, node.char, kind, true);
    }
  }

  // Priority C: intra-phonetic groups among visible stars
  const phoneticBuckets = new Map<string, ConstellationNode[]>();
  for (const node of filteredNodes) {
    if (node.phonetic && !TRIVIAL_COMPONENTS.has(node.phonetic)) {
      const list = phoneticBuckets.get(node.phonetic);
      if (list) list.push(node);
      else phoneticBuckets.set(node.phonetic, [node]);
    }
  }
  for (const [pho, bucket] of phoneticBuckets.entries()) {
    if (edges.length >= MAX_DEFAULT_EDGES) break;
    const anchor = visibleSet.has(pho) ? nodeByChar.get(pho) : bucket[0];
    if (!anchor) continue;
    for (const member of bucket) {
      if (edges.length >= MAX_DEFAULT_EDGES) break;
      tryAddEdge(anchor.char, member.char, 'phonetic', isUnlockedStatus(anchor.status) || isUnlockedStatus(member.status));
    }
  }

  return {
    nodes: filteredNodes,
    allNodes,
    edges,
    clustersMeta,
  };
}

/**
 * Find up to `limit` direct phonetic / component / radical relatives for a clicked star.
 */
export function getDirectNeighborsForStar(
  targetChar: string,
  nodes: ReadonlyArray<ConstellationNode>,
  limit = 6
): Array<{ char: string; kind: EdgeKind; status: StarStatus }> {
  const target = nodes.find((n) => n.char === targetChar);
  if (!target) return [];

  const result: Array<{ char: string; kind: EdgeKind; status: StarStatus }> = [];
  const seen = new Set<string>([targetChar]);

  const addCandidate = (n: ConstellationNode, kind: EdgeKind) => {
    if (result.length >= limit || seen.has(n.char)) return;
    seen.add(n.char);
    result.push({ char: n.char, kind, status: n.status });
  };

  if (target.phonetic && !TRIVIAL_COMPONENTS.has(target.phonetic)) {
    for (const n of nodes) {
      if (n.char === target.phonetic || n.phonetic === target.phonetic) addCandidate(n, 'phonetic');
    }
  }
  for (const n of nodes) {
    if (n.phonetic === target.char) addCandidate(n, 'phonetic');
  }

  const targetComps = target.components.filter((c) => c && c !== target.radical && !TRIVIAL_COMPONENTS.has(c));
  if (targetComps.length > 0 && result.length < limit) {
    for (const n of nodes) {
      if (n.components.some((c) => targetComps.includes(c))) addCandidate(n, 'component');
    }
  }

  if (result.length < limit) {
    for (const n of nodes) {
      if (n.radical === target.radical) addCandidate(n, 'radical');
    }
  }

  return result;
}

/**
 * Edge visibility policy:
 * - Overview (`!focusChar`): ONLY short intra-cluster edges (zero cross-cluster spiderweb).
 * - Focus (`focusChar`): all direct neighbor rays of that star (including cross-cluster Domino rays).
 */
export function getVisibleEdgesForView(
  edges: ReadonlyArray<ConstellationEdge>,
  nodes: ReadonlyArray<ConstellationNode>,
  focusChar: string | null
): ConstellationEdge[] {
  if (!focusChar) {
    return edges.filter((e) => e.sameCluster);
  }

  const nodeByChar = new Map(nodes.map((n) => [n.char, n]));
  const focusNode = nodeByChar.get(focusChar);
  if (!focusNode) return [];

  const neighbors = getDirectNeighborsForStar(focusChar, nodes, 12);
  return neighbors.map((rel) => {
    const rn = nodeByChar.get(rel.char);
    return {
      from: focusChar,
      to: rel.char,
      kind: rel.kind,
      isHighlighted: isUnlockedStatus(rel.status) || rel.status === 'domino_ready',
      sameCluster: Boolean(rn && rn.radical === focusNode.radical),
    };
  });
}

/**
 * Screen-space label collision guard: keeps highest-priority labels and drops
 * any label closer than (minBoxW × minBoxH) to an already placed label.
 */
export function filterNonOverlappingLabels(
  candidates: ReadonlyArray<LabelCandidate>,
  minBoxW = 22,
  minBoxH = 22
): LabelCandidate[] {
  const sorted = [...candidates].sort((a, b) => b.priority - a.priority);
  const placed: LabelCandidate[] = [];

  for (const cand of sorted) {
    let collides = false;
    for (const existing of placed) {
      if (
        Math.abs(cand.sx - existing.sx) < minBoxW &&
        Math.abs(cand.sy - existing.sy) < minBoxH
      ) {
        collides = true;
        break;
      }
    }
    if (!collides) {
      placed.push(cand);
    }
  }

  return placed;
}

/**
 * Compute constellation counters, retention dimming queue (top 5 by lapses),
 * diversified Domino suggestions (HSK asc -> phonetic -> relCount desc, max 2/root),
 * and strongest unlocked radical.
 */
export function computeConstellationSummary(
  nodes: ReadonlyArray<ConstellationNode>,
  _edges: ReadonlyArray<ConstellationEdge> = [],
  pinyinLookup?: (char: string) => string
): ConstellationSummary {
  let goldCount = 0;
  let silverCount = 0;
  let bronzeCount = 0;
  let dimmingCount = 0;
  let dominoReadyCount = 0;

  const dimmingNodes: ConstellationNode[] = [];
  const dominoNodes: ConstellationNode[] = [];
  const radicalCounts = new Map<string, { nameVi: string; count: number }>();

  for (const n of nodes) {
    if (n.status === 'gold') goldCount += 1;
    else if (n.status === 'silver') silverCount += 1;
    else if (n.status === 'bronze') bronzeCount += 1;
    else if (n.status === 'dimming') {
      dimmingCount += 1;
      dimmingNodes.push(n);
    } else if (n.status === 'domino_ready') {
      dominoReadyCount += 1;
      dominoNodes.push(n);
    }

    if (isUnlockedStatus(n.status)) {
      const existing = radicalCounts.get(n.radical);
      if (existing) existing.count += 1;
      else radicalCounts.set(n.radical, { nameVi: n.radicalNameVi, count: 1 });
    }
  }

  dimmingNodes.sort((a, b) => {
    if (b.lapses !== a.lapses) return b.lapses - a.lapses;
    return (a.level ?? 9) - (b.level ?? 9);
  });

  dominoNodes.sort((a, b) => {
    const la = a.level ?? 9;
    const lb = b.level ?? 9;
    if (la !== lb) return la - lb;
    if (a.dominoKind !== b.dominoKind) return a.dominoKind === 'phonetic' ? -1 : 1;
    if (b.dominoRelatives.length !== a.dominoRelatives.length) {
      return b.dominoRelatives.length - a.dominoRelatives.length;
    }
    return (a.char.codePointAt(0) || 0) - (b.char.codePointAt(0) || 0);
  });

  // Root Diversity Cap: max 2 suggestions sharing the same rootChar in top 8
  const rootUsage = new Map<string, number>();
  const dominoSuggestions: DominoSuggestion[] = [];
  for (const n of dominoNodes) {
    if (dominoSuggestions.length >= 8) break;
    const rootKey = n.dominoRoot || n.radical;
    const used = rootUsage.get(rootKey) || 0;
    if (used >= MAX_DOMINO_PER_ROOT) continue;
    rootUsage.set(rootKey, used + 1);
    dominoSuggestions.push({
      char: n.char,
      rootChar: rootKey,
      kind: n.dominoKind,
      reasonVi: n.dominoReasonVi,
      hskLevel: n.level,
      level: n.level,
      pinyin: pinyinLookup ? pinyinLookup(n.char) || '' : '',
      radical: n.radical,
      relativeCount: n.dominoRelatives.length,
    });
  }

  let strongestRadical: ConstellationSummary['strongestRadical'] = null;
  for (const [radical, info] of radicalCounts.entries()) {
    if (!strongestRadical || info.count > strongestRadical.count) {
      strongestRadical = { radical, nameVi: info.nameVi, count: info.count };
    }
  }

  return {
    totalChars: nodes.length,
    unlockedCount: goldCount + silverCount + bronzeCount + dimmingCount,
    goldCount,
    silverCount,
    bronzeCount,
    dimmingCount,
    dominoReadyCount,
    dimmingChars: dimmingNodes.slice(0, 5).map((n) => n.char),
    dominoSuggestions,
    strongestRadical,
  };
}

export const CONSTELLATION_MILESTONES = [
  10, 30, 50, 100, 200, 350, 500, 800, 1200, 1800, 2400, 3000,
] as const;

export interface MilestoneProgress {
  label: string;
  current: number;
  target: number;
  remaining: number;
  overallPct: number;
  goldPct: number;
  silverPct: number;
  bronzePct: number;
  goldCount: number;
  silverCount: number;
  bronzeCount: number;
  isMilestoneMode: boolean;
}

export interface RadicalClusterProgress {
  radical: string;
  radicalNameVi: string;
  total: number;
  unlocked: number;
  gold: number;
  silver: number;
  bronze: number;
  remaining: number;
  overallPct: number;
  goldPct: number;
  silverPct: number;
  bronzePct: number;
}

function computeSegmentedPcts(
  goldCount: number,
  silverCount: number,
  bronzeCount: number,
  target: number
): { goldPct: number; silverPct: number; bronzePct: number } {
  const g = Math.max(0, Number.isFinite(goldCount) ? goldCount : 0);
  const s = Math.max(0, Number.isFinite(silverCount) ? silverCount : 0);
  const b = Math.max(0, Number.isFinite(bronzeCount) ? bronzeCount : 0);
  const safeTarget = Number.isFinite(target) ? target : 0;
  if (safeTarget <= 0) {
    return { goldPct: 0, silverPct: 0, bronzePct: 0 };
  }

  let rawG = (g / safeTarget) * 100;
  let rawS = (s / safeTarget) * 100;
  let rawB = (b / safeTarget) * 100;
  const rawTotal = rawG + rawS + rawB;
  if (rawTotal > 100) {
    const scale = 100 / rawTotal;
    rawG *= scale;
    rawS *= scale;
    rawB *= scale;
  }

  let goldPct = Math.round(rawG * 10) / 10;
  let silverPct = Math.round(rawS * 10) / 10;
  let bronzePct = Math.round(rawB * 10) / 10;

  while (Math.round((goldPct + silverPct + bronzePct) * 10) > 1000) {
    if (goldPct >= silverPct && goldPct >= bronzePct && goldPct > 0) {
      goldPct = Math.round((goldPct - 0.1) * 10) / 10;
    } else if (silverPct >= bronzePct && silverPct > 0) {
      silverPct = Math.round((silverPct - 0.1) * 10) / 10;
    } else if (bronzePct > 0) {
      bronzePct = Math.round((bronzePct - 0.1) * 10) / 10;
    } else {
      break;
    }
  }

  return { goldPct, silverPct, bronzePct };
}

/**
 * Compute short-term milestone or HSK level-band segmented 3-color progress.
 * Includes `dimming` SRS-due stars in the bronze segment so progress never drops.
 */
export function computeMilestoneProgress(
  summary: Partial<ConstellationSummary> | null | undefined,
  scopeMode: ConstellationFilter['level'] | 'my_sky' | string = 'all'
): MilestoneProgress {
  const normalizedScope = typeof scopeMode === 'string' ? scopeMode.trim().toLowerCase() : '';
  let bandLabel: string | null = null;
  if (normalizedScope === '1-3' || normalizedScope === 'hsk 1–3' || normalizedScope === 'hsk 1-3') {
    bandLabel = 'HSK 1–3';
  } else if (normalizedScope === '4-6' || normalizedScope === 'hsk 4–6' || normalizedScope === 'hsk 4-6') {
    bandLabel = 'HSK 4–6';
  } else if (normalizedScope === '7-9' || normalizedScope === 'hsk 7–9' || normalizedScope === 'hsk 7-9') {
    bandLabel = 'HSK 7–9';
  }

  const totalChars = Math.max(0, Number(summary?.totalChars || 0) || 0);
  const goldCount = Math.max(0, Number(summary?.goldCount || 0) || 0);
  const silverCount = Math.max(0, Number(summary?.silverCount || 0) || 0);
  const dimmingRaw = summary?.dimmingCount ?? summary?.dimmingChars?.length ?? 0;
  const dimmingCount = Math.max(0, Number(dimmingRaw || 0) || 0);
  const bronzeCount = Math.max(0, (Number(summary?.bronzeCount || 0) || 0) + dimmingCount);
  const fallbackUnlocked = goldCount + silverCount + bronzeCount;
  const current = Math.max(0, Number(summary?.unlockedCount ?? fallbackUnlocked) || 0);

  const isMilestoneMode = !(bandLabel && totalChars > 0);
  const target = isMilestoneMode
    ? CONSTELLATION_MILESTONES.find((m) => m > current) ?? 3000
    : totalChars;
  const label = isMilestoneMode ? `Mốc ${target} sao` : `Tiến độ ${bandLabel}`;

  const remaining = Math.max(0, target - current);
  const overallPct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
  const { goldPct, silverPct, bronzePct } = computeSegmentedPcts(
    goldCount,
    silverCount,
    bronzeCount,
    target
  );

  return {
    label,
    current,
    target,
    remaining,
    overallPct,
    goldPct,
    silverPct,
    bronzePct,
    goldCount,
    silverCount,
    bronzeCount,
    isMilestoneMode,
  };
}

/**
 * Compute segmented 3-color completion progress for a single radical cluster.
 * Always counts `dimming` stars inside `unlocked` / `bronze`.
 */
export function computeRadicalClusterProgress(
  nodes: ReadonlyArray<ConstellationNode> | null | undefined,
  radicalChar: string,
  radicalNameVi = ''
): RadicalClusterProgress | null {
  if (!Array.isArray(nodes) || !radicalChar) return null;
  const clusterNodes = nodes.filter((n) => n.radical === radicalChar);
  const total = clusterNodes.length;
  if (total === 0) return null;

  let gold = 0;
  let silver = 0;
  let bronze = 0;
  for (const n of clusterNodes) {
    if (n.status === 'gold') gold += 1;
    else if (n.status === 'silver') silver += 1;
    else if (n.status === 'bronze' || n.status === 'dimming') bronze += 1;
  }

  const unlocked = gold + silver + bronze;
  const remaining = Math.max(0, total - unlocked);
  const overallPct = Math.min(100, Math.round((unlocked / total) * 100));
  const { goldPct, silverPct, bronzePct } = computeSegmentedPcts(gold, silver, bronze, total);
  const resolvedNameVi = (radicalNameVi || '').trim() || getRadicalNameVi(radicalChar);

  return {
    radical: radicalChar,
    radicalNameVi: resolvedNameVi,
    total,
    unlocked,
    gold,
    silver,
    bronze,
    remaining,
    overallPct,
    goldPct,
    silverPct,
    bronzePct,
  };
}

/**
 * Pick the most meaningful default star when opening the constellation page.
 * Priority: dimming -> domino -> gold/silver/bronze -> '人' -> first node.
 */
export function pickDefaultSelectedStar(
  summary: ConstellationSummary,
  nodes: ReadonlyArray<ConstellationNode>
): string | null {
  if (summary.dimmingChars.length > 0) return summary.dimmingChars[0];
  if (summary.dominoSuggestions.length > 0) return summary.dominoSuggestions[0].char;
  const firstUnlocked = nodes.find((n) => isActiveDominoSource(n.status));
  if (firstUnlocked) return firstUnlocked.char;
  const ren = nodes.find((n) => n.char === '人');
  if (ren) return ren.char;
  return nodes[0]?.char || null;
}

/**
 * Find nearest star within `hitRadius` in world coordinates.
 */
export function findNearestStarAtWorldPoint(
  nodes: ReadonlyArray<ConstellationNode>,
  wx: number,
  wy: number,
  hitRadius: number
): ConstellationNode | null {
  if (!Array.isArray(nodes) || nodes.length === 0 || !Number.isFinite(wx) || !Number.isFinite(wy)) {
    return null;
  }

  let best: ConstellationNode | null = null;
  let bestDist = hitRadius;

  for (const node of nodes) {
    const dx = node.x - wx;
    const dy = node.y - wy;
    const dist = Math.hypot(dx, dy);
    if (dist <= bestDist) {
      bestDist = dist;
      best = node;
    }
  }

  return best;
}

/**
 * Draw a 1200×630 shareable achievement poster on a Canvas 2D element,
 * using the exact same astronomical palette, Z-order, and overview edges.
 */
export function renderConstellationMilestoneCanvas(
  canvas: HTMLCanvasElement,
  nodes: ReadonlyArray<ConstellationNode>,
  edges: ReadonlyArray<ConstellationEdge>,
  summary: ConstellationSummary,
  displayName = ''
): void {
  const width = 1200;
  const height = 630;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0B1120');
  bg.addColorStop(0.55, '#131D33');
  bg.addColorStop(1, '#1E293B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(860, 315, 20, 860, 315, 340);
  glow.addColorStop(0, 'rgba(251, 191, 36, 0.14)');
  glow.addColorStop(0.55, 'rgba(56, 189, 248, 0.08)');
  glow.addColorStop(1, 'rgba(11, 17, 32, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  let minX = -300;
  let maxX = 300;
  let minY = -300;
  let maxY = 300;
  if (nodes.length > 0) {
    minX = Infinity;
    maxX = -Infinity;
    minY = Infinity;
    maxY = -Infinity;
    for (const n of nodes) {
      if (n.x < minX) minX = n.x;
      if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.y > maxY) maxY = n.y;
    }
  }
  const spanX = Math.max(100, maxX - minX);
  const spanY = Math.max(100, maxY - minY);
  const mapCx = 860;
  const mapCy = 315;
  const scale = Math.min(540 / spanX, 490 / spanY);
  const worldMidX = (minX + maxX) / 2;
  const worldMidY = (minY + maxY) / 2;

  const nodePos = new Map<string, { px: number; py: number }>();
  const nodesByStatus = new Map<StarStatus, ConstellationNode[]>();
  for (const s of STAR_Z_ORDER) nodesByStatus.set(s, []);

  for (const n of nodes) {
    nodePos.set(n.char, {
      px: mapCx + (n.x - worldMidX) * scale,
      py: mapCy + (n.y - worldMidY) * scale,
    });
    nodesByStatus.get(n.status)?.push(n);
  }

  // Draw only intra-cluster overview edges
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
  for (const e of getVisibleEdgesForView(edges, nodes, null)) {
    const p1 = nodePos.get(e.from);
    const p2 = nodePos.get(e.to);
    if (!p1 || !p2) continue;
    ctx.beginPath();
    ctx.moveTo(p1.px, p1.py);
    ctx.lineTo(p2.px, p2.py);
    ctx.stroke();
  }

  // Draw stars in strict Z-order using shared astronomical palette
  for (const status of STAR_Z_ORDER) {
    const pal = CONSTELLATION_PALETTE[status];
    const group = nodesByStatus.get(status) || [];
    for (const n of group) {
      const pos = nodePos.get(n.char);
      if (!pos) continue;
      const r =
        status === 'gold'
          ? 5.0
          : status === 'silver'
            ? 4.2
            : status === 'bronze'
              ? 3.4
              : status === 'dimming'
                ? 3.8
                : status === 'domino_ready'
                  ? 2.8
                  : 1.5;

      if (status === 'dimming') {
        ctx.strokeStyle = pal.halo;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(pos.px, pos.py, r + 3.5, 0, Math.PI * 2);
        ctx.stroke();
      } else if (status !== 'locked') {
        ctx.fillStyle = pal.halo;
        ctx.beginPath();
        ctx.arc(pos.px, pos.py, r + 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = pal.core;
      ctx.beginPath();
      ctx.arc(pos.px, pos.py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const safeName = (displayName || '').trim() || 'NGƯỜI HỌC HANZIGO';
  const todayStr = new Date().toISOString().slice(0, 10);

  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('HANZIGO · BẢN ĐỒ CHÒM SAO HÁN TỰ', 64, 108);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('CHÒM SAO HÁN TỰ CỦA', 64, 168);
  ctx.fillStyle = '#fb923c';
  ctx.fillText(safeName.toUpperCase().slice(0, 24), 64, 214);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = 'bold 46px sans-serif';
  ctx.fillText(
    `${summary.unlockedCount.toLocaleString('vi-VN')} / ${summary.totalChars.toLocaleString('vi-VN')}`,
    64,
    298
  );
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '20px sans-serif';
  ctx.fillText('Hán tự đã thắp sáng', 64, 332);

  ctx.font = 'bold 18px sans-serif';
  ctx.fillStyle = '#fbbf24';
  ctx.fillText(`● Vàng (Viết mù): ${summary.goldCount}`, 64, 400);
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText(`● Bạc (Nhớ nét): ${summary.silverCount}`, 64, 434);
  ctx.fillStyle = '#fb923c';
  ctx.fillText(`● Đồng (Tập đồ): ${summary.bronzeCount}`, 64, 468);

  if (summary.strongestRadical) {
    ctx.fillStyle = '#93C5FD';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText(
      `Chòm sao sáng nhất: Bộ ${summary.strongestRadical.radical} (${summary.strongestRadical.nameVi}) · ${summary.strongestRadical.count} chữ`,
      64,
      522
    );
  }

  ctx.fillStyle = '#94A3B8';
  ctx.font = '15px sans-serif';
  ctx.fillText(`Ngày lưu: ${todayStr}  ·  www.hanzigo.io.vn`, 64, 574);
}
