import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Video, Film, Link2, Trash2, FileText, Loader2, Sparkles } from 'lucide-react';
import {
  createCustomYouTubeVideo,
  deleteCustomYouTubeVideo,
  enrichSubtitlesWithAi,
  fetchYouTubeAutoSubtitles,
  fetchYouTubeOEmbedMeta,
  getBuiltInVideos,
  listImmersionVideos,
  parseSubtitlesInput,
  parseYouTubeVideoId,
  saveCustomYouTubeVideo,
  saveVideoVocabToSRS,
  updateCustomYouTubeVideoCues,
  type ImmersionVideo,
  type VideoVocabularyItem,
} from '../../services/videoStudioService.ts';
import { DualSubVideoPlayer } from './DualSubVideoPlayer.tsx';
import { VideoTranscriptSidebar } from './VideoTranscriptSidebar.tsx';
import { useUnifiedTools } from '../../core/ecosystem/UnifiedToolsContext.tsx';

interface DualSubInteractiveVideoStudioProps {
  user?: { id?: string | null } | null;
}

export const DualSubInteractiveVideoStudio: React.FC<DualSubInteractiveVideoStudioProps> = ({
  user,
}) => {
  const { openQuickDictionary, openQuickPronunciationModal } = useUnifiedTools();

  const [videos, setVideos] = useState<ImmersionVideo[]>(() => getBuiltInVideos());
  const [selectedVideoId, setSelectedVideoId] = useState<string>(
    () => getBuiltInVideos()[0]?.id || ''
  );
  const [activeCueIndex, setActiveCueIndex] = useState(0);
  const [seekRequest, setSeekRequest] = useState<{ cueIndex: number; nonce: number } | null>(null);

  const [youtubeUrlInput, setYoutubeUrlInput] = useState('');
  const [customTitleInput, setCustomTitleInput] = useState('');
  const [rawSubtitlesInput, setRawSubtitlesInput] = useState('');
  const [showSubtitleInput, setShowSubtitleInput] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatusMessage, setScanStatusMessage] = useState<string | null>(null);
  const [urlError, setUrlError] = useState<string | null>(null);
  const lastAutoScannedIdRef = useRef<string | null>(null);

  useEffect(() => {
    let active = true;
    listImmersionVideos(user).then((loaded) => {
      if (!active) return;
      setVideos(loaded);
      setSelectedVideoId((prev) =>
        loaded.some((v) => v.id === prev) ? prev : loaded[0]?.id || ''
      );
    });
    return () => {
      active = false;
    };
  }, [user]);

  const currentVideo = useMemo(() => {
    if (videos.length === 0) return null;
    return videos.find((v) => v.id === selectedVideoId) || videos[0];
  }, [videos, selectedVideoId]);

  const runAutoScanForVideo = useCallback(
    async (video: ImmersionVideo) => {
      setIsScanning(true);
      setScanStatusMessage('Đang quét nội dung video & tạo chữ Hán, Pinyin, nghĩa tiếng Việt...');
      try {
        const result = await fetchYouTubeAutoSubtitles({
          videoId: video.external_video_id,
          title: video.title_zh,
          channelName: video.channel_name,
        });

        if (result.ok && result.cues.length > 0) {
          updateCustomYouTubeVideoCues(video.id, result.cues, user, result.vocabulary);
          const refreshed = await listImmersionVideos(user);
          setVideos(refreshed);
          setActiveCueIndex(0);
          if (result.cached) {
            setScanStatusMessage(
              `Đã nạp tức thì ${result.cues.length} dòng lyrics từ bộ nhớ đệm (0 token AI).`
            );
          } else if (result.sourceMode === 'gemini_direct_listen') {
            const vocabNote =
              result.vocabulary && result.vocabulary.length > 0
                ? ` & ${result.vocabulary.length} từ vựng trọng tâm`
                : '';
            setScanStatusMessage(
              `AI đã tự nghe video và tạo ${result.cues.length} dòng lyrics${vocabNote}.`
            );
          } else if (result.aiEnriched) {
            setScanStatusMessage(
              `Đã tự động tạo ${result.cues.length} dòng lyrics (chữ Hán · Pinyin · nghĩa tiếng Việt).`
            );
          } else if (result.requiresAuth) {
            setScanStatusMessage(
              `Đã lấy ${result.cues.length} dòng lời thoại gốc. Đăng nhập để AI tự tạo Pinyin chuẩn & dịch nghĩa.`
            );
          } else {
            setScanStatusMessage(
              `Đã lấy ${result.cues.length} dòng lời thoại gốc từ YouTube.`
            );
          }
        } else {
          if (result.code === 'CAPTION_UNAVAILABLE') {
            setShowSubtitleInput(true);
          }
          setScanStatusMessage(
            result.message ||
              'Video này tắt phụ đề CC hoặc YouTube tạm chặn tự động. Hãy dán phụ đề .SRT/.VTT hoặc bản chép lời YouTube vào ô bên dưới.'
          );
        }
      } finally {
        setIsScanning(false);
      }
    },
    [user]
  );

  const openAndScanYouTubeUrl = useCallback(
    async (rawUrl: string) => {
      setUrlError(null);
      const videoId = parseYouTubeVideoId(rawUrl);
      if (!videoId) {
        setUrlError(
          'Link YouTube không hợp lệ. Hãy dán link dạng youtube.com/watch?v=..., youtu.be/..., hoặc youtube.com/shorts/...'
        );
        return;
      }

      setIsAdding(true);
      setScanStatusMessage(null);
      try {
        const meta = await fetchYouTubeOEmbedMeta(videoId);
        const manualSubs = rawSubtitlesInput.trim();
        const newVideo = createCustomYouTubeVideo({
          videoId,
          title: customTitleInput.trim() || meta?.title,
          channelName: meta?.author_name || 'YouTube',
          thumbnailUrl: meta?.thumbnail_url,
          rawSubtitles: manualSubs,
        });

        saveCustomYouTubeVideo(newVideo, user);
        const refreshed = await listImmersionVideos(user);
        setVideos(refreshed);
        setSelectedVideoId(newVideo.id);
        setActiveCueIndex(0);
        setYoutubeUrlInput('');
        setCustomTitleInput('');
        setRawSubtitlesInput('');
        setShowSubtitleInput(false);

        if (!manualSubs) {
          await runAutoScanForVideo(newVideo);
        } else if (newVideo.subtitles.some((c) => !c.vi_translation?.trim())) {
          setIsScanning(true);
          setScanStatusMessage('Đang dùng AI tạo Pinyin & nghĩa cho phụ đề đã dán...');
          try {
            const enriched = await enrichSubtitlesWithAi({
              cues: newVideo.subtitles,
              title: newVideo.title_zh,
            });
            if (enriched.ok && enriched.cues.length > 0) {
              updateCustomYouTubeVideoCues(newVideo.id, enriched.cues, user);
              setVideos(await listImmersionVideos(user));
              setScanStatusMessage(`AI đã hoàn tất Pinyin & nghĩa cho ${enriched.cues.length} dòng.`);
            } else {
              setScanStatusMessage(enriched.message || null);
            }
          } finally {
            setIsScanning(false);
          }
        }
      } finally {
        setIsAdding(false);
      }
    },
    [customTitleInput, rawSubtitlesInput, runAutoScanForVideo, user]
  );

  const handleAddYouTubeVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    await openAndScanYouTubeUrl(youtubeUrlInput);
  };

  const handleYouTubePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData?.getData('text') || '';
    const videoId = parseYouTubeVideoId(pasted);
    if (!videoId || isAdding || isScanning) return;
    if (lastAutoScannedIdRef.current === videoId) return;
    lastAutoScannedIdRef.current = videoId;
    setYoutubeUrlInput(pasted);
    window.setTimeout(() => {
      void openAndScanYouTubeUrl(pasted);
    }, 50);
  };

  const handleSaveExtractedVocab = useCallback(
    async (item: VideoVocabularyItem) => {
      if (!currentVideo) return;
      await saveVideoVocabToSRS({ item, video: currentVideo, user });
    },
    [currentVideo, user]
  );

  const handleDeleteVideo = async (videoId: string) => {
    deleteCustomYouTubeVideo(videoId, user);
    const refreshed = await listImmersionVideos(user);
    setVideos(refreshed);
    if (selectedVideoId === videoId) {
      setSelectedVideoId(refreshed[0]?.id || '');
      setActiveCueIndex(0);
      setScanStatusMessage(null);
    }
  };

  const handleUpdateCurrentSubtitles = async (rawSubs: string) => {
    if (!currentVideo) return;
    const parsedCues = parseSubtitlesInput(rawSubs);
    updateCustomYouTubeVideoCues(currentVideo.id, parsedCues, user);
    setVideos(await listImmersionVideos(user));
    setActiveCueIndex(0);

    if (parsedCues.length > 0 && parsedCues.some((c) => !c.vi_translation?.trim() || !c.pinyin_full?.trim())) {
      setIsScanning(true);
      setScanStatusMessage('Đang dùng AI tự tạo Pinyin & nghĩa tiếng Việt...');
      try {
        const enriched = await enrichSubtitlesWithAi({
          cues: parsedCues,
          title: currentVideo.title_zh,
        });
        if (enriched.ok && enriched.cues.length > 0) {
          updateCustomYouTubeVideoCues(currentVideo.id, enriched.cues, user);
          setVideos(await listImmersionVideos(user));
          setScanStatusMessage(`AI đã hoàn tất ${enriched.cues.length} dòng lyrics (Hán · Pinyin · Nghĩa).`);
        } else {
          setScanStatusMessage(enriched.message || null);
        }
      } finally {
        setIsScanning(false);
      }
    }
  };

  const handleAiEnrichCurrentSubtitles = async () => {
    if (!currentVideo || currentVideo.subtitles.length === 0) return;
    setIsScanning(true);
    setScanStatusMessage('Đang dùng AI tạo Pinyin & nghĩa tiếng Việt cho lời thoại...');
    try {
      const enriched = await enrichSubtitlesWithAi({
        cues: currentVideo.subtitles,
        title: currentVideo.title_zh,
      });
      if (enriched.ok && enriched.cues.length > 0) {
        updateCustomYouTubeVideoCues(currentVideo.id, enriched.cues, user);
        setVideos(await listImmersionVideos(user));
        setScanStatusMessage(`Đã cập nhật Pinyin & nghĩa cho ${enriched.cues.length} dòng.`);
      } else {
        setScanStatusMessage(enriched.message || 'Chưa thể tạo Pinyin & nghĩa lúc này.');
      }
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Studio Header & YouTube Link Input */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Dual-Sub Interactive Video Studio
              </h1>
              <p className="text-xs text-slate-500">
                Dán link YouTube để tự quét lời thoại, tạo chữ Hán, Pinyin, nghĩa tiếng Việt &amp; sáng từng dòng như lyrics nhạc
              </p>
            </div>
          </div>

          {currentVideo && (
            <span className="text-xs font-semibold px-3 py-1 rounded-xl bg-slate-100 text-slate-700 flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-emerald-600" />
              {currentVideo.channel_name}
            </span>
          )}
        </div>

        {/* Paste YouTube Link Form */}
        <form onSubmit={handleAddYouTubeVideo} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Link2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={youtubeUrlInput}
                onPaste={handleYouTubePaste}
                onChange={(e) => {
                  setYoutubeUrlInput(e.target.value);
                  if (urlError) setUrlError(null);
                  lastAutoScannedIdRef.current = null;
                }}
                placeholder="Dán link video YouTube (tự động quét lời thoại, tạo Hán · Pinyin · Nghĩa)..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowSubtitleInput((v) => !v)}
              className={`min-h-11 inline-flex items-center justify-center gap-1.5 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold transition ${
                showSubtitleInput
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              {showSubtitleInput ? 'Ẩn ô phụ đề' : 'Hoặc dán .SRT / .VTT'}
            </button>

            <button
              type="submit"
              disabled={isAdding || isScanning || !youtubeUrlInput.trim()}
              className="min-h-11 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 px-5 py-2.5 text-xs font-semibold text-white transition"
            >
              {isAdding || isScanning ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              {isAdding || isScanning ? 'Đang quét AI...' : 'Tải phụ đề song ngữ'}
            </button>
          </div>

          {showSubtitleInput && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
              <input
                type="text"
                value={customTitleInput}
                onChange={(e) => setCustomTitleInput(e.target.value)}
                placeholder="Tiêu đề video (tự động lấy từ YouTube nếu để trống)"
                className="sm:col-span-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
              <textarea
                value={rawSubtitlesInput}
                onChange={(e) => setRawSubtitlesInput(e.target.value)}
                rows={4}
                placeholder="Dán phụ đề .srt / .vtt hoặc từng dòng tiếng Trung (VD: 你好 | Xin chào)..."
                className="sm:col-span-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
          )}

          {urlError && (
            <p className="text-xs font-medium text-rose-600">{urlError}</p>
          )}
        </form>

        {/* Saved YouTube Videos Pills */}
        {videos.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {videos.map((vid) => {
              const active = currentVideo?.id === vid.id;
              return (
                <div
                  key={vid.id}
                  className={`group inline-flex items-center gap-2 rounded-2xl border px-3 py-2 transition ${
                    active
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedVideoId(vid.id);
                      setActiveCueIndex(0);
                      setScanStatusMessage(null);
                    }}
                    className="text-left"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-rose-600">
                        YouTube
                      </span>
                      <span className="text-xs font-bold max-w-[220px] truncate">{vid.title_zh}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {vid.channel_name} · {vid.subtitles.length} câu phụ đề
                    </div>
                  </button>

                  {vid.id.startsWith('yt-') && (
                    <button
                      type="button"
                      onClick={() => void handleDeleteVideo(vid.id)}
                      title="Xóa video này"
                      className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Studio Area or Empty State */}
      {currentVideo ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <DualSubVideoPlayer
              video={currentVideo}
              user={user}
              seekRequest={seekRequest}
              onOpenDictionary={(hanzi) => openQuickDictionary(hanzi)}
              onOpenPronunciation={(hanzi, pinyin) => openQuickPronunciationModal(hanzi, pinyin)}
              onCueChange={(idx) => setActiveCueIndex(idx)}
            />
          </div>

          <div className="lg:col-span-4">
            <VideoTranscriptSidebar
              subtitles={currentVideo.subtitles}
              vocabulary={currentVideo.vocabulary}
              activeCueIndex={activeCueIndex}
              onSelectCue={(idx) => {
                setActiveCueIndex(idx);
                setSeekRequest((prev) => ({ cueIndex: idx, nonce: (prev?.nonce || 0) + 1 }));
              }}
              onSaveVocab={(item) => void handleSaveExtractedVocab(item)}
              onOpenDictionary={(hanzi) => openQuickDictionary(hanzi)}
              onOpenPronunciation={(hanzi, pinyin) => openQuickPronunciationModal(hanzi, pinyin)}
              onUpdateSubtitles={
                currentVideo.id.startsWith('yt-')
                  ? (rawSubs) => void handleUpdateCurrentSubtitles(rawSubs)
                  : undefined
              }
              onAutoScanSubtitles={
                currentVideo.id.startsWith('yt-')
                  ? () => void runAutoScanForVideo(currentVideo)
                  : undefined
              }
              onAiEnrichSubtitles={
                currentVideo.id.startsWith('yt-')
                  ? () => void handleAiEnrichCurrentSubtitles()
                  : undefined
              }
              isScanning={isScanning}
              scanStatusMessage={scanStatusMessage}
              videoId={currentVideo.id}
              videoTitle={currentVideo.title_vi || currentVideo.title_zh}
              thumbnailUrl={currentVideo.thumbnail_url}
            />
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Video className="w-6 h-6" />
          </div>
          <h2 className="text-base font-bold text-slate-900">Chưa có video nào được thêm</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Hãy dán link video YouTube tiếng Trung bất kỳ vào ô phía trên để phát video ngay, kèm phụ đề tương tác nếu muốn.
          </p>
        </div>
      )}
    </div>
  );
};
