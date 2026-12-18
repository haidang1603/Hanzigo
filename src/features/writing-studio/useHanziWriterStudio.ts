import { useCallback, useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  calculateStrokeAccuracy,
  recordWritingAttempt,
  type GridType,
  type HanziCharacterMasteryRecord,
  type HanziWritingLogRecord,
  type StrokeAccuracyResult,
  type WritingMode,
} from '../../services/writingStudioService.ts';
import {
  computeWritingAttemptScore,
  WRITING_DIFFICULTY_TIERS,
  type WritingAttemptScoreResult,
  type WritingDifficultyTierId,
} from '../../utils/hanziWritingEngine.ts';
import { speakChinese, stopChineseSpeech } from '../../utils/audio.js';

export interface CharacterStrokeData {
  strokes: string[];
  medians: number[][][];
}

export interface UseHanziWriterStudioOptions {
  character: string;
  word?: string;
  sourceVocabId?: string | null;
  user?: { id?: string | null } | null;
  stageSize?: number;
  onAttemptRecorded?: (result: {
    log: HanziWritingLogRecord;
    mastery: HanziCharacterMasteryRecord;
    scoreResult: WritingAttemptScoreResult;
  }) => void;
}

function modeToTier(mode: WritingMode): WritingDifficultyTierId {
  if (mode === 'dictation') return 'tier3';
  if (mode === 'recall') return 'tier2';
  return 'tier1';
}

