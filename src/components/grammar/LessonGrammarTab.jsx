import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { getGrammarByLessonId } from '../../data/grammar/grammarPackLoader.js';
import { playClickSound, speakChinese } from '../../utils/audio';

const AST_ROLE_STYLES = {
  S: 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300',
  V: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300',
  O: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300',
  Keyword:
    'bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-200 font-bold',
  Complement:
    'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300',
  Particle:
    'bg-slate-100 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300',
};

export default function LessonGrammarTab({ lessonMeta, grammarDetail }) {
  const [expansionPoints, setExpansionPoints] = useState([]);
  const [showExpansion, setShowExpansion] = useState(false);

  useEffect(() => {
    let active = true;
    const lv = Number(lessonMeta?.level || 0);
    const lessonKey = lessonMeta?.canonicalId || lessonMeta?.stringId || '';
    if (!lv || !lessonKey) {
      setExpansionPoints([]);
      setShowExpansion(false);
      return undefined;
    }
    void getGrammarByLessonId(lessonKey, lv).then((items) => {
      if (!active) return;
      setExpansionPoints(Array.isArray(items) ? items : []);
    });
    return () => {
      active = false;
    };
  }, [lessonMeta?.canonicalId, lessonMeta?.stringId, lessonMeta?.level]);

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="px-3 py-1 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-extrabold">
          Mã điểm ngữ pháp: {grammarDetail.code}
        </span>
        <span className="text-xs text-[#748092] dark:text-slate-400 font-semibold">
          {grammarDetail.category}
        </span>
      </div>

      <h2 className="text-xl sm:text-2xl font-black text-[#243447] dark:text-white">
        {grammarDetail.titleVi}
      </h2>

      <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] flex flex-wrap items-center gap-2">
        {(Array.isArray(grammarDetail.formulaTokens)
          ? grammarDetail.formulaTokens
          : []
        ).map((tok, i, arr) => (
          <React.Fragment key={i}>
            <div
              className={`px-3.5 py-2 rounded-xl border text-xs ${
                AST_ROLE_STYLES[tok.role] || AST_ROLE_STYLES.Particle
              }`}
            >
              <div className="font-bold text-sm font-['Noto_Serif_SC']">{tok.label_zh}</div>
              <div className="text-[11px] opacity-85 mt-0.5">{tok.label_vi}</div>
            </div>
            {i < arr.length - 1 && (
              <span className="text-[#748092] font-extrabold text-base">+</span>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-2">
        <h3 className="text-xs font-black uppercase tracking-wider text-[#E85D3F]">
          Giải thích &amp; Quy tắc ứng dụng trong đề thi HSK {lessonMeta.level}
        </h3>
        <p className="text-sm text-[#243447] dark:text-slate-200 leading-relaxed whitespace-pre-line">
          {grammarDetail.explanationVi}
        </p>
      </div>

      {Array.isArray(grammarDetail.commonMistakes) &&
        grammarDetail.commonMistakes.map((mistake, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-2 text-xs sm:text-sm"
          >
            <div className="text-rose-600 dark:text-rose-400 line-through font-medium">
              {mistake.wrong_zh}
            </div>
            <div className="text-emerald-700 dark:text-emerald-300 font-bold">
              {mistake.right_zh}
            </div>
            <div className="text-xs text-[#E85D3F] font-semibold">{mistake.pinyin}</div>
            <div className="text-xs text-[#5B6B7F] dark:text-slate-300">
              {mistake.meaning_vi}
            </div>
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs">
              💡 <strong>Phân tích lý do sai:</strong> {mistake.reason_vi}
            </div>
          </div>
        ))}

      {expansionPoints.length > 0 && (
        <div className="pt-2 border-t border-[#F1E5D8] dark:border-[#2B3A4F] space-y-3">
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setShowExpansion((v) => !v);
            }}
            className="w-full p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 flex items-center justify-between gap-3 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-purple-700 dark:text-purple-300">
              <Sparkles size={15} />
              <span>
                Ngữ pháp mở rộng chuẩn HSK 3.0 gắn với bài này ({expansionPoints.length} điểm)
              </span>
            </div>
            {showExpansion ? (
              <ChevronUp size={16} className="text-purple-600 dark:text-purple-300 shrink-0" />
            ) : (
              <ChevronDown size={16} className="text-purple-600 dark:text-purple-300 shrink-0" />
            )}
          </button>

          {showExpansion && (
            <div className="space-y-3">
              {expansionPoints.map((pt) => (
                <div
                  key={pt.id}
                  className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold">
                      {pt.code}
                    </span>
                    <span className="text-xs text-[#748092] dark:text-slate-400 font-semibold">
                      {pt.category}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#243447] dark:text-white">{pt.title}</h4>
                  <div className="px-3 py-2 rounded-xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#E85D3F]">
                    {pt.pattern}
                  </div>
                  <p className="text-xs text-[#243447] dark:text-slate-200 leading-relaxed">
                    {pt.explanationVi}
                  </p>
                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                    <AlertCircle size={13} className="shrink-0 mt-0.5" />
                    <span>
                      <strong>Lỗi người Việt hay gặp:</strong> {pt.vietnamesePitfallVi}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(pt.examples || []).map((ex, eIdx) => (
                      <div
                        key={eIdx}
                        className="p-2.5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] flex items-start justify-between gap-2"
                      >
                        <div className="space-y-0.5">
                          <div className="text-xs font-bold text-[#243447] dark:text-white">
                            {ex.hanzi}
                          </div>
                          <div className="text-xs text-[#E85D3F]">{ex.pinyin}</div>
                          <div className="text-xs text-[#5B6B7F] dark:text-slate-300">{ex.vi}</div>
                        </div>
                        <button
                          type="button"
                          aria-label={`Nghe câu mẫu ${eIdx + 1}`}
                          onClick={() => {
                            playClickSound();
                            void speakChinese(ex.hanzi);
                          }}
                          className="p-1.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-[#E85D3F] shrink-0 cursor-pointer"
                        >
                          <Volume2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
