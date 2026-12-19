import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  saveVideoProgress,
  type ImmersionVideo,
} from '../../services/videoStudioService.ts';
import { findActiveLineIndex } from '../../utils/youtubeLyricsSync.ts';

export type VideoPlayerStatus = 'idle' | 'playing' | 'paused' | 'ended';

interface YouTubePlayerLike {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setPlaybackRate: (rate: number) => void;
  getCurrentTime: () => number;
  destroy: () => void;
}

interface YouTubeWindow extends Window {
  YT?: {
    Player?: new (
      el: HTMLElement,
      options: Record<string, unknown>
    ) => YouTubePlayerLike;
    PlayerState?: {
      ENDED: number;
      PLAYING: number;
      PAUSED: number;
      BUFFERING: number;
    };
  };
  onYouTubeIframeAPIReady?: () => void;
}

let ytApiPromise: Promise<void> | null = null;

function loadYouTubeIframeApi(): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve();
  }
  const win = window as YouTubeWindow;
  if (win.YT?.Player) {
    return Promise.resolve();
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<void>((resolve) => {
    const prevReady = win.onYouTubeIframeAPIReady;
    win.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      resolve();
    };

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => resolve();
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

interface UseInteractiveVideoPlayerOptions {
  video: ImmersionVideo;
  user?: { id?: string | null } | null;
  onTimeUpdate?: (timeMs: number) => void;
}

export function useInteractiveVideoPlayer({
  video,
  user,
  onTimeUpdate,
}: UseInteractiveVideoPlayerOptions) {
  const videoElementRef = useRef<HTMLVideoElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YouTubePlayerLike | null>(null);
  const syncIntervalRef = useRef<number | null>(null);
  const resumeTimeoutRef = useRef<number | null>(null);
  const lastProgressSavedAtRef = useRef<number>(0);
  const activeCueIndexRef = useRef<number>(-1);
  const lockedCueIndexRef = useRef<number>(-1);
  const currentTimeMsRef = useRef<number>(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeMs, setCurrentTimeMs] = useState(0);
  const [activeCueIndex, setActiveCueIndex] = useState<number>(-1);
  const [playbackSpeed, setPlaybackSpeedState] = useState<number>(1.0);
  const [isLoopingCurrentCue, setIsLoopingCurrentCue] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const isLoopingRef = useRef(isLoopingCurrentCue);
  useEffect(() => {
    isLoopingRef.current = isLoopingCurrentCue;
    if (isLoopingCurrentCue && activeCueIndexRef.current >= 0) {
      lockedCueIndexRef.current = activeCueIndexRef.current;
    } else if (!isLoopingCurrentCue) {
      lockedCueIndexRef.current = -1;
    }
  }, [isLoopingCurrentCue]);

  const totalDurationMs = Math.max(1000, video.duration_seconds * 1000);
  const subtitles = useMemo(() => video.subtitles || [], [video.subtitles]);
  const lineRanges = useMemo(
    () => subtitles.map((c) => ({ start: c.start_ms / 1000, end: c.end_ms / 1000 })),
    [subtitles]
  );

  const clearSyncInterval = useCallback(() => {
    if (syncIntervalRef.current !== null) {
      window.clearInterval(syncIntervalRef.current);
      syncIntervalRef.current = null;
    }
  }, []);

  const persistProgressThrottled = useCallback(
    (posMs: number, force = false) => {
      const now = Date.now();
      if (!force && now - lastProgressSavedAtRef.current < 10_000) return;
      lastProgressSavedAtRef.current = now;
      void saveVideoProgress({
        user,
        videoId: video.id,
        positionMs: Math.max(0, Math.round(posMs)),
      });
    },
    [user, video.id]
  );

  const applyTimeSeconds = useCallback(
    (timeSec: number) => {
      const safeSec = Math.max(0, timeSec);
      const nextMs = Math.round(safeSec * 1000);
      currentTimeMsRef.current = nextMs;
      setCurrentTimeMs(nextMs);

      if (isLoopingRef.current && lockedCueIndexRef.current >= 0) {
        const locked = lineRanges[lockedCueIndexRef.current];
        if (locked && safeSec >= locked.end - 0.05) {
          if (ytPlayerRef.current) {
            ytPlayerRef.current.seekTo(locked.start, true);
          } else if (videoElementRef.current) {
            videoElementRef.current.currentTime = locked.start;
          }
          return;
        }
      }

      const idx = findActiveLineIndex(lineRanges, safeSec);
      if (idx !== activeCueIndexRef.current) {
        activeCueIndexRef.current = idx;
        setActiveCueIndex(idx);
      }

      onTimeUpdate?.(nextMs);
      persistProgressThrottled(nextMs, false);
    },
    [lineRanges, onTimeUpdate, persistProgressThrottled]
  );

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTimeMs(0);
    currentTimeMsRef.current = 0;
    const initialIdx = subtitles.length > 0 ? 0 : -1;
    activeCueIndexRef.current = initialIdx;
    lockedCueIndexRef.current = -1;
    setActiveCueIndex(initialIdx);
    clearSyncInterval();
  }, [video.id, subtitles.length, clearSyncInterval]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    clearSyncInterval();
    if (videoElementRef.current) {
      videoElementRef.current.pause();
    } else if (ytPlayerRef.current) {
      ytPlayerRef.current.pauseVideo();
    } else if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
        '*'
      );
    }
    persistProgressThrottled(currentTimeMsRef.current, true);
  }, [clearSyncInterval, persistProgressThrottled]);

  const startSyncInterval = useCallback(() => {
    clearSyncInterval();
    syncIntervalRef.current = window.setInterval(() => {
      if (videoElementRef.current) {
        applyTimeSeconds(videoElementRef.current.currentTime);
      } else if (ytPlayerRef.current) {
        try {
          applyTimeSeconds(ytPlayerRef.current.getCurrentTime());
        } catch {
          // player not ready
        }
      }
    }, 100);
  }, [clearSyncInterval, applyTimeSeconds]);

  const play = useCallback(() => {
    setIsPlaying(true);
    setHoverPaused(false);
    if (videoElementRef.current) {
      void videoElementRef.current.play().catch(() => {});
      startSyncInterval();
    } else if (ytPlayerRef.current) {
      ytPlayerRef.current.playVideo();
      startSyncInterval();
    } else if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
        '*'
      );
    }
  }, [startSyncInterval]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const seekToMs = useCallback(
    (targetMs: number) => {
      const clamped = Math.max(0, Math.min(totalDurationMs, targetMs));
      const sec = clamped / 1000;
      currentTimeMsRef.current = clamped;
      setCurrentTimeMs(clamped);
      const cueIdx = findActiveLineIndex(lineRanges, sec);
      if (cueIdx !== activeCueIndexRef.current) {
        activeCueIndexRef.current = cueIdx;
        setActiveCueIndex(cueIdx);
      }
      if (isLoopingRef.current && cueIdx >= 0) {
        lockedCueIndexRef.current = cueIdx;
      }

      if (videoElementRef.current) {
        videoElementRef.current.currentTime = sec;
      } else if (ytPlayerRef.current) {
        ytPlayerRef.current.seekTo(sec, true);
      } else if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'seekTo', args: [sec, true] }),
          '*'
        );
      }
      onTimeUpdate?.(clamped);
    },
    [totalDurationMs, lineRanges, onTimeUpdate]
  );

  const setPlaybackSpeed = useCallback((speed: number) => {
    setPlaybackSpeedState(speed);
    if (videoElementRef.current) {
      videoElementRef.current.playbackRate = speed;
    } else if (ytPlayerRef.current) {
      ytPlayerRef.current.setPlaybackRate(speed);
    } else if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'setPlaybackRate', args: [speed] }),
        '*'
      );
    }
  }, []);

  const jumpToCue = useCallback(
    (index: number) => {
      if (subtitles.length === 0) return;
      const safeIdx = Math.max(0, Math.min(subtitles.length - 1, index));
      const targetCue = subtitles[safeIdx];
      if (targetCue) {
        activeCueIndexRef.current = safeIdx;
        setActiveCueIndex(safeIdx);
        if (isLoopingRef.current) {
          lockedCueIndexRef.current = safeIdx;
        }
        seekToMs(targetCue.start_ms);
      }
    },
    [subtitles, seekToMs]
  );

  const prevCue = useCallback(() => {
    if (activeCueIndex > 0) {
      jumpToCue(activeCueIndex - 1);
    } else if (subtitles.length > 0) {
      jumpToCue(0);
    }
  }, [activeCueIndex, jumpToCue, subtitles.length]);

  const nextCue = useCallback(() => {
    if (activeCueIndex < subtitles.length - 1) {
      jumpToCue(activeCueIndex + 1);
    }
  }, [activeCueIndex, jumpToCue, subtitles.length]);

  const replayCurrentCue = useCallback(() => {
    if (activeCueIndex >= 0 && subtitles[activeCueIndex]) {
      jumpToCue(activeCueIndex);
      play();
    }
  }, [activeCueIndex, subtitles, jumpToCue, play]);

  const handleSubtitleMouseEnter = useCallback(() => {
    if (isPlaying) {
      pause();
      setHoverPaused(true);
    }
  }, [isPlaying, pause]);

  const handleSubtitleMouseLeave = useCallback(
    (pinnedPopover = false) => {
      if (hoverPaused && !pinnedPopover) {
        if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
        resumeTimeoutRef.current = window.setTimeout(() => {
          play();
        }, 300);
      }
    },
    [hoverPaused, play]
  );

  // Initialize official YouTube IFrame Player API once per video
  useEffect(() => {
    if (video.source_type !== 'youtube' || typeof window === 'undefined') return;
    let cancelled = false;

    loadYouTubeIframeApi().then(() => {
      if (cancelled || !ytContainerRef.current) return;
      const win = window as YouTubeWindow;
      if (!win.YT?.Player) return;

      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
        ytPlayerRef.current = null;
      }

      ytPlayerRef.current = new win.YT.Player(ytContainerRef.current, {
        videoId: video.external_video_id,
        host: 'https://www.youtube-nocookie.com',
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onStateChange: (event: { data: number }) => {
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED, 3 = BUFFERING
            if (event.data === 1) {
              setIsPlaying(true);
              startSyncInterval();
            } else if (event.data === 2 || event.data === 0) {
              setIsPlaying(false);
              clearSyncInterval();
              persistProgressThrottled(currentTimeMsRef.current, true);
            } else if (event.data === 3) {
              clearSyncInterval();
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      clearSyncInterval();
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
        ytPlayerRef.current = null;
      }
    };
  }, [video.source_type, video.external_video_id, startSyncInterval, clearSyncInterval, persistProgressThrottled]);

  // Clean up timers and persist progress on unmount
  useEffect(() => {
    return () => {
      clearSyncInterval();
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
      persistProgressThrottled(currentTimeMsRef.current, true);
    };
  }, [clearSyncInterval, persistProgressThrottled]);

  return {
    videoElementRef,
    iframeRef,
    ytContainerRef,
    isPlaying,
    currentTimeMs,
    totalDurationMs,
    activeCueIndex,
    playbackSpeed,
    isLoopingCurrentCue,
    hoverPaused,
    play,
    pause,
    togglePlay,
    seekToMs,
    jumpToCue,
    prevCue,
    nextCue,
    replayCurrentCue,
    setPlaybackSpeed,
    setIsLoopingCurrentCue,
    handleSubtitleMouseEnter,
    handleSubtitleMouseLeave,
  };
}