export function useHanziWriterStudio({
  character,
  word = '',
  sourceVocabId = null,
  user = null,
  stageSize = 280,
  onAttemptRecorded,
}: UseHanziWriterStudioOptions) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<ReturnType<typeof HanziWriter.create> | null>(null);
  const strokeMistakesRef = useRef<Record<number, number>>({});
  const quizStartTimeRef = useRef<number>(Date.now());
  const peekTimerRef = useRef<number | null>(null);
  const usedPeekRef = useRef<boolean>(false);
  const onAttemptRecordedRef = useRef(onAttemptRecorded);
  onAttemptRecordedRef.current = onAttemptRecorded;

  const [tier, setTierState] = useState<WritingDifficultyTierId>('tier1');
  const [showRadicalColor, setShowRadicalColor] = useState<boolean>(true);
  const [gridType, setGridType] = useState<GridType>('mizige');
  const [leniency, setLeniency] = useState<number>(1.0);
  const [strokeAnimationSpeed, setStrokeAnimationSpeed] = useState<number>(1.0);
  const [measuredSize, setMeasuredSize] = useState<number>(
    Math.max(220, Math.min(300, stageSize))
  );

  const [strokeData, setStrokeData] = useState<CharacterStrokeData | null>(null);
  const [isLoadingChar, setIsLoadingChar] = useState<boolean>(false);
  const [mistakenStrokeIndices, setMistakenStrokeIndices] = useState<number[]>([]);
  const [mistakeCount, setMistakeCount] = useState<number>(0);
  const [completedStrokes, setCompletedStrokes] = useState<number>(0);
  const [activeStrokeIndex, setActiveStrokeIndex] = useState<number>(0);
  const [stepStrokeIndex, setStepStrokeIndex] = useState<number>(0);
  const [lastAccuracy, setLastAccuracy] = useState<StrokeAccuracyResult | null>(null);
  const [lastScoreResult, setLastScoreResult] = useState<WritingAttemptScoreResult | null>(null);
  const [isQuizComplete, setIsQuizComplete] = useState<boolean>(false);
  const [usedPeek, setUsedPeek] = useState<boolean>(false);
  const [isPeeking, setIsPeeking] = useState<boolean>(false);

  const tierConfig = WRITING_DIFFICULTY_TIERS[tier];
  const mode: WritingMode = tierConfig.dbMode;

  const setTier = useCallback((nextTier: WritingDifficultyTierId) => {
    setTierState(nextTier);
    setShowRadicalColor(WRITING_DIFFICULTY_TIERS[nextTier].defaultRadicalColor);
  }, []);

  const setMode = useCallback(
    (nextMode: WritingMode) => {
      setTier(modeToTier(nextMode));
    },
    [setTier]
  );

  // Đo chiều rộng khả dụng bằng ResizeObserver (giữ khung vuông trong khoảng 220..300px)
  useEffect(() => {
    const el = stageWrapperRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const updateSize = () => {
      const w = el.clientWidth || stageSize;
      const clamped = Math.max(220, Math.min(300, Math.floor(w)));
      setMeasuredSize((prev) => (prev === clamped ? prev : clamped));
    };

    updateSize();
    const observer = new ResizeObserver(() => {
      updateSize();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [stageSize]);

  const playAudio = useCallback(() => {
    const text = word || character;
    if (text) {
      void speakChinese(text, 0.85);
    }
  }, [word, character]);

  const clearPeekTimer = useCallback(() => {
    if (peekTimerRef.current !== null) {
      window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
  }, []);

  const startQuiz = useCallback(() => {
    const writer = writerRef.current;
    if (!writer) return;

    clearPeekTimer();
    strokeMistakesRef.current = {};
    quizStartTimeRef.current = Date.now();
    usedPeekRef.current = false;
    setUsedPeek(false);
    setIsPeeking(false);
    setMistakenStrokeIndices([]);
    setMistakeCount(0);
    setCompletedStrokes(0);
    setActiveStrokeIndex(0);
    setStepStrokeIndex(0);
    setLastAccuracy(null);
    setLastScoreResult(null);
    setIsQuizComplete(false);

    if (tier === 'tier3') {
      playAudio();
    }

    const activeTierCfg = WRITING_DIFFICULTY_TIERS[tier];
    writer.quiz({
      leniency,
      showHintAfterMisses: activeTierCfg.showHintAfterMisses,
      highlightOnComplete: true,
      onMistake: (strokeDataInfo: { strokeNum: number }) => {
        const sIdx = strokeDataInfo.strokeNum;
        const prev = strokeMistakesRef.current[sIdx] ?? 0;
        strokeMistakesRef.current[sIdx] = prev + 1;

        setMistakeCount((c) => c + 1);
        setMistakenStrokeIndices((prevArr) =>
          prevArr.includes(sIdx) ? prevArr : [...prevArr, sIdx]
        );
      },
      onCorrectStroke: (strokeDataInfo: { strokeNum: number; strokesRemaining: number }) => {
        setCompletedStrokes(strokeDataInfo.strokeNum + 1);
        setActiveStrokeIndex(
          strokeDataInfo.strokesRemaining > 0
            ? strokeDataInfo.strokeNum + 1
            : strokeDataInfo.strokeNum
        );
      },
      onComplete: (summaryData: { totalMistakes: number }) => {
        const totalStrokes = strokeData?.strokes.length || completedStrokes || 1;
        const durationMs = Date.now() - quizStartTimeRef.current;
        const computed = calculateStrokeAccuracy({
          mode: activeTierCfg.dbMode,
          totalStrokes,
          strokeMistakes: strokeMistakesRef.current,
        });
        const totalMistakes = Math.max(
          computed.totalMistakes,
          summaryData?.totalMistakes ?? 0
        );
        const scoreResult = computeWritingAttemptScore({
          correctStrokes: totalStrokes,
          totalMistakes,
          tier,
          usedPeek: usedPeekRef.current,
        });

        setLastAccuracy({
          ...computed,
          totalMistakes,
          accuracyScore: scoreResult.accuracyPct,
        });
        setLastScoreResult(scoreResult);
        setIsQuizComplete(true);

        void recordWritingAttempt({
          user,
          character,
          sourceVocabId,
          mode: activeTierCfg.dbMode,
          totalStrokes,
          strokeMistakes: strokeMistakesRef.current,
          durationMs,
        }).then((res) => {
          onAttemptRecordedRef.current?.({ ...res, scoreResult });
        });
      },
    });
  }, [
    clearPeekTimer,
    tier,
    leniency,
    playAudio,
    strokeData?.strokes.length,
    completedStrokes,
    user,
    character,
    sourceVocabId,
  ]);

  // Nạp dữ liệu nét và khởi tạo HanziWriter (dọn sạch bằng replaceChildren())
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !character) return;

    let cancelled = false;
    clearPeekTimer();
    stopChineseSpeech();
    container.replaceChildren();
    setIsLoadingChar(true);
    setMistakenStrokeIndices([]);
    setMistakeCount(0);
    setCompletedStrokes(0);
    setActiveStrokeIndex(0);
    setStepStrokeIndex(0);
    setLastAccuracy(null);
    setLastScoreResult(null);
    setIsQuizComplete(false);
    usedPeekRef.current = false;
    setUsedPeek(false);
    setIsPeeking(false);

    void HanziWriter.loadCharacterData(character)
      .then((data: CharacterStrokeData | null) => {
        if (!cancelled && data) {
          setStrokeData(data);
        }
      })
      .catch(() => {
        if (!cancelled) setStrokeData(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingChar(false);
      });

    const activeTierCfg = WRITING_DIFFICULTY_TIERS[tier];
    const writer = HanziWriter.create(container, character, {
      width: measuredSize,
      height: measuredSize,
      padding: 16,
      showOutline: activeTierCfg.showOutline,
      showCharacter: activeTierCfg.showCharacter,
      strokeAnimationSpeed,
      delayBetweenStrokes: 180,
      strokeColor: '#243447',
      radicalColor: showRadicalColor ? '#dc2626' : '#243447',
      outlineColor: '#CBD5E1',
      drawingColor: '#E85D3F',
      drawingWidth: 16,
      highlightColor: '#F59E0B',
      showHintAfterMisses: activeTierCfg.showHintAfterMisses,
      leniency,
    });

    writerRef.current = writer;

    const timer = window.setTimeout(() => {
      if (!cancelled) {
        startQuiz();
      }
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      clearPeekTimer();
      stopChineseSpeech();
      if (writerRef.current) {
        try {
          writerRef.current.cancelQuiz?.();
          writerRef.current.pauseAnimation?.();
        } catch {
          // Bỏ qua lỗi dọn dẹp animation khi unmount
        }
      }
      writerRef.current = null;
      container.replaceChildren();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character, tier, showRadicalColor, leniency, strokeAnimationSpeed, measuredSize]);

  const animateCharacter = useCallback(() => {
    const writer = writerRef.current;
    if (!writer) return;
    if (tier === 'tier3') {
      usedPeekRef.current = true;
      setUsedPeek(true);
    }
    writer.showOutline();
    writer.animateCharacter({
      onComplete: () => {
        if (!WRITING_DIFFICULTY_TIERS[tier].showOutline) {
          writer.hideOutline();
        }
        startQuiz();
      },
    });
  }, [tier, startQuiz]);

  const animateSingleStroke = useCallback(
    (rawIndex: number) => {
      const total = strokeData?.strokes.length ?? 0;
      if (total <= 0) return;
      const safeIdx = Math.max(0, Math.min(total - 1, Math.trunc(rawIndex)));
      setStepStrokeIndex(safeIdx);

      const writer = writerRef.current as unknown as {
        animateStroke?: (strokeNum: number, opts?: { onComplete?: () => void }) => void;
        highlightStroke?: (strokeNum: number) => void;
        showOutline?: () => void;
        hideOutline?: () => void;
      } | null;

      if (!writer) return;
      if (tier === 'tier3') {
        usedPeekRef.current = true;
        setUsedPeek(true);
      }
      writer.showOutline?.();
      if (typeof writer.animateStroke === 'function') {
        writer.animateStroke(safeIdx, {
          onComplete: () => {
            if (!WRITING_DIFFICULTY_TIERS[tier].showOutline) {
              writer.hideOutline?.();
            }
          },
        });
      } else {
        writer.highlightStroke?.(safeIdx);
      }
    },
    [strokeData?.strokes.length, tier]
  );

  const hintCurrentStroke = useCallback(() => {
    const writer = writerRef.current as unknown as {
      highlightStroke?: (idx: number) => void;
    } | null;
    if (tier === 'tier3') {
      usedPeekRef.current = true;
      setUsedPeek(true);
    }
    writer?.highlightStroke?.(activeStrokeIndex);
  }, [activeStrokeIndex, tier]);

  const triggerPeek2s = useCallback(() => {
    const writer = writerRef.current;
    if (!writer) return;
    clearPeekTimer();
    usedPeekRef.current = true;
    setUsedPeek(true);
    setIsPeeking(true);
    writer.showOutline();

    peekTimerRef.current = window.setTimeout(() => {
      setIsPeeking(false);
      if (!WRITING_DIFFICULTY_TIERS[tier].showOutline) {
        writer.hideOutline();
      }
      peekTimerRef.current = null;
    }, 2000);
  }, [clearPeekTimer, tier]);

  return {
    containerRef,
    stageWrapperRef,
    measuredSize,
    tier,
    setTier,
    tierConfig,
    mode,
    setMode,
    showRadicalColor,
    setShowRadicalColor,
    gridType,
    setGridType,
    leniency,
    setLeniency,
    strokeAnimationSpeed,
    setStrokeAnimationSpeed,
    strokeData,
    isLoadingChar,
    mistakenStrokeIndices,
    mistakeCount,
    completedStrokes,
    activeStrokeIndex,
    stepStrokeIndex,
    setStepStrokeIndex,
    lastAccuracy,
    lastScoreResult,
    isQuizComplete,
    usedPeek,
    isPeeking,
    animateCharacter,
    animateSingleStroke,
    startQuiz,
    hintCurrentStroke,
    triggerPeek2s,
    playAudio,
  };
}
