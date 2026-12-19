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
  loadAllGrammarCombined,
} from '../../data/grammar/grammarPackLoader.js';
import { playClickSound, speakChinese } from '../../utils/audio';

const LEVEL_TABS = ['all', 1, 2, 3, 4, 5, 6, 7];
const PAGE_STEP = 24;

function getLevelTabLabel(lv) {
  if (lv === 'all') return 'Tất cả';
  return lv >= 7 ? 'HSK 7–9' : `HSK ${lv}`;
}

function extractLessonNumberLabel(relatedLessonId = '') {
  const h79 = String(relatedLessonId || '').match(/^hsk79-(\d{3})$/i);
  if (h79) {
    return `Bài #${Number(h79[1])}`;
  }
  const m = String(relatedLessonId || '').match(/^l-(\d)(\d{2})$/i);
  if (!m) return relatedLessonId;
  const band = Number(m[1]);
  const numInBand = Number(m[2]);
  const globalLessonNumber = (band - 1) * 20 + numInBand;
  return `Bài #${globalLessonNumber}`;
}

export default function GrammarExpansionLibraryPanel() {
  const catalogStats = useMemo(() => getGrammarCatalogStats(), []);
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all'); // 'all' | 'core' | 'expansion'
  const [itemsByKey, setItemsByKey] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_STEP);

  useEffect(() => {
    let active = true;
    const key = String(selectedLevel);
    if (itemsByKey[key]) {
      setIsLoading(false);
      return undefined;
    }
    setIsLoading(true);
    void loadAllGrammarCombined(selectedLevel).then((items) => {
      if (!active) return;
      setItemsByKey((prev) => ({ ...prev, [key]: items }));
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, [selectedLevel, itemsByKey]);

  const currentItems = useMemo(
    () => itemsByKey[String(selectedLevel)] || [],
    [itemsByKey, selectedLevel]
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
      if (sourceFilter === 'core' && !item.isCore) return false;
      if (sourceFilter === 'expansion' && item.isCore) return false;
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
  }, [currentItems, sourceFilter, categoryFilter, searchQuery]);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleLimit),
    [filteredItems, visibleLimit]
  );

  const hasMore = filteredItems.length > visibleItems.length;

  return (
    <section
      id="all-grammar-library"
      aria-label="Kho Ngữ pháp đầy đủ HSK 1–9"
      className="bg-white dark:bg-[#1E293B] rounded-3xl border border-[#F1E5D8] dark:border-[#2B3A4F] p-5 sm:p-6 shadow-sm space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1E5D8] dark:border-[#2B3A4F] pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-bold">
            <Sparkles size={13} />
            <span>Trọn bộ Ngữ pháp HSK 1–9 (GF 0025-2021 &amp; HSK 3.0)</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#243447] dark:text-white">
            Toàn bộ {catalogStats.totalCurrent} điểm ngữ pháp ({catalogStats.totalCore} lõi +{' '}
            {catalogStats.totalExpansion} mở rộng)
          </h3>
          <p className="text-xs text-[#748092] dark:text-slate-400">
            HSK 1 ({catalogStats.byLevel[1].current}) · HSK 2 ({catalogStats.byLevel[2].current}) ·
            HSK 3 ({catalogStats.byLevel[3].current}) · HSK 4 ({catalogStats.byLevel[4].current}) ·
            HSK 5 ({catalogStats.byLevel[5].current}) · HSK 6 ({catalogStats.byLevel[6].current}) ·
            HSK 7–9 ({catalogStats.byLevel[7].current}) — Mục tiêu chuẩn:{' '}
            <span className="font-bold text-[#E85D3F]">
              {catalogStats.totalCurrent}/{catalogStats.totalTarget} điểm ({catalogStats.overallPct}
              %)
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: `Tất cả (${catalogStats.totalCurrent})` },
            { id: 'core', label: `Bài học lõi (${catalogStats.totalCore})` },
            { id: 'expansion', label: `Mở rộng (${catalogStats.totalExpansion})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playClickSound();
                setSourceFilter(tab.id);
                setVisibleLimit(PAGE_STEP);
              }}
              className={`min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                sourceFilter === tab.id
                  ? 'bg-[#243447] text-white border-[#243447] dark:bg-white dark:text-[#131B24]'
                  : 'bg-[#FFF9F2] dark:bg-[#131B24] text-[#5B6B7F] dark:text-slate-300 border-[#F1E5D8] dark:border-[#2B3A4F]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bộ chọn cấp độ HSK 1–9 */}
      <div className="flex flex-wrap items-center gap-2">
        {LEVEL_TABS.map((lv) => {
          const count =
            lv === 'all' ? catalogStats.totalCurrent : catalogStats.byLevel[lv]?.current || 0;
          const active = selectedLevel === lv;
          return (
            <button
              key={String(lv)}
              type="button"
              onClick={() => {
                playClickSound();
                setSelectedLevel(lv);
                setCategoryFilter('all');
                setVisibleLimit(PAGE_STEP);
              }}
              className={`min-h-11 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                active
                  ? 'bg-[#E85D3F] text-white border-[#E85D3F] shadow-xs'
                  : 'bg-[#FFF9F2] dark:bg-[#131B24] text-[#243447] dark:text-slate-200 border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F]'
              }`}
            >
              {getLevelTabLabel(lv)} ({count})
            </button>
          );
        })}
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
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleLimit(PAGE_STEP);
            }}
            placeholder="Tìm điểm ngữ pháp theo chữ Hán, công thức hoặc tiếng Việt..."
            className="w-full min-h-11 pl-9 pr-4 py-2 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs sm:text-sm text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
          />
        </div>

        <span className="text-xs font-bold text-[#748092] dark:text-slate-400 shrink-0 self-center">
          Đang hiện {visibleItems.length} / {filteredItems.length} điểm
        </span>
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
                setVisibleLimit(PAGE_STEP);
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

      {/* Danh sách thẻ ngữ pháp */}
      {isLoading ? (
        <div className="p-6 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#748092] text-center">
          Đang nạp trọn bộ ngữ pháp {getLevelTabLabel(selectedLevel)}...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="p-6 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs text-[#748092] text-center">
          Không tìm thấy điểm ngữ pháp phù hợp với bộ lọc hiện tại.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold">
                        {item.code}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                          item.isCore
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-orange-50 dark:bg-orange-950/40 text-[#E85D3F] dark:text-orange-300 border border-[#E85D3F]/30'
                        }`}
                      >
                        {item.isCore ? 'Bài học lõi' : 'Mở rộng'}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#748092] dark:text-slate-400">
                      {getLevelTabLabel(item.level)} · {item.category}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-[#243447] dark:text-white">
                    {item.title}
                  </h4>

                  {item.pattern && (
                    <div className="px-3 py-2 rounded-xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#E85D3F] font-['Noto_Serif_SC']">
                      {item.pattern}
                    </div>
                  )}

                  {item.explanationVi && (
                    <p className="text-xs text-[#243447] dark:text-slate-200 leading-relaxed">
                      {item.explanationVi}
                    </p>
                  )}

                  {item.vietnamesePitfallVi && (
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                      <AlertCircle
                        size={14}
                        className="shrink-0 mt-0.5 text-amber-600 dark:text-amber-400"
                      />
                      <div>
                        <span className="font-bold">Lưu ý: </span>
                        <span>{item.vietnamesePitfallVi}</span>
                      </div>
                    </div>
                  )}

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
                          {ex.pinyin && (
                            <p className="text-xs text-[#E85D3F] font-medium">{ex.pinyin}</p>
                          )}
                          {ex.vi && (
                            <p className="text-xs text-[#5B6B7F] dark:text-slate-300">{ex.vi}</p>
                          )}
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

                {item.relatedLessonId && (
                  <div className="pt-2 border-t border-[#F1E5D8] dark:border-[#2B3A4F] flex items-center justify-between gap-2">
                    <span className="text-xs text-[#748092] dark:text-slate-400 flex items-center gap-1">
                      <Layers size={13} />
                      <span>Gắn với {extractLessonNumberLabel(item.relatedLessonId)}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        window.location.hash = `#lesson?id=${encodeURIComponent(
                          item.relatedLessonId
                        )}`;
                      }}
                      className="min-h-11 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F] text-xs font-bold text-[#E85D3F] cursor-pointer"
                    >
                      <BookOpen size={13} />
                      <span>Học trong {extractLessonNumberLabel(item.relatedLessonId)}</span>
                      <ChevronRight size={13} />
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>

          {hasMore && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + PAGE_STEP)}
                className="min-h-11 px-5 py-2.5 rounded-xl bg-[#E85D3F] hover:bg-[#CB4529] text-white text-xs font-bold cursor-pointer"
              >
                Xem thêm {Math.min(PAGE_STEP, filteredItems.length - visibleItems.length)} điểm ngữ
                pháp
              </button>
              <button
                type="button"
                onClick={() => setVisibleLimit(filteredItems.length)}
                className="min-h-11 px-5 py-2.5 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F] text-[#243447] dark:text-white text-xs font-bold cursor-pointer"
              >
                Hiển thị tất cả ({filteredItems.length} điểm)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
