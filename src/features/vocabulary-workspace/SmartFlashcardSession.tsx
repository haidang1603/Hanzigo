import React, { useCallback, useEffect, useState } from 'react';
import { Volume2, RotateCw, ArrowLeft, CheckCircle2, Sparkles, PenTool } from 'lucide-react';
import {
  buildWritingPracticeHash,
  extractHanziQueue,
} from '../../utils/hanziWritingEngine.ts';
import {
  scheduleNextReview,
  saveVocabItemReview,
  updatePersonalMnemonic,
  markVocabItemAsMastered,
  type MultiModalReviewCard,
  type ReviewRating,
  type UserVocabItem,
} from '../../services/vocabWorkspaceService.ts';
import { speakChinese } from '../../utils/audio.js';
import { prefetchTtsItems } from '../../services/ttsAudioService.js';

interface SmartFlashcardSessionProps {
  cards: MultiModalReviewCard[];
  user?: { id?: string | null } | null;
  onItemUpdated: (updated: UserVocabItem) => void;
  onExit: () => void;
}

const RATING_BUTTONS: Array<{
  rating: ReviewRating;
  keyHint: string;
  label: string;
  sub: string;
  cls: string;
}> = [
  {
    rating: 1,
    keyHint: '1',
    label: 'Quên',
    sub: 'Again',
    cls: 'bg-rose-50 border-rose-300 text-rose-800 hover:bg-rose-100',
  },
  {
    rating: 2,
    keyHint: '2',
    label: 'Khó',
    sub: 'Hard',
    cls: 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100',
  },
  {
    rating: 3,
    keyHint: '3',
    label: 'Tốt',
    sub: 'Good',
    cls: 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100',
  },
  {
    rating: 4,
    keyHint: '4',
    label: 'Rất dễ',
    sub: 'Easy',
    cls: 'bg-sky-50 border-sky-300 text-sky-800 hover:bg-sky-100',
  },
];

