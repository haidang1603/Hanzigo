import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookmarkPlus, BookOpen, Check, FileText, Filter, Loader2, Mic, PenTool, Pickaxe, Sparkles, Volume2 } from 'lucide-react';
import type { SubtitleCue, VideoVocabularyItem } from '../../services/videoStudioService.ts';
import {
  analyzeSentenceComprehensibility,
  getUserKnownWordsSet,
  mineSentenceToMultimediaCard,
  type AnalyzedSentenceResult,
} from '../../services/sentenceMiningEngine.ts';
import { buildWritingPracticeHash } from '../../utils/hanziWritingEngine.ts';
import { speakChinese } from '../../utils/audio.js';

interface VideoTranscriptSidebarProps {
  subtitles: SubtitleCue[];
  vocabulary?: VideoVocabularyItem[];
  activeCueIndex: number;
  onSelectCue: (index: number) => void;
  onSaveVocab?: (item: VideoVocabularyItem) => void;
  onOpenDictionary?: (hanzi: string) => void;
  onOpenPronunciation?: (hanzi: string, pinyin: string) => void;
  onUpdateSubtitles?: (rawSubtitles: string) => void;
  onAutoScanSubtitles?: () => void;
  onAiEnrichSubtitles?: () => void;
  isScanning?: boolean;
  scanStatusMessage?: string | null;
  videoId?: string;
  videoTitle?: string;
  thumbnailUrl?: string;
}

