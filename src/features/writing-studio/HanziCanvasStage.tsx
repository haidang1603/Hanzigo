import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  HelpCircle,
  Palette,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type {
  GridType,
  StrokeAccuracyResult,
} from '../../services/writingStudioService.ts';
import {
  WRITING_DIFFICULTY_TIER_LIST,
  type WritingAttemptScoreResult,
  type WritingDifficultyTierId,
} from '../../utils/hanziWritingEngine.ts';

export interface HanziCanvasStageProps {
  character: string;
  word?: string;
  pinyin?: string;
  meaning?: string;
  containerRef: React.RefObject<HTMLDivElement | null>;
  stageWrapperRef: React.RefObject<HTMLDivElement | null>;
  measuredSize: number;
  tier: WritingDifficultyTierId;
  onTierChange: (tier: WritingDifficultyTierId) => void;
  showRadicalColor: boolean;
  onToggleRadicalColor: () => void;
  gridType: GridType;
  onGridTypeChange: (grid: GridType) => void;
  leniency: number;
  onLeniencyChange: (leniency: number) => void;
  strokeAnimationSpeed: number;
  onSpeedChange: (speed: number) => void;
  mistakeCount: number;
  completedStrokes: number;
  totalStrokes: number;
  stepStrokeIndex: number;
  lastAccuracy: StrokeAccuracyResult | null;
  lastScoreResult: WritingAttemptScoreResult | null;
  isQuizComplete: boolean;
  usedPeek: boolean;
  isPeeking: boolean;
  onAnimate: () => void;
  onAnimateStroke: (index: number) => void;
  onRestart: () => void;
  onHint: () => void;
  onPeek2s: () => void;
  onPlayAudio: () => void;
}

const GRID_OPTIONS: Array<{ id: GridType; label: string }> = [
  { id: 'mizige', label: '米字格' },
  { id: 'tianzige', label: '田字格' },
  { id: 'jiugongge', label: '九宫格' },
];

const SPEED_OPTIONS: readonly number[] = [0.5, 1.0, 1.5];

function GridOverlaySvg({ gridType }: { gridType: GridType }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="98"
        height="98"
        rx="4"
        fill="none"
        stroke="#E85D3F"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      {(gridType === 'mizige' || gridType === 'tianzige') && (
        <>
          <line
            x1="50"
            y1="1"
            x2="50"
            y2="99"
            stroke="#94A3B8"
            strokeOpacity="0.45"
            strokeDasharray="2.5 2.5"
            strokeWidth="0.7"
          />
          <line
            x1="1"
            y1="50"
            x2="99"
            y2="50"
            stroke="#94A3B8"
            strokeOpacity="0.45"
            strokeDasharray="2.5 2.5"
            strokeWidth="0.7"
          />
        </>
      )}
      {gridType === 'mizige' && (
        <>
          <line
            x1="1"
            y1="1"
            x2="99"
            y2="99"
            stroke="#94A3B8"
            strokeOpacity="0.35"
            strokeDasharray="2.5 2.5"
            strokeWidth="0.6"
          />
          <line
            x1="99"
            y1="1"
            x2="1"
            y2="99"
            stroke="#94A3B8"
            strokeOpacity="0.35"
            strokeDasharray="2.5 2.5"
            strokeWidth="0.6"
          />
        </>
      )}
      {gridType === 'jiugongge' && (
        <>
          <line
            x1="33.3"
            y1="1"
            x2="33.3"
            y2="99"
            stroke="#94A3B8"
            strokeOpacity="0.45"
            strokeDasharray="2.5 2.5"
            strokeWidth="0.7"
          />
          <line
            x1="66.6"
            y1="1"
            x2="66.6"
            y2="99"
            stroke="#94A3B8"
            strokeOpacity="0.45"
            strokeDasharray="2.5 2.5"
            strokeWidth="0.7"
          />
          <line
            x1="1"
            y1="33.3"
            x2="99"
            y2="33.3"
            stroke="#94A3B8"
            strokeOpacity="0.45"
            strokeDasharray="2.5 2.5"
            strokeWidth="0.7"
          />
          <line
            x1="1"
            y1="66.6"
            x2="99"
            y2="66.6"
            stroke="#94A3B8"
            strokeOpacity="0.45"
            strokeDasharray="2.5 2.5"
            strokeWidth="0.7"
          />
        </>
      )}
    </svg>
  );
}

