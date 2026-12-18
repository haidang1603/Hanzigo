import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  PenTool,
  Send,
} from 'lucide-react';
import {
  getSavedDeckForWriting,
  getWritingHistoryAndMastery,
  WritingQueueManager,
  type HanziCharacterMasteryRecord,
  type HanziWritingLogRecord,
} from '../../services/writingStudioService.ts';
import { preloadHanziIdsDataset } from '../../services/hanziDecompositionLoader.js';
import { getHanziDecompositionAsync } from '../../data/hanziDecomposition.js';
import { listVocabItems } from '../../services/vocabWorkspaceService.ts';
import { recordMistakeEntry } from '../../services/mistakeNotebookService.js';
import {
  extractHanziQueue,
  getStrokeOrderRuleTip,
  mergeCharacterMastery,
  parseWritingPracticeHash,
  readUserTierMasteryMap,
  writeUserTierMasteryMap,
  type CharacterTierMasteryProgress,
  type WritingDeepLinkSource,
} from '../../utils/hanziWritingEngine.ts';
import HanziCanvasStage from './HanziCanvasStage.tsx';
import StrokeBreakdownStrip from './StrokeBreakdownStrip.tsx';
import { useHanziWriterStudio } from './useHanziWriterStudio.ts';
import WritingHistoryAnalytics from './WritingHistoryAnalytics.tsx';

export interface HanziWritingStudioProps {
  user?: { id?: string | null; uid?: string | null } | null;
  initialText?: string;
}

type QueueSourceTab = 'custom' | 'lesson' | 'srs';

interface LessonOption {
  id: string;
  canonicalId?: string;
  stringId?: string;
  level: number;
  title: string;
  words: Array<{ hanzi: string; pinyin?: string; meaning?: string }>;
}

interface DecompInfo {
  char?: string;
  hanviet?: string;
  radical?: string;
  radicalMeaning?: string;
  etymologyType?: string;
  structure?: { code?: string; name?: string; desc?: string };
  components?: Array<{ char?: string; part?: string; role?: string; meaning?: string }>;
  mnemonic?: string;
}

function normalizeLessonLevel(rawLevel: unknown): number {
  if (typeof rawLevel === 'number' && Number.isInteger(rawLevel)) return rawLevel;
  const m = String(rawLevel || '').match(/(\d+)/);
  return m ? Number.parseInt(m[1], 10) : 1;
}

function extractWordsFromLesson(lesson: Record<string, unknown>): Array<{
  hanzi: string;
  pinyin?: string;
  meaning?: string;
}> {
  const words: Array<{ hanzi: string; pinyin?: string; meaning?: string }> = [];
  const step2 = lesson.step2_vocabulary;
  const items = Array.isArray(step2)
    ? step2
    : Array.isArray((step2 as { items?: unknown[] } | undefined)?.items)
      ? (step2 as { items: unknown[] }).items
      : [];

  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const h = String(obj.hanzi || obj.word || '').trim();
    if (h) {
      words.push({
        hanzi: h,
        pinyin: String(obj.pinyin || ''),
        meaning: String(obj.meaningVi || obj.meaning || ''),
      });
    }
  }

  if (words.length === 0 && Array.isArray(lesson.keyVocab)) {
    for (const w of lesson.keyVocab) {
      const h = String(w || '').trim();
      if (h) words.push({ hanzi: h });
    }
  }

  return words;
}

