import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  ChevronRight,
  Layers,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  getGrammarCatalogStats,
  loadGrammarExpansionPack,
} from '../../data/grammar/grammarPackLoader.js';
import { playClickSound, speakChinese } from '../../utils/audio';

const LEVEL_TABS = [1, 2, 3];

function extractLessonNumberLabel(relatedLessonId = '') {
  const m = String(relatedLessonId || '').match(/^l-(\d)(\d{2})$/i);
  if (!m) return relatedLessonId;
  const band = Number(m[1]);
  const numInBand = Number(m[2]);
  const globalLessonNumber = (band - 1) * 20 + numInBand;
  return `Bài #${globalLessonNumber}`;
}

export default function GrammarExpansionLibraryPanel() {
  const catalogStats = useMemo(() => getGrammarCatalogStats(), []);
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [itemsByLevel, setItemsByLevel] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    let active = true;
    if (itemsByLevel[selectedLevel]) {
      setIsLoading(false);
      return undefined;
    }
    setIsLoading(true);
    void loadGrammarExpansionPack(selectedLevel).then((items) => {
      if (!active) return;
      setItemsByLevel((prev) => ({ ...prev, [selectedLevel]: items }));
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, [selectedLevel, itemsByLevel]);

  const currentItems = useMemo(
    () => itemsByLevel[selectedLevel] || [],
    [itemsByLevel, selectedLevel]
  );

  const categories = useMemo(() => {
    const set = new Set();
    for (const item of currentItems) {
      if (item?.category) set.add(item.category);
    }
    return ['all', ...set];
  }, [currentItems]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return currentItems.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.code,
        item.title,
        item.pattern,
        item.explanationVi,
        item.vietnamesePitfallVi,
        ...(item.examples || []).flatMap((ex) => [ex.hanzi, ex.pinyin, ex.vi]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [currentItems, categoryFilter, searchQuery]);

  return (
    <section
      aria-label="Kho Ngữ pháp Mở rộng Chuẩn GF 0025-2021"
      className="bg-white dark:bg-[#1E293B] rounded-3xl border border-[#F1E5D8] dark:border-[#2B3A4F] p-5 sm:p-6 shadow-sm space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1E5D8] dark:border-[#2B3A4F] pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-bold">
            <Sparkles size={13} />
            <span>Kho Ngữ pháp Chuẩn GF 0025-2021 (HSK 3.0)</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#243447] dark:text-white">
            Mở rộng 150 điểm ngữ pháp Sơ cấp HSK 1–3
          </h3>
          <p className="text-xs text-[#748092] dark:text-slate-400">
            HSK 1 ({catalogStats.byLevel[1].current}/{catalogStats.byLevel[1].target}) · HSK 2 (
            {catalogStats.byLevel[2].current}/{catalogStats.byLevel[2].target}) · HSK 3 (
            {catalogStats.byLevel[3].current}/{catalogStats.byLevel[3].target}) — Tổng kho toàn hệ thống:{' '}
            <span className="font-bold text-[#E85D3F]">
              {catalogStats.totalCurrent}/{catalogStats.totalTarget} điểm ({catalogStats.overallPct}%)
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {LEVEL_TABS.map((lv) => {
            const stat = catalogStats.byLevel[lv];
            const active = selectedLevel === lv;
            return (
              <button
                key={lv}
                type="button"
                onClick={() => {
                  playClickSound();
                  setSelectedLevel(lv);
                  setCategoryFilter('all');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#E85D3F] text-white border-[#E85D3F] shadow-xs'
                    : 'bg-[#FFF9F2] dark:bg-[#131B24] text-[#243447] dark:text-slate-200 border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F]'
                }`}
              >
                HSK {lv} ({stat.current}/{stat.target})
              </button>
            );
          })}
        </div>
      </div>

      {/* Thanh tìm kiếm & lọc theo nhóm */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#748092]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm điểm ngữ pháp theo chữ Hán, công thức hoặc tiếng Việt..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs sm:text-sm text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const isActive = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playClickSound();
                  setCategoryFilter(cat);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-slate-50 dark:bg-slate-900/60 text-[#5B6B7F] dark:text-slate-300 border-[#F1E5D8] dark:border-[#2B3A4F]'
                }`}
              >
                {cat === 'all' ? 'Tất cả nhóm' : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Danh sách thẻ ngữ pháp */}
      {isLoading ? (
        <div className="p-6 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#748092] text-center">
          Đang nạp gói ngữ pháp mở rộng HSK {selectedLevel}...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="p-6 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs text-[#748092] text-center">
          Không tìm thấy điểm ngữ pháp phù hợp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="p-4 sm:p-5 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold">
                    {item.code}
                  </span>
                  <span className="text-xs font-semibold text-[#748092] dark:text-slate-400">
                    {item.category}
                  </span>
                </div>

                <h4 className="text-sm sm:text-base font-bold text-[#243447] dark:text-white">
                  {item.title}
                </h4>

                <div className="px-3 py-2 rounded-xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#E85D3F] font-['Noto_Serif_SC']">
                  {item.pattern}
                </div>

                <p className="text-xs text-[#243447] dark:text-slate-200 leading-relaxed">
                  {item.explanationVi}
                </p>

                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                  <AlertCircle size={14} className="shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                  <div>
                    <span className="font-bold">Lỗi người Việt hay gặp: </span>
                    <span>{item.vietnamesePitfallVi}</span>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  {(item.examples || []).map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] flex items-start justify-between gap-2"
                    >
                      <div className="space-y-0.5">
                        <p className="text-xs sm:text-sm font-bold text-[#243447] dark:text-white font-['Noto_Serif_SC']">
                          {ex.hanzi}
                        </p>
                        <p className="text-xs text-[#E85D3F] font-medium">{ex.pinyin}</p>
                        <p className="text-xs text-[#5B6B7F] dark:text-slate-300">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Nghe ví dụ ${idx + 1}`}
                        onClick={() => {
                          playClickSound();
                          void speakChinese(ex.hanzi);
                        }}
                        className="p-1.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-[#E85D3F] shrink-0 cursor-pointer"
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[#F1E5D8] dark:border-[#2B3A4F] flex items-center justify-between gap-2">
                <span className="text-xs text-[#748092] dark:text-slate-400 flex items-center gap-1">
                  <Layers size={13} />
                  <span>Gắn với {extractLessonNumberLabel(item.relatedLessonId)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    window.location.hash = `#lesson?id=${encodeURIComponent(item.relatedLessonId)}`;
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F] text-xs font-bold text-[#E85D3F] cursor-pointer"
                >
                  <BookOpen size={13} />
                  <span>Học trong {extractLessonNumberLabel(item.relatedLessonId)}</span>
                  <ChevronRight size={13} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