export const SmartFlashcardSession: React.FC<SmartFlashcardSessionProps> = ({
  cards,
  user,
  onItemUpdated,
  onExit,
}) => {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [selectedAudioChoice, setSelectedAudioChoice] = useState<string | null>(null);
  const [clozeInput, setClozeInput] = useState('');
  const [mnemonicDraft, setMnemonicDraft] = useState(cards[0]?.item.personal_mnemonic || '');
  const [savingMnemonic, setSavingMnemonic] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  const currentCard = cards[index];
  const isFinished = index >= cards.length;

  // Non-blocking background prefetch for current + next 2 flashcards
  useEffect(() => {
    if (!Array.isArray(cards) || cards.length === 0 || index >= cards.length) return;
    const upcoming = [cards[index], cards[index + 1], cards[index + 2]]
      .map((card) => card?.item?.simplified)
      .filter((t): t is string => Boolean(t && t.trim()));
    if (upcoming.length > 0) {
      void prefetchTtsItems(upcoming, { concurrency: 2, rate: 0.85 });
    }
  }, [index, cards]);

  const advanceCard = useCallback(
    (nextIdx: number) => {
      setIndex(nextIdx);
      setFlipped(false);
      setSelectedAudioChoice(null);
      setClozeInput('');
      setMnemonicDraft(cards[nextIdx]?.item.personal_mnemonic || '');
    },
    [cards]
  );

  const handleRate = useCallback(
    async (rating: ReviewRating) => {
      if (!currentCard) return;
      const updated = scheduleNextReview(currentCard.item, rating);
      await saveVocabItemReview(updated, rating, user);
      onItemUpdated(updated);
      setCompletedCount((c) => c + 1);
      advanceCard(index + 1);
    },
    [currentCard, user, onItemUpdated, advanceCard, index]
  );

  const handleMarkMasteredDirect = async () => {
    if (!currentCard) return;
    const updatedList = await markVocabItemAsMastered(currentCard.item.id, user);
    const updated = updatedList.find((it) => it.id === currentCard.item.id) || {
      ...currentCard.item,
      interval_days: 30,
      meaning_mastery: 100,
    };
    onItemUpdated(updated);
    setCompletedCount((c) => c + 1);
    advanceCard(index + 1);
  };

  // Keyboard shortcuts: Space (Flip), 1-4 (Rate), R (Speak)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (isFinished || !currentCard) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        speakChinese(currentCard.item.simplified, 0.85);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        void handleRate(Number(e.key) as ReviewRating);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFinished, currentCard, flipped, handleRate]);

  const handleSaveMnemonic = async () => {
    if (!currentCard) return;
    setSavingMnemonic(true);
    try {
      await updatePersonalMnemonic(currentCard.item.id, mnemonicDraft, user);
      onItemUpdated({ ...currentCard.item, personal_mnemonic: mnemonicDraft });
    } finally {
      setSavingMnemonic(false);
    }
  };

  if (isFinished) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center space-y-4 shadow-sm">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">Hoàn thành phiên ôn tập!</h2>
        <p className="text-sm text-slate-600">
          Bạn đã ôn tập {completedCount} từ vựng và cập nhật lịch trình SRS đa chiều.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Quay lại Workspace
        </button>
      </div>
    );
  }

  const { item, mode, audioOptions, clozePrompt } = currentCard;
  const primaryContext = item.source_context?.[0];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại kho từ vựng
        </button>
        <span className="text-xs font-semibold text-slate-500">
          Thẻ {index + 1} / {cards.length} ·{' '}
          {mode === 'flashcard'
            ? 'Thẻ 3D'
            : mode === 'audio_choice'
              ? 'Nghe chọn từ'
              : 'Điền ngữ cảnh'}
        </span>
      </div>

      {/* Flip Card (normal document flow prevents back-face clipping on desktop & mobile) */}
      <div>
        {!flipped ? (
          /* Front Face */
          <div className="min-h-80 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700">
                HSK {item.hsk_level}
              </span>
              <button
                type="button"
                onClick={() => speakChinese(item.simplified, 0.85)}
                className="min-h-11 inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-emerald-600" />
                Nghe (R)
              </button>
            </div>

            <div className="text-center space-y-4 my-auto py-4">
              {mode === 'flashcard' && (
                <>
                  <div className="text-5xl font-bold text-slate-900 dark:text-white">{item.simplified}</div>
                  <p className="text-xs text-slate-400">Nhấn Space hoặc nút bên dưới để lật thẻ</p>
                </>
              )}

              {mode === 'audio_choice' && (
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Nghe phát âm và chọn chữ Hán đúng:
                  </p>
                  <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
                    {(audioOptions || []).map((opt) => {
                      const picked = selectedAudioChoice === opt.simplified;
                      const isCorrect = opt.simplified === item.simplified;
                      let cls = 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-emerald-300';
                      if (selectedAudioChoice) {
                        if (isCorrect) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                        else if (picked) cls = 'bg-rose-50 border-rose-300 text-rose-800';
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSelectedAudioChoice(opt.simplified);
                            setFlipped(true);
                          }}
                          className={`min-h-11 rounded-xl border p-3 text-lg font-bold transition cursor-pointer ${cls}`}
                        >
                          {opt.simplified}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {mode === 'context_cloze' && (
                <div className="space-y-3 max-w-lg mx-auto">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    Điền từ vào câu ngữ cảnh bạn đã lưu
                  </p>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">{clozePrompt}</p>
                  {primaryContext?.sentence_vi && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">{primaryContext.sentence_vi}</p>
                  )}
                  <input
                    type="text"
                    value={clozeInput}
                    onChange={(e) => setClozeInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (
                        e.key === 'Enter' &&
                        !e.nativeEvent?.isComposing &&
                        !(e as unknown as { isComposing?: boolean }).isComposing
                      ) {
                        setFlipped(true);
                      }
                    }}
                    placeholder="Gõ từ còn thiếu rồi nhấn Enter..."
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-center"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="min-h-11 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                Lật thẻ xem đáp án (Space)
              </button>
            </div>
          </div>
        ) : (
          /* Back Face */
          <div className="min-h-80 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-800 p-6 shadow-sm flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">{item.simplified}</span>
                  <span className="text-sm font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg">
                    {item.pinyin}
                  </span>
                  {item.han_viet && (
                    <span className="text-xs font-semibold text-slate-500 uppercase">
                      {item.han_viet}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setFlipped(false)}
                  className="min-h-11 px-3 text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 cursor-pointer"
                >
                  Lật lại
                </button>
              </div>

              <p className="text-base font-semibold text-slate-800 dark:text-slate-100">{item.meaning_vi}</p>

              {primaryContext && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 space-y-1">
                  <div className="text-[11px] font-bold uppercase text-slate-400">
                    Ngữ cảnh gốc ({primaryContext.source_type})
                  </div>
                  <div className="text-sm font-medium text-slate-900 dark:text-white">
                    {primaryContext.sentence_zh}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">{primaryContext.sentence_pinyin}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{primaryContext.sentence_vi}</div>
                </div>
              )}

              {/* Editable Personal Mnemonic */}
              <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 p-2.5 space-y-1.5">
                <div className="text-[11px] font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Ghi chú / Mẹo nhớ cá nhân
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={mnemonicDraft}
                    onChange={(e) => setMnemonicDraft(e.target.value)}
                    placeholder="Thêm mẹo nhớ riêng cho từ này..."
                    className="flex-1 rounded-lg border border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    disabled={savingMnemonic}
                    onClick={handleSaveMnemonic}
                    className="min-h-11 rounded-lg bg-amber-600 text-white px-3 py-1 text-xs font-semibold cursor-pointer"
                  >
                    {savingMnemonic ? '...' : 'Lưu'}
                  </button>
                </div>
              </div>
            </div>

            {/* Rating Buttons */}
            <div className="space-y-2 pt-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {RATING_BUTTONS.map((btn) => (
                  <button
                    key={btn.rating}
                    type="button"
                    onClick={() => handleRate(btn.rating)}
                    className={`min-h-11 rounded-xl border py-2 px-2 text-center transition cursor-pointer ${btn.cls}`}
                  >
                    <div className="text-xs font-bold">
                      [{btn.keyHint}] {btn.label}
                    </div>
                    <div className="text-[10px] opacity-80">{btn.sub}</div>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                {extractHanziQueue(item.simplified || '', 1).length > 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (typeof window !== 'undefined') {
                        window.location.hash = buildWritingPracticeHash({
                          chars: item.simplified,
                          source: 'srs',
                          returnTo: '#vocabulary',
                        });
                      }
                    }}
                    aria-label={`Tập viết từ ${item.simplified}`}
                    className="min-h-11 inline-flex items-center gap-1.5 rounded-xl border border-[#F1E5D8] bg-[#FFF9F2] hover:border-[#E85D3F] px-3 py-1.5 text-xs font-bold text-[#E85D3F] transition cursor-pointer"
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Tập viết</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleMarkMasteredDirect}
                  className="min-h-11 inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Đã thuộc từ này (Không hiện lại nữa)
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

