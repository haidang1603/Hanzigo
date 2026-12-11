import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Mic,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import {
  countCjkCharacters,
  evaluateSentenceReorder,
  evaluateWritingDrillLocal,
  loadSkillDrillForLesson,
  requestAcademicSpeakingEvaluation,
  requestWritingCoachFeedback,
} from '../../data/curriculum/lessonSkillDrillsPack.js';
import { speakChinese } from '../../utils/audio';

const LazyHsk6Simulator = React.lazy(() =>
  import('../../features/hsk-exam/renderers/hsk6/Hsk6TwoPhaseSummarySimulator.tsx').then(
    (mod) => ({ default: mod.Hsk6TwoPhaseSummarySimulator || mod.default })
  )
);

async function readSupabaseAccessToken() {
  try {
    if (!supabase?.auth?.getSession) return '';
    const { data } = await supabase.auth.getSession();
    return data?.session?.access_token || '';
  } catch {
    return '';
  }
}

export default function LessonSkillDrillPanel({
  lessonMeta,
  userId = null,
  isCompleted = false,
  onComplete,
}) {
  const [drill, setDrill] = useState(null);
  const [loading, setLoading] = useState(true);

  // HSK 3 Reorder states (map item.id -> { selectedIdx: number[], checked: boolean, isCorrect: boolean })
  const [reorderState, setReorderState] = useState({});

  // HSK 4, 5, 6 Writing / Summary states
  const [draftText, setDraftText] = useState('');
  const [showSample, setShowSample] = useState(false);
  const [writingResult, setWritingResult] = useState(null);
  const [isAiGrading, setIsAiGrading] = useState(false);

  // HSK 6 Faulty sentence + 2-phase summary states
  const [selectedFaultyOpt, setSelectedFaultyOpt] = useState(null);
  const [summaryPhase, setSummaryPhase] = useState('reading');
  const [summarySecondsLeft, setSummarySecondsLeft] = useState(120);
  const [peekSourceInWrite, setPeekSourceInWrite] = useState(false);
  const [showFullSimulator, setShowFullSimulator] = useState(false);

  // HSK 7-9 Academic Speaking states
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [speakingSecondsLeft, setSpeakingSecondsLeft] = useState(120);
  const [speakingResult, setSpeakingResult] = useState(null);
  const [isEvaluatingSpeech, setIsEvaluatingSpeech] = useState(false);
  const speechRecRef = useRef(null);
  const speechStartRef = useRef(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setReorderState({});
    setDraftText('');
    setShowSample(false);
    setWritingResult(null);
    setSelectedFaultyOpt(null);
    setSummaryPhase('reading');
    setSummarySecondsLeft(120);
    setPeekSourceInWrite(false);
    setShowFullSimulator(false);
    setSpokenTranscript('');
    setIsRecording(false);
    setSpeakingSecondsLeft(120);
    setSpeakingResult(null);

    loadSkillDrillForLesson(lessonMeta)
      .then((loaded) => {
        if (!active) return;
        setDrill(loaded);
        if (loaded?.type === 'faulty_sentence_and_summary') {
          setSummarySecondsLeft(loaded.summaryDrill?.readTimeSec || 120);
        } else if (loaded?.type === 'academic_speaking') {
          setSpeakingSecondsLeft(loaded.speakTimeSec || 120);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      try {
        speechRecRef.current?.stop?.();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, [lessonMeta]);

  // Countdown for HSK 6 Reading phase
  useEffect(() => {
    if (drill?.type !== 'faulty_sentence_and_summary' || summaryPhase !== 'reading') return undefined;
    if (summarySecondsLeft <= 0) {
      setSummaryPhase('writing');
      return undefined;
    }
    const timer = setTimeout(() => setSummarySecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearTimeout(timer);
  }, [drill?.type, summaryPhase, summarySecondsLeft]);

  // Countdown for HSK 7-9 Recording
  useEffect(() => {
    if (!isRecording) return undefined;
    if (speakingSecondsLeft <= 0) {
      setIsRecording(false);
      try {
        speechRecRef.current?.stop?.();
      } catch {
        // Ignore
      }
      return undefined;
    }
    const timer = setTimeout(() => setSpeakingSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearTimeout(timer);
  }, [isRecording, speakingSecondsLeft]);

  const markDrillComplete = () => {
    if (drill?.lessonKey && typeof onComplete === 'function') {
      onComplete(drill.lessonKey);
    }
  };

  if (loading) {
    return (
      <div className="p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] text-sm font-medium text-[#748092] dark:text-slate-300">
        Đang tải bài tập kỹ năng chuẩn CTI...
      </div>
    );
  }

  if (!drill) {
    return (
      <div className="p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] text-sm text-[#748092] dark:text-slate-300">
        Bài học HSK 1–2 ưu tiên nền tảng Pinyin, từ vựng và luyện viết nét ở các tab bên cạnh.
      </div>
    );
  }

  const cjkDraftCount = countCjkCharacters(draftText);

  // =========================================================================
  // 1. HSK 3: 连词成句 (Sentence Reorder)
  // =========================================================================
  if (drill.type === 'sentence_reorder') {
    const items = drill.items || [];
    const allSolved = items.length > 0 && items.every((it) => reorderState[it.id]?.isCorrect);

    const handleTapSegment = (item, segIdx) => {
      setReorderState((prev) => {
        const cur = prev[item.id] || { selectedIdx: [], checked: false, isCorrect: false };
        if (cur.selectedIdx.includes(segIdx)) return prev;
        return {
          ...prev,
          [item.id]: { selectedIdx: [...cur.selectedIdx, segIdx], checked: false, isCorrect: false },
        };
      });
    };

    const handleRemoveSelected = (item, pos) => {
      setReorderState((prev) => {
        const cur = prev[item.id] || { selectedIdx: [], checked: false, isCorrect: false };
        const nextIdx = cur.selectedIdx.filter((_, i) => i !== pos);
        return {
          ...prev,
          [item.id]: { selectedIdx: nextIdx, checked: false, isCorrect: false },
        };
      });
    };

    const handleResetItem = (item) => {
      setReorderState((prev) => ({
        ...prev,
        [item.id]: { selectedIdx: [], checked: false, isCorrect: false },
      }));
    };

    const handleCheckItem = (item) => {
      const cur = reorderState[item.id] || { selectedIdx: [] };
      const chosenSegments = cur.selectedIdx.map((idx) => item.segments[idx]);
      const check = evaluateSentenceReorder(chosenSegments, item.answer);
      const nextState = {
        ...reorderState,
        [item.id]: { selectedIdx: cur.selectedIdx, checked: true, isCorrect: check.isCorrect },
      };
      setReorderState(nextState);
      if (items.every((it) => nextState[it.id]?.isCorrect)) {
        markDrillComplete();
      }
    };

    return (
      <div className="space-y-5">
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-black text-[#243447] dark:text-white">
              {drill.titleVi}
            </h2>
            {(isCompleted || allSolved) && (
              <span className="px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Đã hoàn thành kỹ năng
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#5B6B7F] dark:text-slate-300">
            Chạm từng mảnh từ bên dưới để ghép thành câu hoàn chỉnh đúng trật tự ngữ pháp (chạm lại thẻ đã chọn để rút ra).
          </p>
        </div>

        {items.map((item, idx) => {
          const cur = reorderState[item.id] || { selectedIdx: [], checked: false, isCorrect: false };
          return (
            <div
              key={item.id}
              className="p-5 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-bold">
                  Câu {idx + 1} / {items.length}
                </span>
                <span className="text-xs text-[#748092] dark:text-slate-400 break-words">
                  Gợi ý nghĩa: {item.meaningVi}
                </span>
              </div>

              {/* Khung câu đang xếp */}
              <div className="min-h-11 p-3.5 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] flex flex-wrap gap-2 items-center">
                {cur.selectedIdx.length === 0 ? (
                  <span className="text-xs text-[#748092] dark:text-slate-400">
                    Chạm các từ gợi ý phía dưới để lắp ghép câu...
                  </span>
                ) : (
                  cur.selectedIdx.map((segIdx, pos) => (
                    <button
                      key={`${item.id}-sel-${segIdx}`}
                      type="button"
                      onClick={() => handleRemoveSelected(item, pos)}
                      className="min-h-11 px-3 py-2 rounded-xl bg-[#E85D3F] text-white text-sm font-bold cursor-pointer transition hover:opacity-90 font-['Noto_Serif_SC']"
                    >
                      {item.segments[segIdx]}
                    </button>
                  ))
                )}
              </div>

              {/* Kho từ chọn */}
              <div className="flex flex-wrap gap-2">
                {item.segments.map((seg, sIdx) => {
                  const used = cur.selectedIdx.includes(sIdx);
                  return (
                    <button
                      key={`${item.id}-opt-${sIdx}`}
                      type="button"
                      disabled={used}
                      onClick={() => handleTapSegment(item, sIdx)}
                      className={`min-h-11 px-3.5 py-2 rounded-xl text-sm font-bold border transition cursor-pointer font-['Noto_Serif_SC'] ${
                        used
                          ? 'opacity-40 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-[#748092]'
                          : 'bg-white dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-white hover:border-[#E85D3F]'
                      }`}
                    >
                      {seg}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleCheckItem(item)}
                  disabled={cur.selectedIdx.length !== item.segments.length}
                  className="min-h-11 px-4 py-2 rounded-xl bg-[#E85D3F] text-white text-xs font-bold cursor-pointer disabled:opacity-40 transition hover:opacity-95"
                >
                  Kiểm tra
                </button>
                <button
                  type="button"
                  onClick={() => handleResetItem(item)}
                  className="min-h-11 px-4 py-2 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-[#5B6B7F] dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer hover:border-[#E85D3F]/50"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Xếp lại
                </button>
              </div>

              {cur.checked && (
                <div
                  className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-1.5 break-words ${
                    cur.isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  <div className="font-black">
                    {cur.isCorrect ? 'Chính xác!' : 'Chưa khớp trật tự chuẩn — xem lại ngữ pháp bên dưới:'}
                  </div>
                  <div className="font-bold font-['Noto_Serif_SC'] text-base text-[#243447] dark:text-white">
                    {item.answer}
                  </div>
                  <div>{item.pinyin}</div>
                  <div>{item.grammarHint}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  // =========================================================================
  // 2. HSK 4 (看图写话) & HSK 5 (80字短文)
  // =========================================================================
  if (drill.type === 'picture_sentence' || drill.type === 'short_essay_80') {
    const isHsk4 = drill.type === 'picture_sentence';
    const keywordsList = isHsk4
      ? [drill.requiredKeyword].filter(Boolean)
      : drill.keywords || [];
    const minChars = isHsk4 ? drill.minChars || 8 : 50;
    const targetChars = isHsk4 ? drill.minChars || 12 : drill.targetChars || 80;

    const handleLocalCheck = () => {
      const localEval = evaluateWritingDrillLocal({
        text: draftText,
        keywords: keywordsList,
        minChars,
        targetChars,
      });
      setWritingResult({
        mode: 'local',
        feedbackText: localEval.feedbackVi,
        localEvaluation: localEval,
      });
      if (localEval.passed) {
        markDrillComplete();
      }
    };

    const handleAiCoachCheck = async () => {
      if (!draftText.trim()) {
        handleLocalCheck();
        return;
      }
      setIsAiGrading(true);
      try {
        const token = await readSupabaseAccessToken();
        const res = await requestWritingCoachFeedback({
          text: draftText,
          promptVi: isHsk4 ? drill.hintVi : drill.promptVi,
          keywords: keywordsList,
          hskLevel: isHsk4 ? 'HSK 4' : 'HSK 5',
          minChars,
          targetChars,
          accessToken: token,
        });
        setWritingResult(res);
        if (res.localEvaluation?.meetsMinLength) {
          markDrillComplete();
        }
      } finally {
        setIsAiGrading(false);
      }
    };

    return (
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-black text-[#243447] dark:text-white">
            {drill.titleVi}
          </h2>
          {isCompleted && (
            <span className="px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Đã hoàn thành
            </span>
          )}
        </div>

        {isHsk4 && drill.imageUrl && (
          <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-3">
            <img
              src={drill.imageUrl}
              alt={drill.imageAlt}
              loading="lazy"
              className="w-full max-w-sm h-48 object-cover rounded-xl mx-auto bg-white"
            />
            <p className="text-xs sm:text-sm font-medium text-[#5B6B7F] dark:text-slate-300 break-words">
              {drill.hintVi}
            </p>
          </div>
        )}

        {!isHsk4 && (
          <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-3">
            <p className="text-sm font-bold text-[#243447] dark:text-white break-words">
              {drill.promptVi}
            </p>
            <ul className="space-y-1 text-xs text-[#5B6B7F] dark:text-slate-300">
              {(drill.outlinePoints || []).map((pt) => (
                <li key={pt}>• {pt}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Từ khóa highlight theo thời gian thực */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="text-[#5B6B7F] dark:text-slate-300">
              {isHsk4 ? 'Từ khóa bắt buộc:' : '5 từ khóa mục tiêu:'}
            </span>
            <span className="text-[#E85D3F]">
              Số chữ Hán CJK: {cjkDraftCount} / {targetChars} chữ
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {keywordsList.map((kw) => {
              const matched = draftText.includes(kw);
              return (
                <span
                  key={kw}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-bold font-['Noto_Serif_SC'] transition ${
                    matched
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                      : 'bg-[#FFF9F2] dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-slate-200'
                  }`}
                >
                  {matched ? '✓ ' : ''}{kw}
                </span>
              );
            })}
          </div>
        </div>

        <textarea
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
          rows={isHsk4 ? 3 : 5}
          placeholder={
            isHsk4
              ? `Nhập câu tiếng Trung tối thiểu ${minChars} chữ Hán có từ “${drill.requiredKeyword}”...`
              : `Viết đoạn văn khoảng ${targetChars} chữ Hán, lồng ghép đủ 5 từ khóa trên...`
          }
          className="w-full p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-sm text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
        />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleLocalCheck}
            className="min-h-11 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer hover:opacity-95 transition"
          >
            Kiểm tra dàn ý & từ khóa
          </button>
          <button
            type="button"
            onClick={handleAiCoachCheck}
            disabled={isAiGrading}
            className="min-h-11 px-4 py-2 rounded-xl bg-[#E85D3F] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50 hover:opacity-95 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isAiGrading ? 'Đang gửi Lão Sư AI...' : 'Nhờ Lão Sư AI chấm chi tiết'}
          </button>
          <button
            type="button"
            onClick={() => setShowSample((s) => !s)}
            className="min-h-11 px-4 py-2 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#5B6B7F] dark:text-slate-300 flex items-center gap-1.5 cursor-pointer"
          >
            {showSample ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showSample ? 'Ẩn bài mẫu' : 'Xem bài mẫu'}
          </button>
        </div>

        {writingResult && (
          <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-1.5 text-xs sm:text-sm break-words">
            <div className="font-bold text-[#243447] dark:text-white">
              {writingResult.mode === 'ai_coach' ? 'Nhận xét của Lão Sư AI:' : 'Kết quả chấm nhanh:'}
            </div>
            <p className="text-[#5B6B7F] dark:text-slate-300 whitespace-pre-line">
              {writingResult.feedbackText}
            </p>
          </div>
        )}

        {showSample && (
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-1.5 text-xs sm:text-sm break-words">
            <div className="font-bold text-amber-700 dark:text-amber-300">Bài viết mẫu tham khảo:</div>
            <p className="font-bold text-[#243447] dark:text-white font-['Noto_Serif_SC'] text-base">
              {isHsk4 ? drill.sampleSentence : drill.modelAnswerHanzi}
            </p>
            {isHsk4 && <p className="text-[#E85D3F]">{drill.samplePinyin}</p>}
            <p className="text-[#5B6B7F] dark:text-slate-300">
              {isHsk4 ? drill.sampleVi : drill.modelAnswerVi}
            </p>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 3. HSK 6: 病句 + 2-Phase 缩写
  // =========================================================================
  if (drill.type === 'faulty_sentence_and_summary') {
    const faulty = drill.faultySentence;
    const sum = drill.summaryDrill;
    const isFaultySolved = selectedFaultyOpt === faulty.correctIndex;

    const handleCheckSummary = () => {
      const evalRes = evaluateWritingDrillLocal({
        text: draftText,
        keywords: [],
        minChars: 60,
        targetChars: sum.targetMaxChars || 150,
      });
      setWritingResult({ mode: 'local', feedbackText: evalRes.feedbackVi, localEvaluation: evalRes });
      if (isFaultySolved && evalRes.meetsMinLength) {
        markDrillComplete();
      }
    };

    const handleAiSummaryCheck = async () => {
      if (!draftText.trim()) {
        handleCheckSummary();
        return;
      }
      setIsAiGrading(true);
      try {
        const token = await readSupabaseAccessToken();
        const res = await requestWritingCoachFeedback({
          text: draftText,
          promptVi: `Tóm tắt 缩写 bài "${sum.titleVi}" (${sum.targetMinChars}-${sum.targetMaxChars} chữ Hán)`,
          keywords: [],
          hskLevel: 'HSK 6',
          minChars: 60,
          targetChars: sum.targetMaxChars || 150,
          accessToken: token,
        });
        setWritingResult(res);
        if (isFaultySolved && res.localEvaluation?.meetsMinLength) {
          markDrillComplete();
        }
      } finally {
        setIsAiGrading(false);
      }
    };

    return (
      <div className="space-y-5">
        {/* Phần A: Chẩn đoán câu bệnh (病句) */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-black text-[#243447] dark:text-white">
              Phần A — Chẩn đoán câu sai ngữ pháp (病句)
            </h2>
            {isCompleted && (
              <span className="px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                Đã hoàn thành
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#5B6B7F] dark:text-slate-300">{faulty.promptVi}</p>
          <div className="space-y-2">
            {faulty.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              const isSelected = selectedFaultyOpt === idx;
              const isAnswer = idx === faulty.correctIndex;
              let btnTone =
                'bg-[#FFF9F2] dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-slate-200';
              if (selectedFaultyOpt !== null) {
                if (isAnswer) {
                  btnTone =
                    'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300';
                } else if (isSelected) {
                  btnTone =
                    'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300';
                }
              }
              return (
                <button
                  key={`${faulty.id}-${letter}`}
                  type="button"
                  onClick={() => setSelectedFaultyOpt(idx)}
                  className={`w-full min-h-11 p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-medium flex items-start gap-2.5 cursor-pointer transition break-words ${btnTone}`}
                >
                  <span className="font-black shrink-0">{letter}.</span>
                  <span className="font-['Noto_Serif_SC']">{opt}</span>
                </button>
              );
            })}
          </div>
          {selectedFaultyOpt !== null && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs sm:text-sm space-y-1 break-words">
              <div className="font-bold text-amber-700 dark:text-amber-300">
                Loại lỗi: {faulty.errorType}
              </div>
              <p className="text-[#243447] dark:text-slate-200">{faulty.explanationVi}</p>
            </div>
          )}
        </div>

        {/* Phần B: Thực hành 缩写 2 pha */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-black text-[#243447] dark:text-white">
                Phần B — Tóm tắt 2 pha (缩写): {sum.titleZh}
              </h3>
              <p className="text-xs text-[#748092] dark:text-slate-400">{sum.titleVi}</p>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {summaryPhase === 'reading'
                ? `Pha 1 · Đọc nhớ (${Math.floor(summarySecondsLeft / 60)}:${String(summarySecondsLeft % 60).padStart(2, '0')})`
                : `Pha 2 · Viết tóm tắt (${sum.targetMinChars}–${sum.targetMaxChars} chữ)`}
            </span>
          </div>

          {summaryPhase === 'reading' ? (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-sm sm:text-base leading-relaxed text-[#243447] dark:text-slate-100 font-['Noto_Serif_SC']">
                {sum.sourcePassageZh}
              </div>
              <button
                type="button"
                onClick={() => setSummaryPhase('writing')}
                className="min-h-11 px-4 py-2 rounded-xl bg-[#E85D3F] text-white text-xs font-bold cursor-pointer hover:opacity-95"
              >
                Đã nhớ ý chính — Chuyển sang viết tóm tắt
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {peekSourceInWrite && (
                <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-sm leading-relaxed text-[#243447] dark:text-slate-100 font-['Noto_Serif_SC']">
                  {sum.sourcePassageZh}
                </div>
              )}

              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#5B6B7F] dark:text-slate-300">
                  Văn bản gốc đã ẩn để rèn trí nhớ ngắn hạn
                </span>
                <span className="text-[#E85D3F]">
                  Số chữ Hán: {cjkDraftCount} / {sum.targetMinChars}–{sum.targetMaxChars} chữ
                </span>
              </div>

              <textarea
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                rows={5}
                placeholder="Viết lại nội dung cốt lõi bằng ngôi thứ 3 súc tích..."
                className="w-full p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-sm text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
              />

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCheckSummary}
                  className="min-h-11 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  Kiểm tra độ dài & ý chính
                </button>
                <button
                  type="button"
                  onClick={handleAiSummaryCheck}
                  disabled={isAiGrading}
                  className="min-h-11 px-4 py-2 rounded-xl bg-[#E85D3F] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isAiGrading ? 'Đang chấm...' : 'Nhờ Lão Sư AI chấm 缩写'}
                </button>
                <button
                  type="button"
                  onClick={() => setPeekSourceInWrite((p) => !p)}
                  className="min-h-11 px-4 py-2 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#5B6B7F] dark:text-slate-300 cursor-pointer"
                >
                  {peekSourceInWrite ? 'Ẩn lại bài gốc' : 'Xem lại bài gốc'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSample((s) => !s)}
                  className="min-h-11 px-4 py-2 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#5B6B7F] dark:text-slate-300 cursor-pointer"
                >
                  {showSample ? 'Ẩn tóm tắt mẫu' : 'Xem tóm tắt mẫu'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowFullSimulator((s) => !s)}
                  className="min-h-11 px-4 py-2 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#243447] dark:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {showFullSimulator ? 'Thu gọn phòng thi 1.000 chữ' : 'Mở bài thi 1.000 chữ HSK 6'}
                </button>
              </div>

              {writingResult && (
                <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs sm:text-sm space-y-1 break-words">
                  <div className="font-bold text-[#243447] dark:text-white">Đánh giá tóm tắt:</div>
                  <p className="text-[#5B6B7F] dark:text-slate-300 whitespace-pre-line">
                    {writingResult.feedbackText}
                  </p>
                </div>
              )}

              {showSample && (
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2 text-xs sm:text-sm break-words">
                  <div className="font-bold text-amber-700 dark:text-amber-300">
                    4 ý cốt lõi cần giữ & Bản tóm tắt mẫu:
                  </div>
                  <ul className="space-y-1 text-[#5B6B7F] dark:text-slate-300">
                    {(sum.keyPoints || []).map((kp) => (
                      <li key={kp}>✓ {kp}</li>
                    ))}
                  </ul>
                  <p className="font-bold font-['Noto_Serif_SC'] text-[#243447] dark:text-white pt-1">
                    {sum.modelSummaryZh}
                  </p>
                  <p className="text-[#5B6B7F] dark:text-slate-300">{sum.modelSummaryVi}</p>
                </div>
              )}

              {showFullSimulator && (
                <React.Suspense
                  fallback={
                    <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] text-xs">
                      Đang nạp trình mô phỏng thi thật HSK 6...
                    </div>
                  }
                >
                  <LazyHsk6Simulator
                    attemptKey={`lesson-${drill.lessonKey}`}
                    userId={userId}
                    practiceMode
                  />
                </React.Suspense>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. HSK 7–9: Academic Speaking (口语)
  // =========================================================================
  const speakingKeywords = drill.targetKeywords || [];

  const handleToggleSpeakingRecord = async () => {
    if (isRecording) {
      setIsRecording(false);
      try {
        speechRecRef.current?.stop?.();
      } catch {
        // Ignore
      }
      setIsEvaluatingSpeech(true);
      try {
        const elapsedMs = speechStartRef.current ? Date.now() - speechStartRef.current : 5000;
        const token = await readSupabaseAccessToken();
        const evalRes = await requestAcademicSpeakingEvaluation({
          targetHanzi: drill.sampleTranscriptHanzi || drill.topicHanzi,
          targetPinyin: drill.sampleTranscriptPinyin || '',
          spokenTranscript: spokenTranscript || drill.topicHanzi,
          keywords: speakingKeywords,
          audioDurationMs: elapsedMs,
          hskLevel: `HSK ${drill.level || 7}`,
          accessToken: token,
        });
        setSpeakingResult(evalRes);
        markDrillComplete();
      } finally {
        setIsEvaluatingSpeech(false);
      }
      return;
    }

    // Start speech recognition if browser supports it; stay graceful when unsupported
    setSpeakingResult(null);
    setSpeakingSecondsLeft(drill.speakTimeSec || 120);
    speechStartRef.current = Date.now();
    setIsRecording(true);
    try {
      const SpeechRec =
        typeof window !== 'undefined' &&
        (window.SpeechRecognition || window.webkitSpeechRecognition);
      if (SpeechRec) {
        const rec = new SpeechRec();
        rec.lang = 'zh-CN';
        rec.continuous = true;
        rec.interimResults = true;
        rec.onresult = (event) => {
          let merged = '';
          for (let i = 0; i < event.results.length; i += 1) {
            merged += event.results[i][0]?.transcript || '';
          }
          if (merged.trim()) setSpokenTranscript(merged.trim());
        };
        rec.onerror = () => {};
        speechRecRef.current = rec;
        rec.start();
      }
    } catch {
      // Browser does not allow mic — user can use transcript box smoothly
    }
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg sm:text-xl font-black text-[#243447] dark:text-white">
            {drill.titleVi}
          </h2>
          <p className="text-xs sm:text-sm text-[#5B6B7F] dark:text-slate-300 mt-1">
            <span className="font-bold font-['Noto_Serif_SC'] text-[#243447] dark:text-white">
              {drill.topicHanzi}
            </span>{' '}
            — {drill.topicVi}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {Math.floor(speakingSecondsLeft / 60)}:{String(speakingSecondsLeft % 60).padStart(2, '0')}
          </span>
          {isCompleted && (
            <span className="px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
              Đã hoàn thành
            </span>
          )}
        </div>
      </div>

      {/* Khung 3 ý dẫn giải */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {(drill.structurePrompts || []).map((st) => (
          <div
            key={st.stage}
            className="p-3.5 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-1.5 text-xs break-words"
          >
            <div className="font-black text-[#E85D3F]">{st.stage}</div>
            <p className="text-[#5B6B7F] dark:text-slate-300">{st.promptVi}</p>
            <p className="font-bold font-['Noto_Serif_SC'] text-[#243447] dark:text-white">
              {st.starterZh}
            </p>
          </div>
        ))}
      </div>

      {/* Từ khóa học thuật */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-[#5B6B7F] dark:text-slate-300">
          Từ khóa học thuật cần lồng ghép:
        </div>
        <div className="flex flex-wrap gap-2">
          {speakingKeywords.map((kw) => {
            const matched = spokenTranscript.includes(kw);
            return (
              <span
                key={kw}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold font-['Noto_Serif_SC'] ${
                  matched
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                    : 'bg-[#FFF9F2] dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-slate-200'
                }`}
              >
                {matched ? '✓ ' : ''}{kw}
              </span>
            );
          })}
        </div>
      </div>

      <textarea
        value={spokenTranscript}
        onChange={(e) => setSpokenTranscript(e.target.value)}
        rows={4}
        placeholder="Nhấn “Bắt đầu nói” (hỗ trợ nhận diện tiếng Trung tự động) hoặc gõ nháp bài phát biểu của bạn tại đây để chấm..."
        className="w-full p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-sm text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleToggleSpeakingRecord}
          disabled={isEvaluatingSpeech}
          className={`min-h-11 px-4 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
            isRecording ? 'bg-rose-600' : 'bg-[#E85D3F]'
          }`}
        >
          <Mic className="w-4 h-4" />
          {isEvaluatingSpeech
            ? 'Đang chấm điểm nói...'
            : isRecording
              ? 'Dừng & Chấm điểm'
              : 'Bắt đầu nói / Dừng & Chấm điểm'}
        </button>

        {!isRecording && spokenTranscript.trim().length > 0 && (
          <button
            type="button"
            disabled={isEvaluatingSpeech}
            onClick={async () => {
              setIsEvaluatingSpeech(true);
              try {
                const token = await readSupabaseAccessToken();
                const res = await requestAcademicSpeakingEvaluation({
                  targetHanzi: drill.sampleTranscriptHanzi || drill.topicHanzi,
                  targetPinyin: drill.sampleTranscriptPinyin || '',
                  spokenTranscript,
                  keywords: speakingKeywords,
                  audioDurationMs: 12000,
                  hskLevel: `HSK ${drill.level || 7}`,
                  accessToken: token,
                });
                setSpeakingResult(res);
                markDrillComplete();
              } finally {
                setIsEvaluatingSpeech(false);
              }
            }}
            className="min-h-11 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Award className="w-4 h-4" /> Chấm bài nói hiện tại
          </button>
        )}

        <button
          type="button"
          onClick={() => speakChinese(drill.sampleTranscriptHanzi)}
          className="min-h-11 px-4 py-2 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#243447] dark:text-white flex items-center gap-1.5 cursor-pointer"
        >
          <Volume2 className="w-4 h-4 text-[#E85D3F]" /> Nghe bài mẫu
        </button>

        <button
          type="button"
          onClick={() => setShowSample((s) => !s)}
          className="min-h-11 px-4 py-2 rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#5B6B7F] dark:text-slate-300 cursor-pointer"
        >
          {showSample ? 'Ẩn văn bản mẫu' : 'Xem văn bản mẫu'}
        </button>
      </div>

      {speakingResult && (
        <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-1.5 text-xs sm:text-sm break-words">
          <div className="font-bold text-[#243447] dark:text-white">
            Kết quả luyện nói: {speakingResult.score}/100 điểm
          </div>
          <p className="text-[#5B6B7F] dark:text-slate-300 whitespace-pre-line">
            {speakingResult.feedbackText}
          </p>
        </div>
      )}

      {showSample && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2 text-xs sm:text-sm break-words">
          <div className="font-bold text-amber-700 dark:text-amber-300">Văn bản nói mẫu:</div>
          <p className="font-['Noto_Serif_SC'] text-base font-bold text-[#243447] dark:text-white leading-relaxed">
            {drill.sampleTranscriptHanzi}
          </p>
          <p className="text-[#5B6B7F] dark:text-slate-300">{drill.sampleTranscriptVi}</p>
        </div>
      )}
    </div>
  );
}