export default function HanziWritingStudio({
  user = null,
  initialText = '图书馆',
}: HanziWritingStudioProps) {
  const [sourceTab, setSourceTab] = useState<QueueSourceTab>('custom');
  const [queueInput, setQueueInput] = useState(initialText);
  const [preserveWordOrder, setPreserveWordOrder] = useState(true);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const queueRef = useMemo(() => new WritingQueueManager(initialText), [initialText]);
  const [queueVersion, setQueueVersion] = useState(0);
  const [completedSessionIndices, setCompletedSessionIndices] = useState<Set<number>>(
    () => new Set()
  );

  // Nguồn Bài học HSK (nạp lười khi mở tab Bài học hoặc đọc hash ?lessonId=)
  const [lessonsCatalog, setLessonsCatalog] = useState<LessonOption[]>([]);
  const [isLoadingLessons, setIsLoadingLessons] = useState(false);
  const [selectedHskLevel, setSelectedHskLevel] = useState<number>(1);
  const [selectedLessonId, setSelectedLessonId] = useState<string>('');
  const [queueNotice, setQueueNotice] = useState<string>('');
  const [deepLinkSource, setDeepLinkSource] = useState<WritingDeepLinkSource | null>(null);
  const [returnToHash, setReturnToHash] = useState<string | null>(null);

  // Nguồn SRS (lapses > 0)
  const [srsWeakWords, setSrsWeakWords] = useState<
    Array<{ hanzi: string; pinyin?: string; meaning?: string; lapses?: number }>
  >([]);
  const [isLoadingSrs, setIsLoadingSrs] = useState(false);

  // Chiết tự IDS 3.000 chữ bất đồng bộ
  const [decomp, setDecomp] = useState<DecompInfo | null>(null);
  const [isLoadingDecomp, setIsLoadingDecomp] = useState(false);

  // Lịch sử & tiến độ 3 bậc cô lập theo userId
  const [logs, setLogs] = useState<HanziWritingLogRecord[]>([]);
  const [masteryList, setMasteryList] = useState<HanziCharacterMasteryRecord[]>([]);
  const [mostMistaken, setMostMistaken] = useState<HanziCharacterMasteryRecord[]>([]);
  const [tierMasteryMap, setTierMasteryMap] = useState<
    Record<string, CharacterTierMasteryProgress>
  >(() => readUserTierMasteryMap(user));

  const autoAdvanceTimerRef = useRef<number | null>(null);

  const clearAutoAdvanceTimer = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    setTierMasteryMap(readUserTierMasteryMap(user));
  }, [user]);

  const refreshHistory = useCallback(() => {
    void getWritingHistoryAndMastery(user).then((res) => {
      setLogs(res.logs);
      setMasteryList(res.masteryList);
      setMostMistaken(res.mostMistakenCharacters);
    });
  }, [user]);

  useEffect(() => {
    refreshHistory();
  }, [refreshHistory]);

  useEffect(() => {
    void preloadHanziIdsDataset();
    return () => {
      clearAutoAdvanceTimer();
    };
  }, [clearAutoAdvanceTimer]);

  const loadNormalizedQueue = useCallback(
    (
      entries: Array<{
        character: string;
        word: string;
        pinyin: string;
        meaning: string;
        vocabId: string | null;
      }>,
      notice = ''
    ) => {
      clearAutoAdvanceTimer();
      if (entries.length === 0) {
        setQueueNotice(notice || 'Không tìm thấy chữ Hán hợp lệ để nạp vào hàng đợi.');
        return;
      }
      const mapped = entries.map((e) => ({
        hanzi: e.character,
        pinyin: e.pinyin,
        meaning: e.meaning,
        vocabId: e.vocabId,
      }));
      queueRef.load(mapped);
      // Giữ lại word gốc cho từng mục để phát âm từ ghép chính xác
      const loadedItems = queueRef.getItems();
      for (let i = 0; i < loadedItems.length && i < entries.length; i += 1) {
        loadedItems[i].word = entries[i].word;
      }
      setCompletedSessionIndices(new Set());
      setQueueNotice(notice);
      setQueueVersion((v) => v + 1);
    },
    [clearAutoAdvanceTimer, queueRef]
  );

  // Nạp catalog 180 bài học bất đồng bộ (chỉ tải khi cần)
  const ensureLessonsCatalog = useCallback(async (): Promise<LessonOption[]> => {
    if (lessonsCatalog.length > 0) return lessonsCatalog;
    setIsLoadingLessons(true);
    try {
      const [{ LEARNING_LESSONS }, hsk79Mod] = await Promise.all([
        import('../../data/learningPathData.js'),
        import('../../features/curriculum/hsk7to9CurriculumData.js').catch(() => ({
          HSK_7_TO_9_LESSONS: [],
        })),
      ]);
      const combined = [
        ...(Array.isArray(LEARNING_LESSONS) ? LEARNING_LESSONS : []),
        ...(Array.isArray(hsk79Mod?.HSK_7_TO_9_LESSONS) ? hsk79Mod.HSK_7_TO_9_LESSONS : []),
      ];
      const options: LessonOption[] = combined.map((raw) => {
        const obj = raw as Record<string, unknown>;
        return {
          id: String(obj.id || ''),
          canonicalId: obj.canonicalId ? String(obj.canonicalId) : undefined,
          stringId: obj.stringId ? String(obj.stringId) : undefined,
          level: normalizeLessonLevel(obj.level),
          title: String(obj.title || obj.zh || obj.id || ''),
          words: extractWordsFromLesson(obj),
        };
      });
      setLessonsCatalog(options);
      const firstInLvl = options.find((o) => o.level === selectedHskLevel);
      if (firstInLvl) setSelectedLessonId(firstInLvl.id);
      return options;
    } finally {
      setIsLoadingLessons(false);
    }
  }, [lessonsCatalog, selectedHskLevel]);

  // Đọc & đồng bộ tham số deep-link (#writing?chars=...&lessonId=...&source=...&returnTo=...)
  const syncFromLocationHash = useCallback(() => {
    if (typeof window === 'undefined') return;
    const parsed = parseWritingPracticeHash(window.location.hash);
    setDeepLinkSource(parsed.source);
    setReturnToHash(parsed.returnTo);

    if (parsed.charList.length > 0) {
      setSourceTab('custom');
      setPreserveWordOrder(true);
      setQueueInput(parsed.chars);
      const extracted = extractHanziQueue(parsed.chars, {
        maxChars: 30,
        preserveWordOrder: true,
      });
      if (extracted.length > 0) {
        const sourceNotice =
          parsed.source === 'lesson'
            ? `Đã nạp ${extracted.length} chữ từ Bài học.`
            : parsed.source === 'srs'
              ? `Đã nạp ${extracted.length} chữ từ Flashcard SRS.`
              : parsed.source === 'vocabulary'
                ? `Đã nạp ${extracted.length} chữ từ Kho từ vựng.`
                : `Đã nạp ${extracted.length} chữ từ liên kết bài học.`;
        loadNormalizedQueue(extracted, sourceNotice);
      }
      return;
    }

    if (parsed.lessonId) {
      setSourceTab('lesson');
      void ensureLessonsCatalog().then((options) => {
        const targetId = parsed.lessonId;
        const match = options.find(
          (l) => l.id === targetId || l.canonicalId === targetId || l.stringId === targetId
        );
        if (!match) return;
        setSelectedHskLevel(match.level);
        setSelectedLessonId(match.id);
        const extracted = extractHanziQueue(match.words, { maxChars: 30 });
        if (extracted.length > 0) {
          loadNormalizedQueue(
            extracted,
            `Đã nạp ${extracted.length} chữ từ bài "${match.title}".`
          );
        }
      });
    }
  }, [ensureLessonsCatalog, loadNormalizedQueue]);

  useEffect(() => {
    syncFromLocationHash();
    if (typeof window === 'undefined') return undefined;
    window.addEventListener('hashchange', syncFromLocationHash);
    return () => {
      window.removeEventListener('hashchange', syncFromLocationHash);
    };
  }, [syncFromLocationHash]);

  // Nạp danh sách từ hay quên SRS khi chọn tab SRS hoặc đổi user
  const refreshSrsWeakWords = useCallback(async () => {
    setIsLoadingSrs(true);
    try {
      const items = await listVocabItems(user);
      const weak = (Array.isArray(items) ? items : [])
        .filter((it) => Number(it.lapses || 0) > 0)
        .sort((a, b) => Number(b.lapses || 0) - Number(a.lapses || 0))
        .slice(0, 20)
        .map((it) => ({
          hanzi: it.hanzi,
          pinyin: it.pinyin,
          meaning: it.meaningVi,
          lapses: it.lapses,
        }));

      if (weak.length > 0) {
        setSrsWeakWords(weak);
      } else {
        const savedDeck = getSavedDeckForWriting(user);
        setSrsWeakWords(savedDeck.slice(0, 20));
      }
    } catch {
      setSrsWeakWords(getSavedDeckForWriting(user).slice(0, 20));
    } finally {
      setIsLoadingSrs(false);
    }
  }, [user]);

  useEffect(() => {
    if (sourceTab === 'lesson') {
      void ensureLessonsCatalog();
    } else if (sourceTab === 'srs') {
      void refreshSrsWeakWords();
    }
  }, [sourceTab, ensureLessonsCatalog, refreshSrsWeakWords]);

  const queueItems = useMemo(() => {
    void queueVersion;
    return queueRef.getItems();
  }, [queueRef, queueVersion]);

  const currentItem = useMemo(() => {
    void queueVersion;
    return queueRef.getCurrentItem();
  }, [queueRef, queueVersion]);

  const progress = useMemo(() => {
    void queueVersion;
    return queueRef.getProgress();
  }, [queueRef, queueVersion]);

  const activeChar = currentItem?.character || '字';
  const activeCursor = Math.max(0, progress.current - 1);

  // Tải bất đồng bộ chiết tự IDS 3.000 chữ cho chữ hiện tại
  useEffect(() => {
    let cancelled = false;
    setIsLoadingDecomp(true);
    void getHanziDecompositionAsync(activeChar)
      .then((res) => {
        if (!cancelled) {
          setDecomp((res as DecompInfo | null) || null);
        }
      })
      .catch(() => {
        if (!cancelled) setDecomp(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingDecomp(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeChar]);

  const studio = useHanziWriterStudio({
    character: activeChar,
    word: currentItem?.word,
    sourceVocabId: currentItem?.vocabId ?? null,
    user,
    onAttemptRecorded: ({ mastery, scoreResult }) => {
      refreshHistory();

      // Lưu tiến độ 3 bậc cô lập theo userId
      setTierMasteryMap((prevMap) => {
        const merged = mergeCharacterMastery(prevMap[activeChar], {
          character: activeChar,
          tier: scoreResult.tier,
          accuracyPct: scoreResult.accuracyPct,
          totalMistakes: scoreResult.totalMistakes,
          usedPeek: scoreResult.usedPeek,
        });
        const nextMap = { ...prevMap, [activeChar]: merged };
        writeUserTierMasteryMap(user, nextMap);
        return nextMap;
      });

      // Đánh dấu hoàn thành trong hàng đợi phiên
      setCompletedSessionIndices((prev) => {
        const next = new Set(prev);
        next.add(activeCursor);
        return next;
      });

      // Trụ cột 5: Tự động đẩy về Sổ lỗi sai thống nhất nếu >= 3 lỗi
      if (scoreResult.shouldRecordMistake) {
        recordMistakeEntry({
          user,
          question: {
            id: `writing_${activeChar}`,
            skill: 'writing',
            hanzi: activeChar,
            pinyin: currentItem?.pinyin || '',
            meaningVi: currentItem?.meaning || mastery.character,
            prompt: `Luyện viết chữ "${activeChar}"${
              currentItem?.pinyin ? ` (${currentItem.pinyin})` : ''
            }`,
            explanation: `Mắc ${scoreResult.totalMistakes} lỗi bút thuận (độ chính xác ${scoreResult.accuracyPct}%). ${getStrokeOrderRuleTip(
              decomp?.structure?.code
            )}`,
          },
          userAnswer: {
            mistakeCount: scoreResult.totalMistakes,
            accuracyPct: scoreResult.accuracyPct,
            mode: 'writing_studio',
          },
          examId: 'writing_studio',
          examSystem: 'hsk_2_0',
          level: 'HSK',
          mode: 'writing_studio',
        });
      }
    },
  });

  // Khi hoàn thành chữ: tự phát âm chuẩn & tùy chọn tự chuyển sang chữ tiếp theo sau 900ms
  useEffect(() => {
    if (!studio.isQuizComplete) return;
    studio.playAudio();

    if (!autoAdvance || progress.current >= progress.total) return;
    clearAutoAdvanceTimer();
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      queueRef.next();
      setQueueVersion((v) => v + 1);
      autoAdvanceTimerRef.current = null;
    }, 900);

    return () => {
      clearAutoAdvanceTimer();
    };
  }, [
    studio.isQuizComplete,
    studio.playAudio,
    autoAdvance,
    progress.current,
    progress.total,
    clearAutoAdvanceTimer,
    queueRef,
  ]);

  const lessonsInSelectedLevel = useMemo(
    () => lessonsCatalog.filter((l) => l.level === selectedHskLevel),
    [lessonsCatalog, selectedHskLevel]
  );

  const handleHskLevelChange = (lvl: number) => {
    setSelectedHskLevel(lvl);
    const first = lessonsCatalog.find((l) => l.level === lvl);
    setSelectedLessonId(first ? first.id : '');
  };

  const handleLoadInput = (e: React.FormEvent) => {
    e.preventDefault();
    const extracted = extractHanziQueue(queueInput, {
      maxChars: 30,
      preserveWordOrder,
    });
    loadNormalizedQueue(
      extracted,
      extracted.length > 0
        ? `Đã nạp ${extracted.length} chữ từ cụm nhập vào.`
        : 'Vui lòng nhập ít nhất 1 chữ Hán hợp lệ.'
    );
  };

  const handleLoadLessonQueue = () => {
    const lesson = lessonsCatalog.find((l) => l.id === selectedLessonId);
    if (!lesson) return;
    const extracted = extractHanziQueue(lesson.words, { maxChars: 30 });
    loadNormalizedQueue(
      extracted,
      extracted.length > 0
        ? `Đã nạp ${extracted.length} chữ từ bài "${lesson.title}".`
        : `Bài "${lesson.title}" chưa có danh sách chữ Hán để luyện.`
    );
  };

  const handleLoadSrsQueue = () => {
    const extracted = extractHanziQueue(srsWeakWords, { maxChars: 30 });
    loadNormalizedQueue(
      extracted,
      extracted.length > 0
        ? `Đã nạp ${extracted.length} chữ hay quên từ Sổ SRS để ôn viết.`
        : 'Bạn chưa có từ hay quên (lapses > 0) trong Sổ SRS. Hãy chọn Tự nhập hoặc Bài học HSK.'
    );
  };

  const handlePracticeChar = (char: string) => {
    setSourceTab('custom');
    setQueueInput(char);
    const extracted = extractHanziQueue(char, { maxChars: 30, preserveWordOrder: true });
    loadNormalizedQueue(extracted);
  };

  const blindMasteredCount = useMemo(
    () =>
      Object.values(tierMasteryMap).filter((item) => item?.tiersPassed?.tier3).length,
    [tierMasteryMap]
  );

  const hidePromptHanzi =
    studio.tier === 'tier3' && !studio.isQuizComplete && !studio.isPeeking;
  const strokeOrderTip = getStrokeOrderRuleTip(decomp?.structure?.code);
  const activeTierProgress = tierMasteryMap[activeChar];

  return (
    <section aria-label="Hanzi Writing Studio" className="space-y-6">
      {(returnToHash || deepLinkSource) && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-[#FFF9F2] dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F]">
          <div className="flex flex-wrap items-center gap-2">
            {returnToHash && (
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.location.hash = returnToHash;
                  }
                }}
                className="min-h-11 px-3.5 py-2 rounded-xl bg-white dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] hover:border-[#E85D3F] text-xs font-bold text-[#243447] dark:text-white inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <ArrowLeft size={14} className="text-[#E85D3F]" />
                <span>
                  {returnToHash.startsWith('#lesson')
                    ? 'Quay lại bài học'
                    : returnToHash.startsWith('#vocabulary')
                      ? 'Quay lại Kho từ vựng'
                      : 'Quay lại'}
                </span>
              </button>
            )}
            {deepLinkSource && (
              <span className="px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#E85D3F] dark:text-orange-300 text-xs font-bold">
                {deepLinkSource === 'lesson'
                  ? 'Đang luyện viết từ Bài học'
                  : deepLinkSource === 'srs'
                    ? 'Đang luyện viết từ Flashcard SRS'
                    : 'Đang luyện viết từ Kho từ vựng'}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Header & Trụ cột 3: Hàng đợi đa chữ từ 3 nguồn */}
      <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E85D3F]/10 text-[#E85D3F] text-[11px] font-bold uppercase tracking-wider">
              <PenTool size={12} />
              <span>Hanzi Writing Studio</span>
            </div>
            <h1 className="text-xl font-black text-[#243447] dark:text-white mt-1">
              Phòng Luyện Viết Chữ Hán &amp; Phân Tích Nét
            </h1>
            {(masteryList.length > 0 || Object.keys(tierMasteryMap).length > 0) && (
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300 mt-1">
                Đã rèn luyện: {Math.max(masteryList.length, Object.keys(tierMasteryMap).length)} chữ Hán trong hồ sơ tài khoản
                {blindMasteredCount > 0
                  ? ` (Thành thạo viết mù: ${blindMasteredCount} chữ)`
                  : ''}
              </p>
            )}
          </div>

          <label className="min-h-11 px-3 py-2 rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] text-xs font-bold text-[#243447] dark:text-white inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={autoAdvance}
              onChange={(e) => setAutoAdvance(e.target.checked)}
              className="accent-[#E85D3F]"
            />
            <span>Tự chuyển chữ (900ms)</span>
          </label>
        </div>

        {/* 3 tab nguồn hàng đợi */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSourceTab('custom')}
            className={`min-h-11 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 border ${
              sourceTab === 'custom'
                ? 'bg-[#E85D3F] text-white border-[#E85D3F]'
                : 'bg-[#FAF6F0] dark:bg-[#0F172A] text-[#243447] dark:text-white border-[#EFE4D6] dark:border-[#2B3A4F]'
            }`}
          >
            <PenTool size={14} />
            <span>Tự nhập / Từ ghép</span>
          </button>

          <button
            type="button"
            onClick={() => setSourceTab('lesson')}
            className={`min-h-11 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 border ${
              sourceTab === 'lesson'
                ? 'bg-[#E85D3F] text-white border-[#E85D3F]'
                : 'bg-[#FAF6F0] dark:bg-[#0F172A] text-[#243447] dark:text-white border-[#EFE4D6] dark:border-[#2B3A4F]'
            }`}
          >
            <BookOpen size={14} />
            <span>Theo Bài học HSK</span>
          </button>

          <button
            type="button"
            onClick={() => setSourceTab('srs')}
            className={`min-h-11 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 border ${
              sourceTab === 'srs'
                ? 'bg-[#E85D3F] text-white border-[#E85D3F]'
                : 'bg-[#FAF6F0] dark:bg-[#0F172A] text-[#243447] dark:text-white border-[#EFE4D6] dark:border-[#2B3A4F]'
            }`}
          >
            <Flame size={14} />
            <span>Từ hay quên (SRS)</span>
          </button>
        </div>

        {/* Nội dung từng nguồn hàng đợi */}
        {sourceTab === 'custom' && (
          <form onSubmit={handleLoadInput} className="space-y-2">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={queueInput}
                onChange={(e) => setQueueInput(e.target.value)}
                placeholder="Nhập chữ Hán, từ ghép (宾馆, 锻炼身体) hoặc dán cả câu..."
                className="flex-1 min-h-11 px-4 py-2 rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] text-base sm:text-sm font-medium text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
              />
              <button
                type="submit"
                className="min-h-11 px-4 py-2 rounded-xl bg-[#E85D3F] hover:bg-[#d44d30] text-white text-xs font-bold cursor-pointer inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <Send size={14} />
                <span>Nạp hàng đợi</span>
              </button>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#5B6B7F] dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={preserveWordOrder}
                onChange={(e) => setPreserveWordOrder(e.target.checked)}
                className="accent-[#E85D3F]"
              />
              <span>Giữ nguyên thứ tự từ ghép (ví dụ: 谢谢, 锻炼身体)</span>
            </label>
          </form>
        )}

        {sourceTab === 'lesson' && (
          <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
            <select
              aria-label="Chọn cấp độ HSK"
              value={selectedHskLevel}
              onChange={(e) => handleHskLevelChange(Number(e.target.value))}
              className="min-h-11 px-3 py-2 rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] text-base sm:text-xs font-bold text-[#243447] dark:text-white"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((lvl) => (
                <option key={lvl} value={lvl}>
                  HSK {lvl}
                </option>
              ))}
            </select>

            <select
              aria-label="Chọn bài học HSK"
              value={selectedLessonId}
              onChange={(e) => setSelectedLessonId(e.target.value)}
              disabled={isLoadingLessons || lessonsInSelectedLevel.length === 0}
              className="flex-1 min-h-11 px-3 py-2 rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] text-base sm:text-xs font-bold text-[#243447] dark:text-white"
            >
              {isLoadingLessons ? (
                <option value="">Đang tải danh sách bài học...</option>
              ) : lessonsInSelectedLevel.length === 0 ? (
                <option value="">Chưa có bài học ở cấp này</option>
              ) : (
                lessonsInSelectedLevel.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.id.toUpperCase()} — {l.title} ({l.words.length} từ)
                  </option>
                ))
              )}
            </select>

            <button
              type="button"
              onClick={handleLoadLessonQueue}
              disabled={!selectedLessonId || isLoadingLessons}
              className="min-h-11 px-4 py-2 rounded-xl bg-[#E85D3F] hover:bg-[#d44d30] disabled:opacity-40 text-white text-xs font-bold cursor-pointer shrink-0"
            >
              Nạp chữ bài học
            </button>
          </div>
        )}

        {sourceTab === 'srs' && (
          <div className="p-3 rounded-2xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-[#5B6B7F] dark:text-slate-300">
              {isLoadingSrs ? (
                <span>Đang đọc danh sách từ hay quên từ Sổ SRS...</span>
              ) : srsWeakWords.length > 0 ? (
                <span>
                  Tìm thấy <strong className="text-[#243447] dark:text-white">{srsWeakWords.length}</strong> từ cần ôn lại trong hồ sơ học tập.
                </span>
              ) : (
                <span>
                  Chưa ghi nhận từ hay quên (lapses &gt; 0) trong Sổ SRS. Bạn có thể chuyển sang{' '}
                  <button
                    type="button"
                    onClick={() => setSourceTab('custom')}
                    className="font-bold text-[#E85D3F] underline cursor-pointer"
                  >
                    Tự nhập
                  </button>{' '}
                  hoặc{' '}
                  <button
                    type="button"
                    onClick={() => setSourceTab('lesson')}
                    className="font-bold text-[#E85D3F] underline cursor-pointer"
                  >
                    Theo Bài học HSK
                  </button>
                  .
                </span>
              )}
            </div>
            {srsWeakWords.length > 0 && (
              <button
                type="button"
                onClick={handleLoadSrsQueue}
                className="min-h-11 px-4 py-2 rounded-xl bg-[#E85D3F] hover:bg-[#d44d30] text-white text-xs font-bold cursor-pointer shrink-0"
              >
                Nạp từ hay quên
              </button>
            )}
          </div>
        )}

        {queueNotice && (
          <div className="text-xs font-semibold text-[#5B6B7F] dark:text-slate-300">
            {queueNotice}
          </div>
        )}

        {/* Thanh hàng đợi chip ngang (cuộn ngang an toàn trên 320px) */}
        {queueItems.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {queueItems.map((item, idx) => {
                const isActive = idx === activeCursor;
                const isDoneInSession = completedSessionIndices.has(idx);
                const chipHidden =
                  studio.tier === 'tier3' && !isDoneInSession && !studio.isPeeking;
                return (
                  <button
                    key={`${item.character}-${idx}`}
                    type="button"
                    onClick={() => {
                      clearAutoAdvanceTimer();
                      queueRef.jumpTo(idx);
                      setQueueVersion((v) => v + 1);
                    }}
                    className={`min-h-11 min-w-11 px-2.5 rounded-xl text-base font-extrabold cursor-pointer transition-all shrink-0 inline-flex items-center justify-center gap-1 ${
                      isActive
                        ? 'bg-[#E85D3F] text-white shadow-sm'
                        : isDoneInSession
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40'
                          : 'bg-[#FAF6F0] dark:bg-[#0F172A] text-[#243447] dark:text-white border border-[#EFE4D6] dark:border-[#2B3A4F]'
                    }`}
                  >
                    <span>{chipHidden ? '●' : item.character}</span>
                    {isDoneInSession && <Check size={12} />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-[#748092] shrink-0">
              <span>
                {progress.current}/{progress.total} ({progress.percent}%)
              </span>
              <button
                type="button"
                onClick={() => {
                  clearAutoAdvanceTimer();
                  queueRef.prev();
                  setQueueVersion((v) => v + 1);
                }}
                disabled={progress.current <= 1}
                aria-label="Chữ trước"
                className="min-h-11 min-w-11 p-2 rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] disabled:opacity-40 cursor-pointer inline-flex items-center justify-center"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAutoAdvanceTimer();
                  queueRef.next();
                  setQueueVersion((v) => v + 1);
                }}
                disabled={progress.current >= progress.total}
                aria-label="Chữ tiếp theo"
                className="min-h-11 min-w-11 p-2 rounded-xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] disabled:opacity-40 cursor-pointer inline-flex items-center justify-center"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Split: Canvas Stage + Chiết tự IDS (Trái) & Thống kê + Lịch sử (Phải) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          <HanziCanvasStage
            character={activeChar}
            word={currentItem?.word}
            pinyin={currentItem?.pinyin}
            meaning={currentItem?.meaning}
            containerRef={studio.containerRef}
            stageWrapperRef={studio.stageWrapperRef}
            measuredSize={studio.measuredSize}
            tier={studio.tier}
            onTierChange={studio.setTier}
            showRadicalColor={studio.showRadicalColor}
            onToggleRadicalColor={() => studio.setShowRadicalColor((v) => !v)}
            gridType={studio.gridType}
            onGridTypeChange={studio.setGridType}
            leniency={studio.leniency}
            onLeniencyChange={studio.setLeniency}
            strokeAnimationSpeed={studio.strokeAnimationSpeed}
            onSpeedChange={studio.setStrokeAnimationSpeed}
            mistakeCount={studio.mistakeCount}
            completedStrokes={studio.completedStrokes}
            totalStrokes={studio.strokeData?.strokes.length ?? 0}
            stepStrokeIndex={studio.stepStrokeIndex}
            lastAccuracy={studio.lastAccuracy}
            lastScoreResult={studio.lastScoreResult}
            isQuizComplete={studio.isQuizComplete}
            usedPeek={studio.usedPeek}
            isPeeking={studio.isPeeking}
            onAnimate={studio.animateCharacter}
            onAnimateStroke={studio.animateSingleStroke}
            onRestart={studio.startQuiz}
            onHint={studio.hintCurrentStroke}
            onPeek2s={studio.triggerPeek2s}
            onPlayAudio={studio.playAudio}
          />

          {/* Trụ cột 2: Thẻ Chiết tự IDS 3.000 chữ + Mẹo bút thuận 1 dòng */}
          <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#243447] dark:text-white">
                <Compass size={15} className="text-[#E85D3F]" />
                <span>Chiết tự Bộ thủ &amp; Quy tắc bút thuận (IDS 3.000)</span>
              </div>
              {activeTierProgress && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                  {activeTierProgress.masteryStatusLabel} · Tốt nhất {activeTierProgress.bestAccuracy}%
                </span>
              )}
            </div>

            {isLoadingDecomp ? (
              <div className="text-xs text-[#748092]">Đang tải dữ liệu chiết tự...</div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="p-2.5 rounded-2xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F]">
                    <div className="text-[11px] text-[#748092] font-bold">Bộ thủ chính</div>
                    <div className="font-extrabold text-[#243447] dark:text-white mt-0.5">
                      {hidePromptHanzi
                        ? decomp?.radicalMeaning || 'Đang ẩn chữ'
                        : `${decomp?.radical || activeChar}${
                            decomp?.radicalMeaning ? ` (${decomp.radicalMeaning})` : ''
                          }`}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F]">
                    <div className="text-[11px] text-[#748092] font-bold">Âm Hán – Việt</div>
                    <div className="font-extrabold text-[#E85D3F] mt-0.5">
                      {decomp?.hanviet || 'Chưa phân loại'}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F]">
                    <div className="text-[11px] text-[#748092] font-bold">Cấu tạo chữ</div>
                    <div className="font-extrabold text-[#243447] dark:text-white mt-0.5">
                      {decomp?.etymologyType || decomp?.structure?.name || 'Độc thể'}
                    </div>
                  </div>
                </div>

                {!hidePromptHanzi &&
                  Array.isArray(decomp?.components) &&
                  decomp.components.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-bold text-[#748092]">Thành phần:</span>
                      {decomp.components.map((comp, cIdx) => {
                        const labelChar = comp.char || comp.part || '';
                        const roleText = comp.role ? ` · ${comp.role}` : '';
                        const meanText = comp.meaning ? ` (${comp.meaning})` : '';
                        return (
                          <span
                            key={`${labelChar}-${cIdx}`}
                            className="px-2 py-0.5 rounded-lg bg-[#FAF6F0] dark:bg-[#0F172A] border border-[#EFE4D6] dark:border-[#2B3A4F] text-[#243447] dark:text-white font-semibold"
                          >
                            {labelChar}
                            {roleText}
                            {meanText}
                          </span>
                        );
                      })}
                    </div>
                  )}

                <p className="text-xs font-bold text-[#243447] dark:text-slate-200 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40">
                  {strokeOrderTip}
                </p>
              </div>
            )}
          </div>

          <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-xs">
            <StrokeBreakdownStrip
              character={activeChar}
              strokeData={studio.strokeData}
              completedStrokes={studio.completedStrokes}
              mistakenStrokeIndices={studio.mistakenStrokeIndices}
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <WritingHistoryAnalytics
            logs={logs}
            masteryList={masteryList}
            mostMistakenCharacters={mostMistaken}
            onPracticeCharacter={handlePracticeChar}
          />
        </div>
      </div>
    </section>
  );
}
