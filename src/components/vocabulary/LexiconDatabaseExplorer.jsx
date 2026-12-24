import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  Database,
  Flag,
  Layers,
  PenTool,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import AudioButton from '../AudioButton';
import { playClickSound } from '../../utils/audio';
import { useUnifiedTools } from '../../core/ecosystem/UnifiedToolsContext.tsx';
import { submitContentReport } from '../../services/hskReviewService.js';
import {
  buildWritingPracticeHash,
  extractHanziQueue,
} from '../../utils/hanziWritingEngine.ts';
import {
  DEFAULT_PAGE_LIMIT,
  fetchLexiconCounts,
  fetchLexiconPage,
  saveTier2SrsSnapshot,
} from '../../services/lexiconDatabaseService.js';

const HSK2_LEVELS = [1, 2, 3, 4, 5, 6];
const HSK3_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function LexiconDatabaseExplorer({
  user = null,
  savedDictWords = null,
  onSaveToSrs = null,
}) {
  const [system, setSystem] = useState('hsk_2_0');
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [nextCursor, setNextCursor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [source, setSource] = useState('supabase_rpc');
  const [fallbackNotice, setFallbackNotice] = useState('');
  const [counts, setCounts] = useState(null);
  const [localSavedSet, setLocalSavedSet] = useState(() => new Set());
  const [reportingId, setReportingId] = useState(null);
  const [reportReason, setReportReason] = useState('wrong_meaning');
  const [reportNote, setReportNote] = useState('');
  const [reportedIds, setReportedIds] = useState(() => new Set());
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);

  const { openQuickDictionary } = useUnifiedTools() || {};
  const requestSeqRef = useRef(0);

  const VOCAB_REPORT_REASONS = {
    wrong_pinyin: 'Sai Pinyin',
    wrong_meaning: 'Sai nghĩa',
    wrong_hanviet: 'Sai Hán-Việt',
    other: 'Khác',
  };

  const handleSubmitVocabReport = async (item) => {
    if (isSubmittingReport || reportedIds.has(item.id)) return;
    setIsSubmittingReport(true);
    try {
      const reasonLabel = VOCAB_REPORT_REASONS[reportReason] || 'Khác';
      const detail = reportNote.trim();
      const res = await submitContentReport({
        resourceId: item.id,
        reportType: reportReason,
        description: `[Từ vựng: ${item.hanzi}] ${reasonLabel}${detail ? `: ${detail}` : ''}`,
        reporterEmail: user?.email || null,
      });
      if (res?.success) {
        setReportedIds((prev) => new Set(prev).add(item.id));
        setReportingId(null);
        setReportNote('');
      }
    } finally {
      setIsSubmittingReport(false);
    }
  };

  // Debounce 250ms cho ô tìm kiếm
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(rawQuery.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [rawQuery]);

  // Nạp bộ đếm đã xuất bản (cache 15 phút)
  useEffect(() => {
    let active = true;
    void fetchLexiconCounts().then((res) => {
      if (active && res) setCounts(res);
    });
    return () => {
      active = false;
    };
  }, []);

  // Tải trang đầu tiên (40 từ) khi đổi hệ HSK, cấp độ hoặc từ khóa tìm kiếm
  useEffect(() => {
    const reqSeq = ++requestSeqRef.current;
    setIsLoading(true);
    setNextCursor(null);

    void fetchLexiconPage({
      system,
      level: selectedLevel,
      query: debouncedQuery,
      cursor: null,
      limit: DEFAULT_PAGE_LIMIT,
    })
      .then((res) => {
        if (reqSeq !== requestSeqRef.current || !res) return;
        setItems(Array.isArray(res.items) ? res.items : []);
        setHasMore(Boolean(res.hasMore));
        setNextCursor(res.nextCursor || null);
        setSource(res.source || 'supabase_rpc');
        setFallbackNotice(res.fallbackNotice || '');
      })
      .finally(() => {
        if (reqSeq === requestSeqRef.current) {
          setIsLoading(false);
        }
      });
  }, [system, selectedLevel, debouncedQuery]);

  const handleLoadMore = useCallback(() => {
    if (!hasMore || !nextCursor || isLoadingMore) return;
    playClickSound();
    const reqSeq = ++requestSeqRef.current;
    setIsLoadingMore(true);

    void fetchLexiconPage({
      system,
      level: selectedLevel,
      query: debouncedQuery,
      cursor: nextCursor,
      limit: DEFAULT_PAGE_LIMIT,
    })
      .then((res) => {
        if (reqSeq !== requestSeqRef.current || !res) return;
        const incoming = Array.isArray(res.items) ? res.items : [];
        setItems((prev) => {
          const seen = new Set(prev.map((x) => x.id));
          const appended = incoming.filter((x) => x && !seen.has(x.id));
          return [...prev, ...appended];
        });
        setHasMore(Boolean(res.hasMore));
        setNextCursor(res.nextCursor || null);
        setSource(res.source || 'supabase_rpc');
        if (res.fallbackNotice) setFallbackNotice(res.fallbackNotice);
      })
      .finally(() => {
        if (reqSeq === requestSeqRef.current) {
          setIsLoadingMore(false);
        }
      });
  }, [hasMore, nextCursor, isLoadingMore, system, selectedLevel, debouncedQuery]);

  const levelChoices = useMemo(
    () => (system === 'hsk_3_0' ? HSK3_LEVELS : HSK2_LEVELS),
    [system]
  );

  const systemStats = counts?.[system] || { total: 0, byLevel: {} };

  const handleSaveItem = (e, item) => {
    playClickSound();
    saveTier2SrsSnapshot(item, user);
    setLocalSavedSet((prev) => new Set([...prev, item.hanzi]));
    if (typeof onSaveToSrs === 'function') {
      onSaveToSrs(e, {
        ...item,
        hanviet: item.sinoVietnamese || item.hanviet || '',
        meaningVi: item.meaningVi || item.meaning || '',
      });
    }
  };

  return (
    <section
      aria-label="Kho từ vựng Database-First HSK 2.0 và HSK 3.0"
      className="space-y-4 overflow-x-hidden"
    >
      {/* Bộ điều khiển hệ HSK 2.0 / 3.0 & tìm kiếm */}
      <div className="bg-white dark:bg-[#1E293B] p-4 sm:p-5 rounded-3xl border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-[#E85D3F] text-xs font-bold">
              <Database size={13} />
              <span>Kho Từ Vựng Database-First (Phân trang 40 từ/lần)</span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-[#243447] dark:text-white">
              Tra cứu chuẩn HSK 2.0 &amp; HSK 3.0 (GF 0025-2021)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'hsk_2_0', label: 'HSK 2.0 (1–6)', total: counts?.hsk_2_0?.total },
              { id: 'hsk_3_0', label: 'HSK 3.0 (1–9)', total: counts?.hsk_3_0?.total },
            ].map((tab) => {
              const active = system === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setSystem(tab.id);
                    setSelectedLevel(null);
                  }}
                  className={`min-h-11 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#E85D3F] text-white border-[#E85D3F] shadow-xs'
                      : 'bg-[#FFF9F2] dark:bg-[#131B24] text-[#243447] dark:text-slate-200 border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F]'
                  }`}
                >
                  {tab.label}
                  {typeof tab.total === 'number' && tab.total > 0
                    ? ` (${tab.total.toLocaleString()})`
                    : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bộ lọc cấp độ + ô tìm kiếm */}
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setSelectedLevel(null);
              }}
              className={`min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                selectedLevel === null
                  ? 'bg-[#243447] dark:bg-white text-white dark:text-[#131B24] border-[#243447] dark:border-white'
                  : 'bg-[#FFF9F2] dark:bg-[#131B24] text-[#5B6B7F] dark:text-slate-300 border-[#F1E5D8] dark:border-[#2B3A4F]'
              }`}
            >
              Tất cả cấp
            </button>
            {levelChoices.map((lv) => {
              const active = selectedLevel === lv;
              const lvCount = systemStats.byLevel?.[String(lv)];
              return (
                <button
                  key={lv}
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setSelectedLevel(active ? null : lv);
                  }}
                  className={`min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#E85D3F] text-white border-[#E85D3F]'
                      : 'bg-[#FFF9F2] dark:bg-[#131B24] text-[#5B6B7F] dark:text-slate-300 border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F]'
                  }`}
                >
                  HSK {lv}
                  {typeof lvCount === 'number' && lvCount > 0 ? ` (${lvCount})` : ''}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#748092]"
            />
            <input
              type="text"
              value={rawQuery}
              onChange={(e) => setRawQuery(e.target.value)}
              placeholder="Tìm chữ Hán, Pinyin không dấu hoặc nghĩa..."
              aria-label="Tìm kiếm trong kho từ vựng HSK 2.0 và 3.0"
              className="min-h-11 w-full pl-9 pr-9 py-2 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] bg-[#FFF9F2] dark:bg-[#131B24] text-sm text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
            />
            {rawQuery && (
              <button
                type="button"
                aria-label="Xóa từ khóa tìm kiếm"
                onClick={() => setRawQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Trạng thái nguồn dữ liệu & bộ đếm đang hiển thị */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#748092] dark:text-slate-400 pt-2 border-t border-[#F1E5D8]/80 dark:border-[#2B3A4F]/80">
          <span className="font-bold text-[#243447] dark:text-slate-200">
            Đang hiển thị {items.length} từ
            {hasMore ? ' (còn nữa)' : ''}
          </span>
          {source === 'local_fallback' && fallbackNotice ? (
            <span className="text-xs text-amber-700 dark:text-amber-300 font-medium">
              {fallbackNotice}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300 font-semibold">
              <Sparkles size={12} />
              <span>Đồng bộ trực tiếp Supabase RPC</span>
            </span>
          )}
        </div>
      </div>

      {/* Danh sách thẻ từ vựng */}
      {isLoading ? (
        <div className="p-8 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] text-center space-y-2">
          <div className="inline-block animate-spin rounded-full h-7 w-7 border-4 border-[#E85D3F] border-t-transparent" />
          <p className="text-xs font-bold text-[#748092]">Đang tải lô 40 từ vựng...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="p-8 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] text-center text-xs text-[#748092]">
          Không tìm thấy từ vựng phù hợp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {items.map((item) => {
            const isSaved =
              localSavedSet.has(item.hanzi) || Boolean(savedDictWords?.has?.(item.hanzi));
            return (
              <article
                key={item.id}
                className="p-4 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-2xs flex flex-col justify-between gap-3 min-w-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-['Noto_Serif_SC'] text-2xl font-black text-[#243447] dark:text-white break-words">
                        {item.hanzi}
                      </span>
                      {item.traditional && item.traditional !== item.hanzi && (
                        <span className="font-['Noto_Serif_SC'] text-sm text-slate-400">
                          ({item.traditional})
                        </span>
                      )}
                      <span className="text-sm font-bold text-[#E85D3F]">{item.pinyin}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      {item.sinoVietnamese && (
                        <span className="font-semibold text-amber-700 dark:text-amber-300">
                          Hán-Việt: {item.sinoVietnamese}
                        </span>
                      )}
                      {item.hsk2Level && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800">
                          2.0 · HSK {item.hsk2Level}
                        </span>
                      )}
                      {item.hsk3Level && (
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
                          3.0 · HSK {item.hsk3Level}
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-bold text-[#243447] dark:text-slate-100 break-words">
                      {item.meaningVi}
                    </p>
                  </div>

                  <AudioButton text={item.hanzi} size="sm" />
                </div>

                {item.exampleHanzi && (
                  <div className="p-2.5 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs space-y-0.5">
                    <div className="font-bold text-[#243447] dark:text-white font-['Noto_Serif_SC']">
                      {item.exampleHanzi}
                    </div>
                    {item.examplePinyin && (
                      <div className="text-[#E85D3F]">{item.examplePinyin}</div>
                    )}
                    {item.exampleVi && (
                      <div className="text-[#5B6B7F] dark:text-slate-300">{item.exampleVi}</div>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-xs text-[#748092] flex items-center gap-1">
                    <Layers size={12} />
                    <span>{item.pos || 'Từ vựng'}</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {openQuickDictionary && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playClickSound();
                          openQuickDictionary(item.hanzi);
                        }}
                        aria-label={`Chiết tự từ ${item.hanzi}`}
                        className="min-h-11 px-3 py-2 rounded-xl text-xs font-bold bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F] text-[#243447] dark:text-slate-200 inline-flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <BookOpen size={14} />
                        <span>Chiết tự</span>
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={reportedIds.has(item.id)}
                      onClick={(e) => {
                        e.stopPropagation();
                        playClickSound();
                        setReportingId((prev) => (prev === item.id ? null : item.id));
                        setReportNote('');
                      }}
                      aria-label={`Báo lỗi từ ${item.hanzi}`}
                      className={`min-h-11 px-3 py-2 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                        reportedIds.has(item.id)
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                          : 'bg-[#FFF9F2] dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-amber-400 text-[#748092] dark:text-slate-300'
                      }`}
                    >
                      <Flag size={14} />
                      <span>{reportedIds.has(item.id) ? 'Đã báo lỗi' : 'Báo lỗi'}</span>
                    </button>
                    {extractHanziQueue(item.hanzi || '', 1).length > 0 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playClickSound();
                          if (typeof window !== 'undefined') {
                            window.location.hash = buildWritingPracticeHash({
                              chars: item.hanzi,
                              source: 'vocabulary',
                              returnTo: '#vocabulary',
                            });
                          }
                        }}
                        aria-label={`Tập viết từ ${item.hanzi}`}
                        className="min-h-11 px-3 py-2 rounded-xl text-xs font-bold bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F] text-[#E85D3F] inline-flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <PenTool size={14} />
                        <span>Tập viết</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => handleSaveItem(e, item)}
                      className={`min-h-11 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        isSaved
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F] text-[#E85D3F]'
                      }`}
                    >
                      {isSaved ? <BookmarkCheck size={14} /> : <BookmarkPlus size={14} />}
                      <span>{isSaved ? 'Đã lưu SRS' : 'Lưu SRS'}</span>
                    </button>
                  </div>
                </div>

                {reportingId === item.id && (
                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex flex-wrap items-center gap-2 text-xs">
                    <select
                      aria-label="Lý do báo lỗi từ vựng"
                      value={reportReason}
                      onChange={(e) => setReportReason(e.target.value)}
                      className="min-h-11 px-2.5 py-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-[#131B24] text-xs font-bold text-[#243447] dark:text-white"
                    >
                      <option value="wrong_pinyin">Sai Pinyin</option>
                      <option value="wrong_meaning">Sai nghĩa</option>
                      <option value="wrong_hanviet">Sai Hán-Việt</option>
                      <option value="other">Khác</option>
                    </select>
                    <input
                      type="text"
                      value={reportNote}
                      onChange={(e) => setReportNote(e.target.value)}
                      placeholder="Ghi chú ngắn (tùy chọn)..."
                      className="flex-1 min-w-0 min-h-11 px-3 py-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-[#131B24] text-xs text-[#243447] dark:text-white"
                    />
                    <button
                      type="button"
                      disabled={isSubmittingReport}
                      onClick={() => void handleSubmitVocabReport(item)}
                      className="min-h-11 px-3.5 py-1.5 rounded-xl bg-[#E85D3F] hover:bg-[#CB4529] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                    >
                      Gửi báo lỗi
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Nút tải thêm 40 từ */}
      {hasMore && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            disabled={isLoadingMore}
            onClick={handleLoadMore}
            className="min-h-11 px-6 py-2.5 rounded-2xl bg-[#E85D3F] hover:bg-[#CB4529] disabled:opacity-60 text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
          >
            {isLoadingMore ? 'Đang tải thêm 40 từ...' : 'Tải thêm 40 từ'}
          </button>
        </div>
      )}
    </section>
  );
}
