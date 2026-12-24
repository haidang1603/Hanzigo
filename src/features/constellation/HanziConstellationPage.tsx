import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Download,
  PenTool,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import SectionSubNavTabs from '../../components/common/SectionSubNavTabs.jsx';
import { HanziConstellationCanvas } from './HanziConstellationCanvas.tsx';
import {
  buildConstellationGraph,
  computeConstellationSummary,
  computeMilestoneProgress,
  computeRadicalClusterProgress,
  getDirectNeighborsForStar,
  matchesLevelFilter,
  pickDefaultSelectedStar,
  renderConstellationMilestoneCanvas,
  type CompactIdsEntry,
  type ConstellationFilter,
  type SrsCharStatus,
  type StarStatus,
} from '../../utils/hanziConstellationEngine.ts';
import {
  buildWritingPracticeHash,
  readUserTierMasteryMap,
  type CharacterTierMasteryProgress,
} from '../../utils/hanziWritingEngine.ts';
import { preloadHanziIdsDataset } from '../../services/hanziDecompositionLoader.js';
import {
  getHanziDecomposition,
  HANZI_DECOMPOSITION_DATABASE,
} from '../../data/hanziDecomposition.js';
import { listVocabItems } from '../../services/vocabWorkspaceService.ts';
import { lookupUnifiedChineseWordAsync } from '../../services/lexiconDatabaseService.js';
import { lookupUnifiedChineseWord } from '../../services/unifiedLookupService.js';
import { supabase, isSupabaseConfigured } from '../../supabase/config.js';
import { speakChinese, playClickSound } from '../../utils/audio.js';

interface HanziConstellationPageProps {
  user?: { id?: string | null; uid?: string | null; name?: string | null; full_name?: string | null; email?: string | null } | null;
  setActiveTab?: (tab: string) => void;
}

const STATUS_BADGE_MAP: Record<StarStatus, { label: string; className: string }> = {
  gold: { label: 'Sao Vàng · Viết mù', className: 'bg-amber-100 text-amber-800 border-amber-300' },
  silver: { label: 'Sao Bạc · Nhớ nét', className: 'bg-slate-200 text-slate-800 border-slate-300' },
  bronze: { label: 'Sao Đồng · Tập đồ', className: 'bg-orange-100 text-orange-800 border-orange-300' },
  dimming: { label: 'Sắp tắt · Cần ôn', className: 'bg-amber-100 text-amber-800 border-amber-300' },
  domino_ready: { label: 'Sẵn sàng Domino', className: 'bg-sky-100 text-sky-800 border-sky-300' },
  locked: { label: 'Chưa mở khóa', className: 'bg-slate-100 text-slate-600 border-slate-200' },
};

const LEVEL_FILTERS: Array<{ id: ConstellationFilter['level']; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: '1-3', label: 'HSK 1–3' },
  { id: '4-6', label: 'HSK 4–6' },
  { id: '7-9', label: 'HSK 7–9' },
];

function buildFallbackEntriesFromTier1(): Map<string, CompactIdsEntry> {
  const map = new Map<string, CompactIdsEntry>();
  for (const [char, raw] of Object.entries(HANZI_DECOMPOSITION_DATABASE || {})) {
    if (!/[\u4e00-\u9fff]/.test(char)) continue;
    const item = raw as Record<string, unknown>;
    map.set(char, {
      r: typeof item.radical === 'string' ? item.radical : char,
      d: typeof item.ids === 'string' ? item.ids : char,
      c: Array.isArray(item.components) ? item.components.map(String) : [],
      hv: typeof item.hanviet === 'string' ? item.hanviet : '',
      lv: typeof item.hskLevel === 'number' ? item.hskLevel : undefined,
    });
  }
  return map;
}