export const VideoTranscriptSidebar: React.FC<VideoTranscriptSidebarProps> = ({
  subtitles,
  vocabulary = [],
  activeCueIndex,
  onSelectCue,
  onSaveVocab,
  onOpenDictionary,
  onOpenPronunciation,
  onUpdateSubtitles,
  onAutoScanSubtitles,
  onAiEnrichSubtitles,
  isScanning = false,
  scanStatusMessage = null,
  videoId = 'video-studio',
  videoTitle = 'Video Studio',
  thumbnailUrl,
}) => {
  const [sidebarTab, setSidebarTab] = useState<'lyrics' | 'vocab'>('lyrics');
  const [savedVocabSet, setSavedVocabSet] = useState<Set<string>>(() => new Set());
  const [showHanzi, setShowHanzi] = useState(true);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [isUserScrolledAway, setIsUserScrolledAway] = useState(false);
  const [onlyHardHsk, setOnlyHardHsk] = useState(false);
  const [knownWords, setKnownWords] = useState<Set<string>>(() => new Set());
  const [minedCueIndices, setMinedCueIndices] = useState<Record<number, boolean>>({});
  const [miningCueIndex, setMiningCueIndex] = useState<number | null>(null);
  const [draftSubtitles, setDraftSubtitles] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const manualScrollUntilRef = useRef<number>(0);

  useEffect(() => {
    let active = true;
    getUserKnownWordsSet().then((set) => {
      if (active) setKnownWords(set);
    });
    return () => {
      active = false;
    };
  }, []);

  const cueAnalyses = useMemo(() => {
    const map = new Map<number, AnalyzedSentenceResult>();
    if (knownWords.size === 0) return map;
    for (const cue of subtitles) {
      map.set(
        cue.cue_index,
        analyzeSentenceComprehensibility(
          {
            sentence_zh: cue.zh_raw,
            sentence_pinyin: cue.pinyin_full,
            sentence_vi: cue.vi_translation,
            tokens: cue.tokens,
            media_context: {
              source_module: 'video',
              source_id: videoId,
              source_title: videoTitle,
              video_id: videoId,
              start_ms: cue.start_ms,
              end_ms: cue.end_ms,
              snapshot_image_url: thumbnailUrl,
            },
          },
          knownWords
        )
      );
    }
    return map;
  }, [subtitles, knownWords, videoId, videoTitle, thumbnailUrl]);

  const handleMineCue = async (cueIndex: number, analysis: AnalyzedSentenceResult) => {
    if (miningCueIndex !== null || minedCueIndices[cueIndex]) return;
    setMiningCueIndex(cueIndex);
    try {
      await mineSentenceToMultimediaCard({ analyzed: analysis });
      setMinedCueIndices((prev) => ({ ...prev, [cueIndex]: true }));
    } finally {
      setMiningCueIndex(null);
    }
  };

  const scrollToActiveLine = () => {
    const container = scrollContainerRef.current;
    const el = itemRefs.current[activeCueIndex];
    if (!container || !el) return;
    const targetTop = el.offsetTop - container.clientHeight / 2 + el.clientHeight / 2;
    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (Date.now() < manualScrollUntilRef.current) {
      setIsUserScrolledAway(true);
      return;
    }
    setIsUserScrolledAway(false);
    scrollToActiveLine();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCueIndex]);

  const missingViOrPinyin = useMemo(
    () => subtitles.some((cue) => !cue.vi_translation?.trim() || !cue.pinyin_full?.trim()),
    [subtitles]
  );

  const displayedCues = onlyHardHsk
    ? subtitles.filter((cue) => cue.tokens.some((t) => (t.hsk_level ?? 1) >= 3))
    : subtitles;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col h-[560px]">
      {/* Header & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Lyrics đồng bộ</h3>
          <p className="text-[11px] text-slate-500">
            {subtitles.length > 0
              ? `${subtitles.length} dòng · Chữ Hán · Pinyin · Nghĩa`
              : 'Tự động quét lời thoại YouTube'}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {subtitles.length > 0 && missingViOrPinyin && onAiEnrichSubtitles && (
            <button
              type="button"
              disabled={isScanning}
              onClick={onAiEnrichSubtitles}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 border border-amber-300 text-amber-900 hover:bg-amber-100 disabled:opacity-50 transition"
              title="Dùng AI tạo Pinyin & nghĩa tiếng Việt cho toàn bộ lời thoại"
            >
              {isScanning ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
              AI Pinyin &amp; Dịch
            </button>
          )}

          {subtitles.length > 0 && (
            <button
              type="button"
              onClick={() => setOnlyHardHsk((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                onlyHardHsk
                  ? 'bg-sky-50 border-sky-300 text-sky-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Filter className="w-3 h-3" />
              {onlyHardHsk ? 'Đang lọc từ khó' : 'Tất cả'}
            </button>
          )}
        </div>
      </div>

      {scanStatusMessage && (
        <div className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-900 flex items-center gap-2">
          {isScanning && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0 text-emerald-600" />}
          <span>{scanStatusMessage}</span>
        </div>
      )}

      {vocabulary.length > 0 && (
        <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setSidebarTab('lyrics')}
            className={`rounded-lg py-1.5 text-xs font-semibold transition ${
              sidebarTab === 'lyrics'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lyrics ({subtitles.length})
          </button>
          <button
            type="button"
            onClick={() => setSidebarTab('vocab')}
            className={`rounded-lg py-1.5 text-xs font-semibold transition ${
              sidebarTab === 'vocab'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Từ vựng ({vocabulary.length})
          </button>
        </div>
      )}

      {subtitles.length > 0 && sidebarTab === 'lyrics' && (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setShowHanzi((v) => !v)}
              className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition ${
                showHanzi
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-400'
              }`}
            >
              Chữ Hán
            </button>
            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition ${
                showPinyin
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-400'
              }`}
            >
              Pinyin
            </button>
            <button
              type="button"
              onClick={() => setShowVi((v) => !v)}
              className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition ${
                showVi
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-400'
              }`}
            >
              Tiếng Việt
            </button>
          </div>

          {isUserScrolledAway && (
            <button
              type="button"
              onClick={() => {
                manualScrollUntilRef.current = 0;
                setIsUserScrolledAway(false);
                scrollToActiveLine();
              }}
              className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 text-white hover:bg-slate-800 transition"
            >
              Quay về câu đang nói
            </button>
          )}
        </div>
      )}

      {/* Cues List, Vocab List, or Empty Subtitles State */}
      <div
        ref={scrollContainerRef}
        onWheel={() => {
          manualScrollUntilRef.current = Date.now() + 5000;
        }}
        onTouchStart={() => {
          manualScrollUntilRef.current = Date.now() + 5000;
        }}
        className="relative flex-1 overflow-y-auto space-y-2.5 pt-3 pr-1"
      >
        {sidebarTab === 'vocab' && vocabulary.length > 0 ? (
          vocabulary.map((item) => {
            const isSaved = savedVocabSet.has(item.hanzi);
            return (
              <div
                key={item.hanzi}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 space-y-1.5 hover:bg-white transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-base font-extrabold text-slate-900">{item.hanzi}</span>
                      {item.pinyin && (
                        <span className="text-xs font-semibold text-emerald-700">{item.pinyin}</span>
                      )}
                      {item.hsk_level && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-100 text-sky-700">
                          HSK {item.hsk_level}
                        </span>
                      )}
                    </div>
                    {item.han_viet && (
                      <div className="text-[11px] font-medium text-slate-500 uppercase">
                        {item.han_viet}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {onOpenDictionary && (
                      <button
                        type="button"
                        onClick={() => onOpenDictionary(item.hanzi)}
                        className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-emerald-700"
                        title="Tra từ & chiết tự"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => speakChinese(item.hanzi, 0.85)}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-emerald-700"
                      title="Nghe phát âm"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    {onSaveVocab && (
                      <button
                        type="button"
                        disabled={isSaved}
                        onClick={() => {
                          onSaveVocab(item);
                          setSavedVocabSet((prev) => new Set(prev).add(item.hanzi));
                        }}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition ${
                          isSaved
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        {isSaved ? <Check className="w-3 h-3" /> : <BookmarkPlus className="w-3 h-3" />}
                        {isSaved ? 'Đã lưu' : 'SRS'}
                      </button>
                    )}
                  </div>
                </div>
                {item.meaning_vi && (
                  <p className="text-xs font-medium text-slate-800">{item.meaning_vi}</p>
                )}
                {item.example_zh && (
                  <p className="text-[11px] text-slate-500 italic">{item.example_zh}</p>
                )}
              </div>
            );
          })
        ) : subtitles.length === 0 ? (
          <div className="h-full flex flex-col justify-center space-y-3 text-center px-2">
            <div className="mx-auto w-10 h-10 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center">
              {isScanning ? <Loader2 className="w-5 h-5 animate-spin text-emerald-600" /> : <FileText className="w-5 h-5" />}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-800">
                {isScanning
                  ? 'Đang quét lời thoại & tạo Pinyin, nghĩa...'
                  : 'Video này chưa có phụ đề tương tác'}
              </p>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Bấm nút quét AI để lấy lời thoại tự động từ YouTube, hoặc dán phụ đề `.srt`, `.vtt` / từng dòng tiếng Trung vào đây:
              </p>
            </div>
            {onAutoScanSubtitles && (
              <button
                type="button"
                disabled={isScanning}
                onClick={onAutoScanSubtitles}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-semibold py-2 transition"
              >
                {isScanning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-emerald-400" />}
                {isScanning ? 'Đang quét nội dung video...' : 'Quét phụ đề tự động bằng AI'}
              </button>
            )}
            {onUpdateSubtitles && (
              <div className="space-y-2 text-left">
                <textarea
                  value={draftSubtitles}
                  onChange={(e) => setDraftSubtitles(e.target.value)}
                  rows={5}
                  placeholder={`Ví dụ:\n1\n00:00:01,000 --> 00:00:05,000\n你好，欢迎来到我的频道。\nXin chào, chào mừng đến với kênh của tôi.\n\nHoặc mỗi dòng 1 câu:\n今天天气很好`}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  disabled={!draftSubtitles.trim() || isScanning}
                  onClick={() => {
                    onUpdateSubtitles(draftSubtitles);
                    setDraftSubtitles('');
                  }}
                  className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold py-2 transition"
                >
                  Nạp phụ đề &amp; tự tạo Pinyin / nghĩa
                </button>
              </div>
            )}
          </div>
        ) : (
          displayedCues.map((cue) => {
          const isActive = cue.cue_index === activeCueIndex;
          const isPast = activeCueIndex >= 0 && cue.cue_index < activeCueIndex;
          const analysis = cueAnalyses.get(cue.cue_index);
          const isIPlusOne = Boolean(analysis?.is_i_plus_one);
          const isMined = Boolean(minedCueIndices[cue.cue_index]);
          const isMining = miningCueIndex === cue.cue_index;

          return (
            <div
              key={cue.cue_index}
              ref={(el) => {
                itemRefs.current[cue.cue_index] = el;
              }}
              onClick={() => onSelectCue(cue.cue_index)}
              className={`rounded-2xl border p-3.5 cursor-pointer transition-all duration-300 space-y-1.5 ${
                isActive
                  ? 'bg-gradient-to-r from-emerald-50 to-white border-emerald-500 border-l-4 ring-2 ring-emerald-200 shadow-md opacity-100'
                  : isIPlusOne
                    ? 'bg-amber-50/40 border-amber-300 opacity-85 hover:opacity-100 hover:bg-amber-50/70'
                    : isPast
                      ? 'bg-slate-50/40 border-slate-100 opacity-55 hover:opacity-95 hover:bg-white'
                      : 'bg-slate-50/60 border-slate-200 opacity-75 hover:opacity-100 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-1.5">
                  {isActive ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 font-sans text-[10px] font-bold text-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      Đang nói
                    </span>
                  ) : (
                    <span className="font-bold text-slate-500">#{cue.cue_index + 1}</span>
                  )}
                  {isIPlusOne && analysis?.target_word && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 font-sans text-[10px] font-bold text-amber-800">
                      i+1 · {analysis.target_word}
                    </span>
                  )}
                </div>
                <span className={isActive ? 'text-emerald-700 font-bold' : ''}>
                  {(cue.start_ms / 1000).toFixed(1)}s
                </span>
              </div>

              {showHanzi && (
                <div
                  className={`leading-snug transition-colors ${
                    isActive
                      ? 'text-base font-extrabold text-emerald-950'
                      : 'text-sm font-bold text-slate-800'
                  }`}
                >
                  {cue.zh_raw}
                </div>
              )}
              {showPinyin && cue.pinyin_full && (
                <div
                  className={`text-xs leading-snug ${
                    isActive ? 'font-semibold text-emerald-700' : 'text-slate-500'
                  }`}
                >
                  {cue.pinyin_full}
                </div>
              )}
              {showVi && cue.vi_translation && (
                <div
                  className={`text-xs leading-snug ${
                    isActive ? 'font-medium text-slate-900' : 'text-slate-600'
                  }`}
                >
                  {cue.vi_translation}
                </div>
              )}

              {cue.grammar_notes && cue.grammar_notes.length > 0 && (
                <div className="text-[11px] text-indigo-700 bg-indigo-50/80 rounded-lg p-1.5 mt-1 font-medium">
                  {cue.grammar_notes[0]}
                </div>
              )}

              <div className="flex items-center justify-end gap-1 pt-1">
                {isIPlusOne && analysis && (
                  <button
                    type="button"
                    disabled={isMining || isMined}
                    onClick={(e) => {
                      e.stopPropagation();
                      void handleMineCue(cue.cue_index, analysis);
                    }}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold transition ${
                      isMined
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                    }`}
                    title="Đào câu i+1 này thành thẻ Cloze đa phương tiện"
                  >
                    {isMined ? <Check className="w-3 h-3" /> : <Pickaxe className="w-3 h-3" />}
                    {isMined ? 'Đã đào i+1' : isMining ? 'Đang lưu...' : 'Mine i+1'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(cue.zh_raw, 0.85);
                  }}
                  className="p-1 rounded-lg text-slate-400 hover:text-emerald-700 hover:bg-emerald-50"
                  title="Nghe câu này"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>

                {onOpenPronunciation && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenPronunciation(cue.zh_raw, cue.pinyin_full);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100"
                    title="Nhại theo diễn viên (Shadowing)"
                  >
                    <Mic className="w-3 h-3" />
                    Nhại âm
                  </button>
                )}

                {isActive && onOpenDictionary && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenDictionary(cue.zh_raw);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50"
                    title="Tra từ & chiết tự"
                  >
                    <BookOpen className="w-3 h-3" />
                    Tra từ
                  </button>
                )}

                {isActive && (
                  <a
                    href={buildWritingPracticeHash({
                      chars: cue.zh_raw,
                      source: 'video_studio',
                      returnTo: '#video-studio',
                    })}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200"
                    title="Tập viết chữ Hán của câu này"
                  >
                    <PenTool className="w-3 h-3" />
                    Tập viết
                  </a>
                )}
              </div>
            </div>
          );
        })
        )}
      </div>
    </div>
  );
};

