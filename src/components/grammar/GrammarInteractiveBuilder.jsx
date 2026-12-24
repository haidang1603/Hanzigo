import React, { useEffect } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PenTool,
  RotateCcw,
  Trophy,
  Volume2,
} from 'lucide-react';
import { playClickSound, speakChinese } from '../../utils/audio';
import { buildWritingPracticeHash } from '../../utils/hanziWritingEngine.ts';

/**
 * Interactive sentence-builder grammar practice covering all HSK 1–9 points
 * with compact single-row level pills.
 */
export default function GrammarInteractiveBuilder({
  grammarCatalogStats,
  grammarLevelCards,
  selectedLevelId,
  activeGrammarLevelCard,
  isLoadingFullGrammar,
  levelGrammarItems,
  selectedGrammarIndex,
  currentGrammarItem,
  userGrammarTokens,
  availableGrammarTokens,
  grammarChecked,
  grammarIsCorrect,
  grammarNewlyAwarded,
  isGrammarLevelComplete,
  completedGrammarIds = new Set(),
  handleSelectGrammarLevel,
  resetGrammarQuestionState,
  handleAddGrammarToken,
  handleRemoveGrammarToken,
  handleResetGrammarTokens,
  handleCheckGrammar,
  handlePrevGrammar,
  handleNextGrammar,
}) {
  const levelMasteredCount = levelGrammarItems.filter((it) => completedGrammarIds.has(it.id)).length;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Enter') return;
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button' || tag === 'a') return;
      if (!currentGrammarItem || isGrammarLevelComplete) return;
      if (grammarChecked) {
        e.preventDefault();
        handleNextGrammar();
      } else if (userGrammarTokens.length > 0) {
        e.preventDefault();
        handleCheckGrammar();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentGrammarItem, isGrammarLevelComplete, grammarChecked, userGrammarTokens.length, handleCheckGrammar, handleNextGrammar]);
  return (
    <div className="space-y-5 animate-in fade-in">
      {/* Compact Level Selector Pills */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#748092] dark:text-[#94A3B8] uppercase tracking-wider">
            Chọn cấp độ HSK
          </span>
          <span className="text-xs font-bold text-[#E85D3F]">
            {grammarCatalogStats.totalCurrent} cấu trúc HSK 1–9
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {grammarLevelCards.map((lvl) => {
            const count = grammarCatalogStats.byLevel[lvl.level]?.current || 0;
            const isSelected = selectedLevelId === lvl.level;
            const shortLabel = lvl.level >= 7 ? 'HSK 7–9' : `HSK ${lvl.level}`;
            return (
              <button
                key={lvl.id}
                id={`grammar-level-btn-${lvl.level}`}
                type="button"
                onClick={() => handleSelectGrammarLevel(lvl.level)}
                className={`min-h-11 px-3.5 py-2 rounded-xl border inline-flex items-center gap-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white dark:bg-[#1E293B] border-[#E85D3F] shadow-sm ring-2 ring-[#E85D3F]/20'
                    : 'bg-white/70 dark:bg-[#131B24]/70 border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F]/60'
                }`}
              >
                <span className="text-xs font-black" style={{ color: lvl.color }}>
                  {shortLabel}
                </span>
                <span className="text-[11px] font-bold text-[#748092] bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grammar Question Box */}
      {isLoadingFullGrammar && levelGrammarItems.length === 0 ? (
        <div className="p-8 text-center bg-white dark:bg-[#1E293B] rounded-3xl border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-2">
          <p className="text-xs font-bold text-[#748092]">
            Đang nạp bài tập ghép câu {activeGrammarLevelCard.badge}...
          </p>
        </div>
      ) : levelGrammarItems.length === 0 ? (
        <div className="p-8 text-center bg-white dark:bg-[#1E293B] rounded-3xl border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-3">
          <AlertCircle size={32} className="text-amber-500 mx-auto" />
          <h3 className="text-base font-bold text-[#243447] dark:text-white">
            Chưa có dữ liệu bài tập cho cấp độ này
          </h3>
          <p className="text-xs text-[#748092]">
            Vui lòng chọn cấp độ HSK 1 đến HSK 7–9 ở danh sách phía trên.
          </p>
        </div>
      ) : isGrammarLevelComplete ? (
        <div className="p-8 text-center bg-white dark:bg-[#1E293B] rounded-3xl border border-emerald-200 dark:border-emerald-800 shadow-lg space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 flex items-center justify-center mx-auto">
            <Trophy size={32} />
          </div>
          <h3 className="text-xl font-black text-[#243447] dark:text-white">
            Hoàn thành cấp độ {activeGrammarLevelCard.badge}!
          </h3>
          <p className="text-xs text-[#748092] dark:text-[#94A3B8]">
            Bạn đã luyện tập qua toàn bộ {levelGrammarItems.length} cấu trúc ngữ pháp trọng điểm của
            cấp độ này.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => resetGrammarQuestionState(0)}
              className="px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 text-xs font-bold text-[#243447] dark:text-white flex items-center gap-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Luyện lại cấp này</span>
            </button>
            {selectedLevelId < 7 && (
              <button
                type="button"
                onClick={() => handleSelectGrammarLevel(selectedLevelId + 1)}
                className="px-4 py-2.5 rounded-xl bg-[#E85D3F] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-[#CB4529] shadow-md shadow-[#E85D3F]/25 cursor-pointer"
              >
                <span>Lên cấp tiếp theo</span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>
      ) : currentGrammarItem ? (
        <div className="max-w-2xl mx-auto bg-white dark:bg-[#1E293B] p-6 sm:p-8 rounded-3xl border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-lg space-y-6">
          {/* Card Header & Progress */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 dark:border-white/5 pb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-3 py-1 rounded-full text-xs font-black text-white shadow-xs"
                  style={{ backgroundColor: activeGrammarLevelCard.color }}
                >
                  {activeGrammarLevelCard.badge}
                </span>
                <span className="text-xs font-bold text-[#748092] dark:text-[#94A3B8]">
                  Cấu trúc {selectedGrammarIndex + 1}/{levelGrammarItems.length}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                  Đã thuộc {levelMasteredCount}/{levelGrammarItems.length}
                </span>
                {currentGrammarItem.code && (
                  <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-[10px] font-bold">
                    {currentGrammarItem.code}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {levelGrammarItems.length > 1 && (
                  <select
                    aria-label="Chọn nhanh cấu trúc ngữ pháp"
                    value={selectedGrammarIndex}
                    onChange={(e) => {
                      playClickSound();
                      resetGrammarQuestionState(Number(e.target.value));
                    }}
                    className="max-w-xs min-h-11 px-2 py-1 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] bg-[#FFF9F2] dark:bg-[#131B24] text-xs font-bold text-[#243447] dark:text-white"
                  >
                    {levelGrammarItems.map((it, idx) => (
                      <option key={it.id} value={idx}>
                        {completedGrammarIds.has(it.id) ? '✓ ' : ''}
                        {idx + 1}. {String(it.title || '').slice(0, 32)}
                      </option>
                    ))}
                  </select>
                )}
                <button
                  id="grammar-btn-prev"
                  type="button"
                  onClick={handlePrevGrammar}
                  title="Cấu trúc trước"
                  className="p-1.5 rounded-lg text-[#748092] hover:text-[#243447] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  id="grammar-btn-next"
                  type="button"
                  onClick={handleNextGrammar}
                  title="Cấu trúc sau"
                  className="p-1.5 rounded-lg text-[#748092] hover:text-[#243447] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E85D3F] transition-all duration-300"
                style={{
                  width: `${((selectedGrammarIndex + 1) / levelGrammarItems.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Title, Pattern Formula & Target Meaning */}
          <div className="space-y-2 text-center">
            <h3 className="text-base sm:text-lg font-black text-[#243447] dark:text-white">
              {currentGrammarItem.title}
            </h3>
            {currentGrammarItem.pattern && (
              <div className="inline-block px-3.5 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-xs font-bold text-purple-700 dark:text-purple-200 font-['Noto_Serif_SC']">
                Công thức: {currentGrammarItem.pattern}
              </div>
            )}
            <p className="text-xs sm:text-sm font-bold text-[#E85D3F]">
              Nghĩa tiếng Việt: "{currentGrammarItem.meaning}"
            </p>
            <p className="text-[11px] text-[#748092]">
              Chạm vào các từ bên dưới để ghép thành câu hoàn chỉnh theo đúng ngữ pháp
            </p>
          </div>

          {/* Answer Drop Area */}
          <div className="p-4 sm:p-5 min-h-[90px] rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border-2 border-dashed border-[#F1E5D8] dark:border-[#2B3A4F] flex flex-wrap items-center justify-center gap-2">
            {userGrammarTokens.length === 0 ? (
              <span className="text-xs text-[#748092]">
                (Khu vực hiển thị câu bạn đang ghép)
              </span>
            ) : (
              userGrammarTokens.map((tok, idx) => (
                <button
                  key={idx}
                  id={`selected-token-${idx}`}
                  type="button"
                  onClick={() => handleRemoveGrammarToken(idx)}
                  title="Nhấn để loại bỏ từ này"
                  className="px-3.5 py-2 rounded-xl bg-[#E85D3F] text-white font-['Noto_Serif_SC'] text-base font-bold shadow-xs hover:bg-red-500 transition-colors cursor-pointer active:scale-95"
                >
                  {tok}
                </button>
              ))
            )}
          </div>

          {/* Word Tokens Bank */}
          <div className="space-y-1 text-center">
            <span className="text-[11px] text-[#748092] uppercase font-bold block">
              Ngân hàng từ vựng có thể chọn:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {availableGrammarTokens.map((tok, idx) => (
                <button
                  key={idx}
                  id={`available-token-${idx}`}
                  type="button"
                  onClick={() => handleAddGrammarToken(tok)}
                  className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] font-['Noto_Serif_SC'] text-base font-bold text-[#243447] dark:text-white hover:border-[#E85D3F] hover:shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  {tok}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              id="grammar-reset-btn"
              type="button"
              onClick={handleResetGrammarTokens}
              className="px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 text-xs font-bold text-[#748092] hover:text-[#243447] dark:hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw size={14} />
              <span>Xếp lại</span>
            </button>

            <button
              id="grammar-check-btn"
              type="button"
              disabled={userGrammarTokens.length === 0 || grammarChecked}
              onClick={handleCheckGrammar}
              className="flex-1 py-3 rounded-xl bg-[#E85D3F] hover:bg-[#CB4529] disabled:opacity-50 text-white text-xs font-black shadow-md shadow-[#E85D3F]/25 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Kiểm Tra Đáp Án</span>
              <CheckCircle2 size={16} />
            </button>
          </div>

          {/* Result Feedback Banner */}
          {grammarChecked && (
            <div
              className={`p-4 rounded-2xl border text-left space-y-2 animate-in fade-in ${
                grammarIsCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-black">
                  {grammarIsCorrect ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                  <span>
                    {grammarIsCorrect
                      ? grammarNewlyAwarded
                        ? 'Chính xác tuyệt đối! (+12 XP)'
                        : 'Chính xác!'
                      : 'Chưa đúng thứ tự, hãy thử lại!'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <a
                    href={buildWritingPracticeHash({
                      chars: currentGrammarItem.correctTokens.join(''),
                      source: 'grammar',
                      returnTo: '#grammar',
                    })}
                    className="px-2.5 py-1 rounded-lg bg-white/70 dark:bg-black/30 text-xs font-bold flex items-center gap-1 cursor-pointer text-[#E85D3F]"
                    title="Tập viết câu chuẩn"
                  >
                    <PenTool size={14} />
                    <span className="hidden sm:inline">Tập viết</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => speakChinese(currentGrammarItem.correctTokens.join(''), 0.85)}
                    className="px-2.5 py-1 rounded-lg bg-white/70 dark:bg-black/30 text-xs font-bold flex items-center gap-1 cursor-pointer"
                    title="Nghe câu hoàn chỉnh"
                  >
                    <Volume2 size={14} />
                    <span className="hidden sm:inline">Nghe câu</span>
                  </button>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-white/60 dark:bg-black/20 text-xs space-y-0.5">
                <span className="font-bold text-[#748092] block mb-0.5">Đáp án chuẩn:</span>
                <span className="font-['Noto_Serif_SC'] text-sm font-bold text-[#243447] dark:text-white block">
                  {currentGrammarItem.correctTokens.join(' ')}
                </span>
                {currentGrammarItem.pinyin && (
                  <span className="text-xs font-semibold text-[#E85D3F] block">
                    {currentGrammarItem.pinyin}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#243447] dark:text-[#E2E8F0] leading-relaxed">
                💡 <strong>Quy tắc:</strong> {currentGrammarItem.explanation}
              </p>
              {currentGrammarItem.pitfall && (
                <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
                  ⚠️ <strong>Lưu ý:</strong> {currentGrammarItem.pitfall}
                </p>
              )}

              <button
                id="grammar-next-question-btn"
                type="button"
                onClick={handleNextGrammar}
                className="w-full mt-2 py-2.5 rounded-xl bg-[#243447] text-white hover:bg-black text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>
                  {selectedGrammarIndex === levelGrammarItems.length - 1
                    ? 'Xem kết quả cấp độ'
                    : 'Cấu trúc tiếp theo'}
                </span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
