import { useEffect, useRef, useState } from 'react';
import {
  speakChinese,
  setActiveAudioPlaybackRate,
  getTtsFunctionalSettings,
  setTtsFunctionalSettings,
} from '../../../utils/audio';
import {
  unlockMobileAudio,
  preloadAudioUrl,
  playCdnAudioUrl,
  preloadCdnForTexts,
  stopChineseAudio,
} from '../../../services/ttsAudioService.js';
import { getAudioPlayLimit } from '../../../services/hskService';

export function useHskAudioController({ exam, currentIdx, examMode }) {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioPlayCounts, setAudioPlayCounts] = useState({});
  const [audioNotice, setAudioNotice] = useState(null);
  const [listeningRate, setListeningRate] = useState(() => getTtsFunctionalSettings().rate || 1.0);
  const [listeningVoice, setListeningVoice] = useState(() => {
    const v = getTtsFunctionalSettings().voice;
    return v === 'male' || v === 'male_standard' || v === 'zh-CN-YunxiNeural' ? 'male' : 'female';
  });
  const [audioFallbackActive, setAudioFallbackActive] = useState(false);

  const sharedExamAudioRef = useRef(null);

  const stopAllExamAudio = () => {
    stopChineseAudio();
    try {
      if (sharedExamAudioRef.current) {
        sharedExamAudioRef.current.pause();
        sharedExamAudioRef.current.currentTime = 0;
      }
    } catch {}
    setAudioPlaying(false);
  };

  // Layer A Lookahead: Preload strictly CDN assets for N and N+1 (never bulk `/api/audio/tts` calls)
  useEffect(() => {
    const qs = exam?.questions;
    if (!Array.isArray(qs) || qs.length === 0) return;
    const windowQuestions = [qs[currentIdx], qs[currentIdx + 1]].filter(Boolean);

    const cdnUrls = windowQuestions
      .map((item) => (typeof item.audio_url === 'string' ? item.audio_url.trim() : ''))
      .filter((url) => url.length > 5);
    for (const url of cdnUrls) {
      void preloadAudioUrl(url);
    }

    const cdnFallbackTexts = windowQuestions
      .filter((item) => item.part_type === 'listening' && !(item.audio_url && item.audio_url.trim().length > 5))
      .map((item) => item.audio_script || item.prompt)
      .filter(Boolean);
    if (cdnFallbackTexts.length > 0) {
      void preloadCdnForTexts(cdnFallbackTexts, { concurrency: 2, voice: listeningVoice });
    }
  }, [exam, currentIdx, listeningVoice]);

  useEffect(() => {
    return () => {
      stopAllExamAudio();
    };
  }, []);

  const handleChangeListeningRate = (spd) => {
    setListeningRate(spd);
    setTtsFunctionalSettings({ rate: spd });
    setActiveAudioPlaybackRate(spd);
    if (sharedExamAudioRef.current) {
      sharedExamAudioRef.current.preservesPitch = true;
      sharedExamAudioRef.current.webkitPreservesPitch = true;
      sharedExamAudioRef.current.playbackRate = spd;
    }
  };

  const handleChangeListeningVoice = (voiceProfile) => {
    setListeningVoice(voiceProfile);
    setTtsFunctionalSettings({ voice: voiceProfile });
  };

  // Layer B Prefetch on pointerdown / mouseenter (zero `/api/audio/tts` spend)
  const handlePrefetchQuestionAudio = (q) => {
    if (!q) return;
    if (q.audio_url && q.audio_url.trim().length > 5) {
      void preloadAudioUrl(q.audio_url);
    } else if (q.part_type === 'listening') {
      const candidateText = q.audio_script || q.prompt;
      if (candidateText) {
        void preloadCdnForTexts([candidateText], { voice: listeningVoice });
      }
    }
  };

  const handlePlayAudio = (q) => {
    unlockMobileAudio();

    const maxPlays = getAudioPlayLimit(exam?.level, examMode);
    const currentPlays = audioPlayCounts[q.id] || 0;

    if (examMode === 'simulation' && currentPlays >= maxPlays) {
      setAudioNotice(`Đã đạt giới hạn số lần nghe theo quy chế (${maxPlays} lần). Trong phòng thi không thể phát lại.`);
      setTimeout(() => setAudioNotice(null), 4000);
      return;
    }

    setAudioPlaying(true);
    setAudioFallbackActive(false);
    setAudioPlayCounts((prev) => ({
      ...prev,
      [q.id]: (prev[q.id] || 0) + 1,
    }));

    const fallbackText = q.audio_script || q.prompt;
    const playFallbackSpeech = () => {
      speakChinese(fallbackText, {
        rate: listeningRate,
        voice: listeningVoice,
        onPlaybackMode: (mode) => setAudioFallbackActive(mode === 'device'),
        onEnd: () => setAudioPlaying(false),
        onError: () => setAudioPlaying(false),
      });
    };

    if (q.audio_url && q.audio_url.trim().length > 5) {
      void playCdnAudioUrl(q.audio_url, {
        rate: listeningRate,
        onEnd: () => setAudioPlaying(false),
        onError: playFallbackSpeech,
      });
    } else {
      playFallbackSpeech();
    }
  };

  return {
    audioPlaying,
    audioPlayCounts,
    audioNotice,
    listeningRate,
    listeningVoice,
    audioFallbackActive,
    sharedExamAudioRef,
    stopAllExamAudio,
    handleChangeListeningRate,
    handleChangeListeningVoice,
    handlePrefetchQuestionAudio,
    handlePlayAudio,
  };
}