export default function HanziConstellationPage({
  user = null,
  setActiveTab = undefined,
}: HanziConstellationPageProps) {
  const [idsEntries, setIdsEntries] = useState<Map<string, CompactIdsEntry> | null>(null);
  const [masteryMap, setMasteryMap] = useState<Record<string, CharacterTierMasteryProgress>>({});
  const [srsDueMap, setSrsDueMap] = useState<Record<string, SrsCharStatus>>({});
  const [isLoading, setIsLoading] = useState(true);

  const [levelFilter, setLevelFilter] = useState<ConstellationFilter['level']>('all');
  const [onlyMySky, setOnlyMySky] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [selectedChar, setSelectedChar] = useState<string | null>(null);
  const [focusTarget, setFocusTarget] = useState<{ char: string; nonce: number } | null>(null);
  const [lookupInfo, setLookupInfo] = useState<{
    pinyin?: string;
    sinoVietnamese?: string;
    meaningVi?: string;
  } | null>(null);
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  // Load 3 independent data sources cleanly & isolate strictly by user
  useEffect(() => {
    let active = true;
    setIsLoading(true);

    const loadAll = async () => {
      // 1. Lazy IDS 3,000 dataset (falls back smoothly to 325 Tier-1 chars if offline)
      const loadedIds = await preloadHanziIdsDataset();
      const resolvedIds =
        loadedIds && loadedIds.size > 0
          ? (loadedIds as Map<string, CompactIdsEntry>)
          : buildFallbackEntriesFromTier1();

      // 2. Writing mastery (local scoped by userId + optional Supabase sync)
      const localMastery = { ...readUserTierMasteryMap(user) };
      const uid = user?.id || user?.uid || null;
      if (uid && isSupabaseConfigured && supabase) {
        try {
          const { data } = await supabase
            .from('hanzi_character_mastery')
            .select('character, best_accuracy, total_attempts, is_mastered')
            .eq('user_id', uid)
            .limit(1000);
          if (Array.isArray(data)) {
            for (const row of data) {
              const ch = String(row.character || '').trim();
              if (!ch) continue;
              const prev = localMastery[ch];
              const isMastered = Boolean(row.is_mastered);
              localMastery[ch] = {
                character: ch,
                bestAccuracy: Math.max(prev?.bestAccuracy || 0, Number(row.best_accuracy || 0)),
                totalAttempts: Math.max(prev?.totalAttempts || 0, Number(row.total_attempts || 0)),
                totalMistakes: prev?.totalMistakes || 0,
                tiersPassed: {
                  tier1: Boolean(prev?.tiersPassed?.tier1 || Number(row.total_attempts || 0) > 0),
                  tier2: Boolean(prev?.tiersPassed?.tier2 || isMastered),
                  tier3: Boolean(prev?.tiersPassed?.tier3 || isMastered),
                },
                isMastered: Boolean(prev?.isMastered || isMastered),
                masteryStatusLabel: prev?.masteryStatusLabel || (isMastered ? 'Thành thạo viết mù' : 'Đang rèn luyện'),
                lastPracticedAt: prev?.lastPracticedAt || new Date().toISOString(),
              };
            }
          }
        } catch {
          // non-fatal offline fallback
        }
      }

      // 3. SRS Workspace due & lapses status scoped by user
      const srsMap: Record<string, SrsCharStatus> = {};
      try {
        const vocabItems = await listVocabItems(user);
        const nowMs = Date.now();
        for (const item of vocabItems || []) {
          const dueMs = item.next_review_at ? Date.parse(item.next_review_at) : Infinity;
          const isDue = Number.isFinite(dueMs) && dueMs <= nowMs;
          const lapses = Number(item.lapses || 0);
          const chars = Array.from(String(item.simplified || '')).filter((c) => /[\u4e00-\u9fff]/.test(c));
          for (const ch of chars) {
            const prev = srsMap[ch];
            srsMap[ch] = {
              learned: true,
              isDue: Boolean(prev?.isDue || isDue),
              lapses: Math.max(prev?.lapses || 0, lapses),
            };
          }
        }
      } catch {
        // non-fatal fallback
      }

      if (!active) return;
      setIdsEntries(resolvedIds);
      setMasteryMap(localMastery);
      setSrsDueMap(srsMap);
      setIsLoading(false);
    };

    void loadAll();
    return () => {
      active = false;
    };
  }, [user]);

  const filter = useMemo<ConstellationFilter>(
    () => ({
      level: levelFilter,
      mode: onlyMySky ? 'my_sky' : 'all',
    }),
    [levelFilter, onlyMySky]
  );

  const graph = useMemo(() => {
    if (!idsEntries) return { nodes: [], allNodes: [], edges: [] };
    return buildConstellationGraph(idsEntries, masteryMap, srsDueMap, filter);
  }, [idsEntries, masteryMap, srsDueMap, filter]);

  const summary = useMemo(
    () =>
      computeConstellationSummary(
        graph.allNodes,
        graph.edges,
        (ch) => lookupUnifiedChineseWord(ch)?.pinyin || ''
      ),
    [graph.allNodes, graph.edges]
  );

  const scopedSummary = useMemo(() => {
    if (levelFilter === 'all') return summary;
    const bandNodes = graph.allNodes.filter((n) => matchesLevelFilter(n.level, levelFilter));
    return computeConstellationSummary(bandNodes, []);
  }, [graph.allNodes, levelFilter, summary]);

  const milestoneProgress = useMemo(
    () => computeMilestoneProgress(scopedSummary, levelFilter),
    [scopedSummary, levelFilter]
  );

  const selectedNode = useMemo(() => {
    if (!selectedChar) return null;
    return graph.allNodes.find((n) => n.char === selectedChar) || null;
  }, [selectedChar, graph.allNodes]);

  const radicalProgress = useMemo(
    () =>
      selectedNode
        ? computeRadicalClusterProgress(
            graph.allNodes,
            selectedNode.radical,
            selectedNode.radicalNameVi
          )
        : null,
    [graph.allNodes, selectedNode]
  );

  const selectedDecomp = useMemo(
    () => (selectedChar ? getHanziDecomposition(selectedChar) : null),
    [selectedChar]
  );

  const selectedNeighbors = useMemo(() => {
    if (!selectedChar) return [];
    return getDirectNeighborsForStar(selectedChar, graph.allNodes, 6);
  }, [selectedChar, graph.allNodes]);

  // Always auto-select a representative star on initial load so the detail card is populated immediately
  useEffect(() => {
    if (!isLoading && !selectedChar && graph.allNodes.length > 0) {
      const picked = pickDefaultSelectedStar(summary, graph.allNodes);
      if (picked) {
        setSelectedChar(picked);
      }
    }
  }, [isLoading, selectedChar, summary, graph.allNodes]);

  // Async 2-tier dictionary info for selected star
  useEffect(() => {
    let active = true;
    setLookupInfo(null);
    if (!selectedChar) return undefined;

    void lookupUnifiedChineseWordAsync(selectedChar).then((res) => {
      if (!active || !res) return;
      setLookupInfo({
        pinyin: String(res.pinyin || ''),
        sinoVietnamese: String(res.sinoVietnamese || res.hanViet || ''),
        meaningVi: String(res.meaningVi || res.meaning || ''),
      });
    });

    return () => {
      active = false;
    };
  }, [selectedChar]);

  const focusStar = useCallback((char: string) => {
    setSelectedChar(char);
    setFocusTarget((prev) => ({ char, nonce: (prev?.nonce || 0) + 1 }));
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchInput(val);
    const match = Array.from(val).find((c) => /[\u4e00-\u9fff]/.test(c));
    if (match && graph.allNodes.some((n) => n.char === match)) {
      focusStar(match);
    }
  };

  const handleExportPng = () => {
    playClickSound();
    if (typeof document === 'undefined') return;
    const offscreen = document.createElement('canvas');
    const displayName = user?.name || user?.full_name || user?.email?.split('@')[0] || '';
    renderConstellationMilestoneCanvas(offscreen, graph.allNodes, graph.edges, summary, displayName);

    const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const fileName = `hanzigo-constellation-${dateTag}.png`;

    offscreen.toBlob(async (blob) => {
      if (!blob) return;
      const canShareFile =
        typeof navigator !== 'undefined' &&
        typeof File !== 'undefined' &&
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function';

      if (canShareFile) {
        try {
          const file = new File([blob], fileName, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: 'Chòm sao Hán tự HanziGo',
              text: `Đã thắp sáng ${summary.unlockedCount}/${summary.totalChars} chữ Hán trên HanziGo!`,
            });
            setExportStatus('Đã mở chia sẻ ảnh PNG thành công!');
            return;
          }
        } catch {
          // fallback to direct download
        }
      }

      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
      setExportStatus('Đã lưu ảnh PNG 1200×630 về máy!');
    }, 'image/png');
  };

  const dominoClusterChars = useMemo(() => {
    if (!selectedChar) return '';
    const extra = selectedNeighbors.slice(0, 5).map((n) => n.char);
    return Array.from(new Set([selectedChar, ...extra])).join('');
  }, [selectedChar, selectedNeighbors]);

  const badge = selectedNode ? STATUS_BADGE_MAP[selectedNode.status] : null;
  const radicalHeading = radicalProgress
    ? radicalProgress.radicalNameVi && radicalProgress.radicalNameVi !== radicalProgress.radical
      ? `Chòm bộ ${radicalProgress.radicalNameVi} (${radicalProgress.radical})`
      : `Chòm bộ ${radicalProgress.radical}`
    : '';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5 animate-in fade-in">
      <SectionSubNavTabs
        group="vocab_grammar"
        activeId="constellation"
        setActiveTab={setActiveTab}
      />

      {/* Top Header & Counters */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-black text-[#243447] dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#E85D3F]" />
              <span>Bản đồ Chòm sao Hán tự</span>
            </h1>
            <p className="text-xs text-[#748092] dark:text-[#94A3B8]">
              Đã thắp sáng{' '}
              <strong className="text-[#E85D3F]">
                {summary.unlockedCount.toLocaleString('vi-VN')} / {summary.totalChars.toLocaleString('vi-VN')}
              </strong>{' '}
              chữ · Vàng: <strong>{summary.goldCount}</strong> · Bạc:{' '}
              <strong>{summary.silverCount}</strong> · Đồng: <strong>{summary.bronzeCount}</strong>
              {summary.strongestRadical && (
                <>
                  {' '}
                  · Sáng nhất: <strong>Bộ {summary.strongestRadical.radical} ({summary.strongestRadical.nameVi})</strong>
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {summary.dimmingChars.length > 0 && (
              <a
                href={buildWritingPracticeHash({
                  chars: summary.dimmingChars.join(''),
                  source: 'constellation',
                  returnTo: '#constellation',
                })}
                className="min-h-11 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <Sparkles size={14} />
                <span>Đánh bóng {summary.dimmingChars.length} sao sắp tắt</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleExportPng}
              disabled={isLoading || graph.allNodes.length === 0}
              className="min-h-11 px-4 py-2 rounded-xl bg-[#243447] hover:bg-black disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Download size={14} />
              <span>Lưu ảnh Chòm sao (PNG)</span>
            </button>
          </div>
        </div>

        {/* Short-term Milestone / Filter-scoped 3-Color Segmented Progress Bar */}
        <div className="space-y-1.5 pt-2 border-t border-black/5 dark:border-white/5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[#243447] dark:text-white">
              {milestoneProgress.label}:{' '}
              <span className="text-[#E85D3F]">
                {milestoneProgress.current.toLocaleString('vi-VN')} /{' '}
                {milestoneProgress.target.toLocaleString('vi-VN')}
              </span>
            </span>
            {milestoneProgress.remaining === 0 ? (
              <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                Đã hoàn thành mốc này (100%)
              </span>
            ) : (
              <span className="font-semibold text-[#5B6B7F] dark:text-slate-300">
                Còn {milestoneProgress.remaining.toLocaleString('vi-VN')} chữ ({milestoneProgress.overallPct}%)
              </span>
            )}
          </div>
          <div
            className="w-full rounded-full overflow-hidden flex bg-slate-200 dark:bg-[#131B24]"
            style={{ height: '6px' }}
            role="progressbar"
            aria-valuenow={milestoneProgress.current}
            aria-valuemin={0}
            aria-valuemax={milestoneProgress.target}
            aria-label={milestoneProgress.label}
            title={`Vàng ${milestoneProgress.goldCount} · Bạc ${milestoneProgress.silverCount} · Đồng ${milestoneProgress.bronzeCount}`}
          >
            <div style={{ width: `${milestoneProgress.goldPct}%`, backgroundColor: '#fbbf24', height: '100%' }} />
            <div style={{ width: `${milestoneProgress.silverPct}%`, backgroundColor: '#cbd5e1', height: '100%' }} />
            <div style={{ width: `${milestoneProgress.bronzePct}%`, backgroundColor: '#fb923c', height: '100%' }} />
          </div>
          <div className="text-[11px] text-[#748092] dark:text-[#94A3B8]">
            Vàng {milestoneProgress.goldCount} · Bạc {milestoneProgress.silverCount} · Đồng {milestoneProgress.bronzeCount}
          </div>
        </div>

        {/* Filters & 1-char jump */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/5 dark:border-white/5">
          <div className="flex flex-wrap items-center gap-1.5">
            {LEVEL_FILTERS.map((f) => (
              <button
                key={String(f.id)}
                type="button"
                onClick={() => {
                  playClickSound();
                  setLevelFilter(f.id);
                }}
                className={`min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  levelFilter === f.id
                    ? 'bg-[#E85D3F] text-white border-[#E85D3F]'
                    : 'bg-[#FFF9F2] dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#5B6B7F] dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setOnlyMySky((v) => !v);
              }}
              className={`min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                onlyMySky
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-[#FFF9F2] dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#5B6B7F] dark:text-slate-300'
              }`}
            >
              Chỉ chòm sao của tôi
            </button>
          </div>

          <div className="relative flex-1 sm:flex-none">
            <Search size={14} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchInput}
              onChange={handleSearchChange}
              placeholder="Tìm 1 chữ Hán (VD: 请)"
              className="w-full min-h-11 pl-9 pr-3 py-2 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] bg-[#FFF9F2] dark:bg-[#131B24] text-xs text-[#243447] dark:text-white"
            />
          </div>
        </div>

        {exportStatus && (
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            {exportStatus}
          </p>
        )}

        {!isLoading && summary.unlockedCount === 0 && (
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
            <span>
              Bắt đầu thắp sáng ngôi sao đầu tiên của bạn — thử chạm vào:
            </span>
            <div className="flex items-center gap-1.5">
              {['人', '木', '日'].map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => focusStar(ch)}
                  className="min-h-11 px-3 py-1 rounded-xl bg-white dark:bg-[#131B24] border border-amber-300 dark:border-amber-700 font-['Noto_Serif_SC'] text-base font-black text-[#E85D3F] cursor-pointer"
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Layout: Canvas + Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8">
          {isLoading ? (
            <div
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 flex items-center justify-center text-slate-300 text-xs font-bold"
              style={{ height: '520px' }}
            >
              Đang dựng bản đồ chòm sao 3.000 chữ Hán...
            </div>
          ) : (
            <HanziConstellationCanvas
              nodes={graph.nodes}
              edges={graph.edges}
              selectedChar={selectedChar}
              focusTarget={focusTarget}
              onSelectChar={setSelectedChar}
            />
          )}
        </div>

        {/* Star Detail Card */}
        <aside className="lg:col-span-4 space-y-4">
          {selectedNode ? (
            <div className="p-5 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-sm space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-['Noto_Serif_SC'] text-5xl font-black text-[#243447] dark:text-white leading-none">
                      {selectedNode.char}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakChinese(selectedNode.char, 0.85)}
                      aria-label={`Nghe phát âm ${selectedNode.char}`}
                      className="min-h-11 px-3 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-[#E85D3F] cursor-pointer flex items-center justify-center"
                    >
                      <Volume2 size={18} />
                    </button>
                  </div>
                  {badge && (
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badge.className}`}>
                      {badge.label}
                    </span>
                  )}
                </div>

                {selectedNode.level && (
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-xs font-bold">
                    HSK {selectedNode.level}
                  </span>
                )}
              </div>

              <div className="space-y-1 text-xs">
                {lookupInfo?.pinyin && (
                  <div className="text-sm font-bold text-[#E85D3F]">{lookupInfo.pinyin}</div>
                )}
                {(lookupInfo?.sinoVietnamese || selectedNode.hanviet) && (
                  <div className="font-semibold text-amber-700 dark:text-amber-300">
                    Hán-Việt: {lookupInfo?.sinoVietnamese || selectedNode.hanviet}
                  </div>
                )}
                {lookupInfo?.meaningVi && (
                  <p className="text-sm font-bold text-[#243447] dark:text-slate-100">
                    {lookupInfo.meaningVi}
                  </p>
                )}
              </div>

              <div className="p-3 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs space-y-1">
                <div className="font-bold text-[#243447] dark:text-white">
                  Chiết tự: <span className="font-['Noto_Serif_SC']">{selectedNode.ids}</span>
                </div>
                <div className="text-[#5B6B7F] dark:text-slate-300">
                  Bộ thủ: <strong>{selectedNode.radical}</strong> ({selectedNode.radicalNameVi})
                </div>
                {radicalProgress && (
                  <div className="pt-2 border-t border-black/5 dark:border-white/5 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#243447] dark:text-white">
                      <span>
                        {radicalHeading}: {radicalProgress.unlocked} / {radicalProgress.total} chữ ({radicalProgress.overallPct}%)
                      </span>
                    </div>
                    <div
                      className="w-full rounded-full overflow-hidden flex bg-slate-200 dark:bg-[#1E293B]"
                      style={{ height: '5px' }}
                      role="progressbar"
                      aria-valuenow={radicalProgress.unlocked}
                      aria-valuemin={0}
                      aria-valuemax={radicalProgress.total}
                      aria-label={radicalHeading}
                      title={`Vàng ${radicalProgress.gold} · Bạc ${radicalProgress.silver} · Đồng ${radicalProgress.bronze}`}
                    >
                      <div style={{ width: `${radicalProgress.goldPct}%`, backgroundColor: '#fbbf24', height: '100%' }} />
                      <div style={{ width: `${radicalProgress.silverPct}%`, backgroundColor: '#cbd5e1', height: '100%' }} />
                      <div style={{ width: `${radicalProgress.bronzePct}%`, backgroundColor: '#fb923c', height: '100%' }} />
                    </div>
                    {radicalProgress.remaining > 0 && radicalProgress.remaining <= 5 && (
                      <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                        Sắp lấp đầy chòm này — chỉ còn {radicalProgress.remaining} chữ!
                      </p>
                    )}
                  </div>
                )}
                {selectedDecomp?.mnemonic && (
                  <p className="text-[11px] text-[#748092] dark:text-slate-400 leading-relaxed">
                    {selectedDecomp.mnemonic}
                  </p>
                )}
                {selectedNode.dominoReasonVi && (
                  <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                    {selectedNode.dominoReasonVi}
                  </p>
                )}
              </div>

              {selectedNeighbors.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#748092]">
                    Hiệu ứng Domino — Mở khóa luôn họ hàng gần
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNeighbors.map((rel) => (
                      <button
                        key={rel.char}
                        type="button"
                        onClick={() => focusStar(rel.char)}
                        className="min-h-11 px-3 py-1 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] bg-[#FFF9F2] dark:bg-[#131B24] hover:border-[#E85D3F] font-['Noto_Serif_SC'] text-base font-bold text-[#243447] dark:text-white cursor-pointer"
                      >
                        {rel.char}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2 pt-1">
                <a
                  href={buildWritingPracticeHash({
                    chars: selectedNode.char,
                    source: 'constellation',
                    returnTo: '#constellation',
                  })}
                  className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-[#E85D3F] hover:bg-[#CB4529] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <PenTool size={14} />
                  <span>Tập viết chữ này</span>
                </a>
                {selectedNeighbors.length > 0 && (
                  <a
                    href={buildWritingPracticeHash({
                      chars: dominoClusterChars,
                      source: 'constellation',
                      returnTo: '#constellation',
                    })}
                    className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-[#243447] hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Sparkles size={14} />
                    <span>Tập viết cả cụm Domino ({Array.from(dominoClusterChars).length} chữ)</span>
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] text-center space-y-2 text-xs text-[#748092]">
              <Sparkles className="w-6 h-6 text-[#E85D3F] mx-auto" />
              <p className="font-bold text-[#243447] dark:text-white">
                Chạm một ngôi sao để xem chiết tự và họ hàng Domino
              </p>
              <p>Kéo để di chuyển bản đồ hoặc bấm +/- thu phóng.</p>
            </div>
          )}

          {summary.dominoSuggestions.length > 0 && (
            <div className="p-4 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-2">
              <div className="text-xs font-bold text-[#243447] dark:text-white">
                Gợi ý Domino ({summary.dominoReadyCount} chữ sẵn sàng)
              </div>
              <div className="space-y-1.5">
                {summary.dominoSuggestions.slice(0, 5).map((sug) => (
                  <button
                    key={sug.char}
                    type="button"
                    onClick={() => focusStar(sug.char)}
                    className="w-full min-h-11 px-3 py-2 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] bg-[#FFF9F2] dark:bg-[#131B24] hover:border-sky-400 text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-['Noto_Serif_SC'] text-base font-black text-[#243447] dark:text-white">
                        {sug.char}
                      </span>
                      {sug.pinyin && (
                        <span className="text-[11px] font-bold text-[#E85D3F]">
                          {sug.pinyin}
                        </span>
                      )}
                      {sug.hskLevel && (
                        <span className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                          HSK {sug.hskLevel}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-sky-700 dark:text-sky-300 truncate">
                      {sug.reasonVi}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
