import React, { useState, useMemo } from 'react';
import { Volume2, BookmarkPlus, BookmarkCheck, Layers, PenTool } from 'lucide-react';
import { preloadCdnForText, playClickSound } from '../../utils/audio';
import {
  buildWritingPracticeHash,
  extractHanziQueue,
} from '../../utils/hanziWritingEngine.ts';

/**
 * Renders the Vocabulary tab inside LessonPage with core + lazy-loaded expansion cards.
 */
export default function LessonVocabTab({
  vocabularyList = [],
  savedWordsSet,
  showPinyin = true,
  lessonLevel = 1,
  lessonId = '',
  returnTo = '',
  onSpeakChinese,
  onSaveWord,
}) {
  const [showAllExtensionVocab, setShowAllExtensionVocab] = useState(false);

  const safeReturnTo = returnTo || (lessonId ? `#lesson?id=${lessonId}` : '#roadmap');
  const allLessonUniqueChars = useMemo(
    () =>
      extractHanziQueue(
        (Array.isArray(vocabularyList) ? vocabularyList : []).map((v) => v?.simplified || ''),
        { maxChars: 30, preserveWordOrder: false }
      )
        .map((entry) => entry.character)
        .join(''),
    [vocabularyList]
  );

  const handlePracticeWriting = (e, rawChars) => {
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    playClickSound();
    if (typeof window !== 'undefined') {
      window.location.hash = buildWritingPracticeHash({
        chars: rawChars,
        lessonId,
        source: 'lesson',
        returnTo: safeReturnTo,
      });
    }
  };

  const coreItems = vocabularyList.filter((v) => !v.isExtension);
  const extItems = vocabularyList.filter((v) => v.isExtension);
  const hasCollapsedExt = extItems.length > 10 && !showAllExtensionVocab;
  const visibleItems = hasCollapsedExt
    ? [...coreItems, ...extItems.slice(0, 10)]
    : vocabularyList;

  return (
    <div className="space-y-4">
      {allLessonUniqueChars.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F]">
          <span className="text-xs font-bold text-[#5B6B7F] dark:text-slate-300">
            Từ vựng bài học ({vocabularyList.length} từ · {allLessonUniqueChars.length} chữ Hán)
          </span>
          <button
            type="button"
            onClick={(e) => handlePracticeWriting(e, allLessonUniqueChars)}
            aria-label={`Tập viết cả bài (${allLessonUniqueChars.length} chữ)`}
            className="min-h-11 px-3.5 py-2 rounded-xl text-xs font-bold bg-orange-50 dark:bg-orange-950/40 border border-[#E85D3F]/30 text-[#E85D3F] dark:text-orange-300 hover:border-[#E85D3F] inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Tập viết cả bài ({allLessonUniqueChars.length} chữ)</span>
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleItems.map((item) => {
          const isSaved = savedWordsSet.has(item.simplified);
          const hasValidCjk = extractHanziQueue(item.simplified || '', 1).length > 0;
          return (
            <div
              key={item.simplified}
              className="p-5 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F]/60 shadow-xs transition flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl sm:text-3xl font-black text-[#243447] dark:text-white font-['Noto_Serif_SC']">
                        {item.simplified}
                      </span>
                      <button
                        type="button"
                        onPointerDown={() => void preloadCdnForText(item.simplified)}
                        onMouseEnter={() => void preloadCdnForText(item.simplified)}
                        onClick={() => onSpeakChinese(item.simplified)}
                        className="p-1.5 rounded-lg bg-[#FFF5F2] dark:bg-slate-800 text-[#E85D3F] hover:brightness-95 transition cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <span className="px-2 py-0.5 rounded-lg bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-[#5B6B7F] dark:text-slate-300 text-xs font-bold uppercase">
                        {item.pos}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${
                          item.isExtension
                            ? 'bg-orange-50 dark:bg-orange-950/40 border-[#E85D3F]/30 text-[#E85D3F] dark:text-orange-300'
                            : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {item.isExtension ? `Mở rộng HSK ${lessonLevel}` : 'Từ cốt lõi'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      <span className="text-sm font-bold text-[#E85D3F]">
                        /{item.pinyin}/
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-[11px] font-bold uppercase">
                        Hán Việt: {item.hanViet}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
                    {hasValidCjk && (
                      <button
                        type="button"
                        onClick={(e) => handlePracticeWriting(e, item.simplified)}
                        aria-label={`Tập viết chữ ${item.simplified}`}
                        className="min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold border border-[#F1E5D8] dark:border-[#2B3A4F] bg-[#FFF9F2] dark:bg-[#131B24] text-[#E85D3F] hover:border-[#E85D3F] inline-flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <PenTool className="w-3.5 h-3.5" />
                        <span>Tập viết</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onSaveWord(item)}
                      className={`min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 transition cursor-pointer ${
                        isSaved
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                          : 'bg-[#FFF9F2] dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-slate-200 hover:border-[#E85D3F]'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck className="w-3.5 h-3.5" />
                          <span>Đã lưu SRS</span>
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="w-3.5 h-3.5" />
                          <span>Lưu từ</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <p className="text-sm font-bold text-[#243447] dark:text-slate-100">
                  Nghĩa: {item.meaningVi}
                </p>

                <div className="p-3.5 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs space-y-1">
                  <div className="flex items-center justify-between text-amber-700 dark:text-amber-300 font-bold">
                    <span className="flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-[#E85D3F]" />
                      Bộ thủ: {item.radical}
                    </span>
                    <span className="text-[#748092] dark:text-slate-400">
                      {item.strokeCount} nét
                    </span>
                  </div>
                  <p className="text-[#5B6B7F] dark:text-slate-300 leading-relaxed">
                    {item.mnemonicVi}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#F1E5D8] dark:border-[#2B3A4F] space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#243447] dark:text-white font-['Noto_Serif_SC']">
                    {item.exampleZh}
                  </span>
                  <button
                    type="button"
                    onPointerDown={() => void preloadCdnForText(item.exampleZh)}
                    onMouseEnter={() => void preloadCdnForText(item.exampleZh)}
                    onClick={() => onSpeakChinese(item.exampleZh)}
                    className="text-[#E85D3F] font-bold hover:underline shrink-0 cursor-pointer"
                  >
                    Nghe câu
                  </button>
                </div>
                {showPinyin && (
                  <div className="text-[#E85D3F] font-medium">{item.examplePinyin}</div>
                )}
                <div className="text-[#748092] dark:text-slate-400">{item.exampleVi}</div>
              </div>
            </div>
          );
        })}
      </div>
      {extItems.length > 10 && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllExtensionVocab((prev) => !prev)}
            className="min-h-11 px-4 py-2.5 rounded-2xl text-xs font-bold border transition cursor-pointer bg-white dark:bg-[#1E293B] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#748092] dark:text-[#94A3B8] hover:text-[#243447] dark:hover:text-white hover:border-[#E85D3F]/40"
          >
            {showAllExtensionVocab
              ? 'Thu gọn từ mở rộng'
              : `Xem thêm ${extItems.length - 10} từ mở rộng`}
          </button>
        </div>
      )}
    </div>
  );
}