export default function HanziCanvasStage({
  character,
  word = '',
  pinyin = '',
  meaning = '',
  containerRef,
  stageWrapperRef,
  measuredSize,
  tier,
  onTierChange,
  showRadicalColor,
  onToggleRadicalColor,
  gridType,
  onGridTypeChange,
  leniency,
  onLeniencyChange,
  strokeAnimationSpeed,
  onSpeedChange,
  mistakeCount,
  completedStrokes,
  totalStrokes,
  stepStrokeIndex,
  lastAccuracy,
  lastScoreResult,
  isQuizComplete,
  usedPeek,
  isPeeking,
  onAnimate,
  onAnimateStroke,
  onRestart,
  onHint,
  onPeek2s,
  onPlayAudio,
}: HanziCanvasStageProps) {
  const hidePromptHanzi = tier === 'tier3' && !isQuizComplete && !isPeeking;
  const safeTotalStrokes = Math.max(0, totalStrokes);
  const displayStepNumber = safeTotalStrokes > 0 ? Math.min(safeTotalStrokes, stepStrokeIndex + 1) : 0;

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-xs space-y-4">
      {/* Trụ cột 1: Bộ chuyển 3 bậc độ khó (Tập đồ · Nhớ nét · Viết mù) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {WRITING_DIFFICULTY_TIER_LIST.map((opt) => {
          const active = tier === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onTierChange(opt.id)}
              className={`min-h-11 px-3 py-2.5 rounded-2xl text-left border transition-all cursor-pointer ${active
                ? 'bg-[#E85D3F] text-white border-[#E85D3F] shadow-sm'
                : 'bg-[#FAF6F0] dark:bg-[#0F172A] border-[#EFE4D6] dark:border-[#2B3A4F] text-[#243447] dark:text-white hover:border-[#E85D3F]/60'
                }`}
            >
              <div className="text-xs font-extrabold flex items-center gap-1.5">
                {opt.id === 'tier1' && <Eye size={13} />}
                {opt.id === 'tier2' && <Sparkles size={13} />}
                {opt.id === 'tier3' && <EyeOff size={13} />}
                <span>{opt.label}</span>
              </div>
              <div
                className={`text-[11px] mt-0.5 ${active ? 'text-white/90' : 'text-[#748092] dark:text-slate-400'
                  }`}
              >
                {opt.description}
              </div>
            </button>
          );
        })}
      </div>

      {/* Khu vực đề bài & Trạng thái nét */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F]">
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {hidePromptHanzi ? (
              <span className="px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-extrabold">
                Đang ẩn mặt chữ (Viết mù)
              </span>
            ) : (
              <span className="text-2xl font-black text-[#243447] dark:text-white">
                {character}
              </span>
            )}

            {word && word !== character && !hidePromptHanzi && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-white dark:bg-[#1E293B] text-[#5B6B7F] dark:text-slate-300 border border-[#EFE4D6] dark:border-[#2B3A4F]">
                Từ: {word}
              </span>
            )}

            {pinyin && (
              <span className="text-sm font-extrabold text-[#E85D3F]">{pinyin}</span>
            )}
            {meaning && (
              <span className="text-xs text-[#5B6B7F] dark:text-slate-300">
                {meaning}
              </span>
            )}
          </div>

          {tier === 'tier3' && !isQuizComplete && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={onPlayAudio}
                className="min-h-11 px-3 py-1.5 rounded-xl bg-[#E85D3F] hover:bg-[#d44d30] text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
              >
                <Volume2 size={14} />
                <span>Nghe lại</span>
              </button>
              <button
                type="button"
                onClick={onPeek2s}
                disabled={isPeeking}
                className="min-h-11 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#EFE4D6] dark:border-[#2B3A4F] text-[#243447] dark:text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <Eye size={14} className="text-amber-600" />
                <span>{isPeeking ? 'Đang hiện nét...' : 'Xem nhanh 2s'}</span>
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={onToggleRadicalColor}
            className={`min-h-11 px-3 py-1.5 rounded-xl border cursor-pointer inline-flex items-center gap-1.5 ${showRadicalColor
              ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
              : 'bg-white dark:bg-[#1E293B] border-[#EFE4D6] dark:border-[#2B3A4F] text-[#5B6B7F] dark:text-slate-300'
              }`}
          >
            <Palette size={14} />
            <span>Tô màu bộ thủ: {showRadicalColor ? 'Bật' : 'Tắt'}</span>
          </button>

          <span className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#1E293B] border border-[#EFE4D6] dark:border-[#2B3A4F] text-[#243447] dark:text-white">
            Nét: {completedStrokes}/{safeTotalStrokes || '?'}
          </span>
          <span
            className={`px-2.5 py-1.5 rounded-lg ${mistakeCount > 0
              ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300'
              : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
              }`}
          >
            Lỗi: {mistakeCount}
          </span>
        </div>
      </div>

      {/* Trụ cột 4: Khung viết khóa touchAction Mobile + Mễ tự cách SVG */}
      <div
        ref={stageWrapperRef}
        className="w-full flex flex-col items-center gap-4"
      >
        <div
          className="relative w-full max-w-[320px] aspect-square rounded-2xl bg-[#FFFDF9] dark:bg-[#0F172A] shadow-inner flex items-center justify-center overflow-hidden touch-none overscroll-contain select-none"
          style={{
            width: `${measuredSize}px`,
            height: `${measuredSize}px`,
            touchAction: 'none',
            overscrollBehavior: 'contain',
            userSelect: 'none',
          }}
        >
          <GridOverlaySvg gridType={gridType} />
          <div
            ref={containerRef}
            className="relative z-10 flex items-center justify-center touch-none overscroll-contain select-none"
            style={{
              width: `${measuredSize}px`,
              height: `${measuredSize}px`,
              touchAction: 'none',
              overscrollBehavior: 'contain',
              userSelect: 'none',
            }}
            aria-label={
              hidePromptHanzi
                ? 'Khung tập viết chế độ viết mù'
                : `Khung tập viết chữ ${character}`
            }
          />
        </div>

        {/* Trụ cột 5: Kết quả hoàn thành + Huy hiệu bậc vừa đạt */}
        {isQuizComplete && lastAccuracy && (
          <div className="w-full max-w-md p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2">
              <Sparkles size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300 flex flex-wrap items-center gap-1.5">
                  <span>
                    Hoàn thành "{character}" · Độ chính xác {lastAccuracy.accuracyScore}%
                  </span>
                  {lastScoreResult?.badgeLabel && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                      {lastScoreResult.badgeLabel}
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                  {lastAccuracy.totalMistakes === 0
                    ? 'Xuất sắc! Không sai nét nào.'
                    : `Sai ${lastAccuracy.totalMistakes} lần${lastAccuracy.mistakenStrokeIndices.length > 0
                      ? ` (nét ${lastAccuracy.mistakenStrokeIndices
                        .map((i) => `#${i + 1}`)
                        .join(', ')})`
                      : ''
                    }.`}
                </div>
                {tier === 'tier3' && usedPeek && (
                  <div className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                    Lượt này có dùng Xem nhanh — hãy viết lại 1 lượt không xem gợi ý để đạt Thành thạo viết mù.
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={onRestart}
              className="min-h-11 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shrink-0"
            >
              Viết lại
            </button>
          </div>
        )}
      </div>

      {/* Bộ điều khiển xem nét chuyên sâu (0.5x / 1.0x / 1.5x + Xem từng nét) */}
      <div className="pt-3 border-t border-[#F1E5D8] dark:border-[#2B3A4F] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onAnimate}
              className="min-h-11 px-3 py-2 rounded-xl bg-[#243447] hover:bg-[#1a2636] text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
            >
              <Play size={13} />
              <span>Xem toàn bộ</span>
            </button>

            <button
              type="button"
              onClick={onHint}
              className="min-h-11 px-3 py-2 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:opacity-90 text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
            >
              <HelpCircle size={13} />
              <span>Gợi ý nét</span>
            </button>

            <button
              type="button"
              onClick={onRestart}
              className="min-h-11 px-3 py-2 rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] text-[#243447] dark:text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
            >
              <RotateCcw size={13} />
              <span>Viết lại</span>
            </button>

            <button
              type="button"
              onClick={onPlayAudio}
              className="min-h-11 px-3 py-2 rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] text-[#243447] dark:text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
            >
              <Volume2 size={13} className="text-[#E85D3F]" />
              <span>Phát âm</span>
            </button>
          </div>

          {/* Điều khiển từng nét (Nét X / Y) */}
          <div className="inline-flex items-center gap-1.5 bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] rounded-xl p-1">
            <button
              type="button"
              onClick={() => onAnimateStroke(Math.max(0, stepStrokeIndex - 1))}
              disabled={safeTotalStrokes === 0 || stepStrokeIndex <= 0}
              aria-label="Xem nét trước"
              className="min-h-11 px-2.5 rounded-lg bg-white dark:bg-[#1E293B] text-[#243447] dark:text-white disabled:opacity-40 cursor-pointer inline-flex items-center"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              onClick={() => onAnimateStroke(stepStrokeIndex)}
              disabled={safeTotalStrokes === 0}
              className="min-h-11 px-2.5 rounded-lg text-xs font-bold text-[#243447] dark:text-white hover:text-[#E85D3F] cursor-pointer disabled:opacity-40"
            >
              Xem từng nét: {displayStepNumber}/{safeTotalStrokes || '?'}
            </button>
            <button
              type="button"
              onClick={() =>
                onAnimateStroke(Math.min(Math.max(0, safeTotalStrokes - 1), stepStrokeIndex + 1))
              }
              disabled={safeTotalStrokes === 0 || stepStrokeIndex >= safeTotalStrokes - 1}
              aria-label="Xem nét tiếp theo"
              className="min-h-11 px-2.5 rounded-lg bg-white dark:bg-[#1E293B] text-[#243447] dark:text-white disabled:opacity-40 cursor-pointer inline-flex items-center"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Tốc độ mẫu nét: 0.5x · 1.0x · 1.5x */}
          <div className="inline-flex items-center gap-1 rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] p-1 border border-[#EFE4D6] dark:border-[#2B3A4F]">
            <span className="px-2 text-[11px] font-bold text-[#748092]">Tốc độ:</span>
            {SPEED_OPTIONS.map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => onSpeedChange(spd)}
                className={`min-h-11 px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${strokeAnimationSpeed === spd
                  ? 'bg-[#E85D3F] text-white'
                  : 'text-[#5B6B7F] dark:text-slate-300'
                  }`}
              >
                {spd.toFixed(1)}x
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Grid selector */}
            <div className="inline-flex rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] p-1 border border-[#EFE4D6] dark:border-[#2B3A4F]">
              {GRID_OPTIONS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onGridTypeChange(g.id)}
                  className={`min-h-11 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${gridType === g.id
                    ? 'bg-[#E85D3F] text-white'
                    : 'text-[#5B6B7F] dark:text-slate-300'
                    }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            {/* Leniency selector */}
            <select
              aria-label="Độ khắt khe chấm nét"
              value={String(leniency)}
              onChange={(e) => onLeniencyChange(Number(e.target.value))}
              className="min-h-11 px-2.5 py-1.5 rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] text-base sm:text-xs font-bold cursor-pointer"
            >
              <option value="1">Chấm dễ (1.0)</option>
              <option value="0.75">Chấm chặt (0.75)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
