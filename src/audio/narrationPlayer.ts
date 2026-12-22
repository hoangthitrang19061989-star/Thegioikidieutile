import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { LessonBeat } from "../data/lessons";
import { BgmEngine } from "./bgmEngine";

export type AudioMode = "gemini-tts" | "browser-speech" | "visual";

const DEFAULT_VOICE = "Kore";
const blobUrlCache = new Map<string, string>();
const fetchPromises = new Map<string, Promise<string>>();

async function fetchTtsAudioUrl(beat: LessonBeat, voice = DEFAULT_VOICE): Promise<string> {
  const cacheKey = `${voice}|${beat.id}|${beat.narration}`;
  const cached = blobUrlCache.get(cacheKey);
  if (cached) return cached;

  const existing = fetchPromises.get(cacheKey);
  if (existing) return existing;

  const promise = (async () => {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: beat.narration,
        voice,
        style: beat.style,
      }),
    });
    if (!res.ok) {
      throw new Error(`TTS HTTP ${res.status}`);
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    blobUrlCache.set(cacheKey, url);
    return url;
  })();

  fetchPromises.set(cacheKey, promise);
  try {
    return await promise;
  } finally {
    fetchPromises.delete(cacheKey);
  }
}

function getVietnameseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith("vi")) ||
    voices.find((v) => v.name.toLowerCase().includes("vietnam")) ||
    null
  );
}

export interface TimelineState {
  beatIndex: number;
  currentBeat: LessonBeat;
  beatProgress: number;
  totalProgress: number;
  elapsedSec: number;
  totalDurationSec: number;
  isPlaying: boolean;
  isLoadingAudio: boolean;
  isSpeaking: boolean;
  audioMode: AudioMode;
  volume: number;
  bgmEnabled: boolean;
  subtitlesEnabled: boolean;
  isCompleted: boolean;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  replay: () => void;
  jumpToBeat: (index: number, autoPlay?: boolean) => void;
  nextBeat: () => void;
  prevBeat: () => void;
  setVolume: (vol: number) => void;
  toggleBgm: () => void;
  toggleSubtitles: () => void;
}

export function useLessonTimeline(
  beats: LessonBeat[],
  onComplete?: () => void
): TimelineState {
  const [beatIndex, setBeatIndex] = useState(0);
  const [beatProgress, setBeatProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioMode, setAudioMode] = useState<AudioMode>("gemini-tts");
  const [volume, setVolumeState] = useState(0.9);
  const [bgmEnabled, setBgmEnabled] = useState(true);
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bgmRef = useRef<BgmEngine | null>(null);
  const rafRef = useRef<number | null>(null);
  const runTokenRef = useRef(0);
  const isPlayingRef = useRef(false);
  const beatIndexRef = useRef(0);
  const volumeRef = useRef(volume);
  const bgmEnabledRef = useRef(bgmEnabled);
  const audioModeRef = useRef<AudioMode>("gemini-tts");
  const pausedProgressRef = useRef(0);
  const actualDurationsRef = useRef<Record<string, number>>({});
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  isPlayingRef.current = isPlaying;
  beatIndexRef.current = beatIndex;
  volumeRef.current = volume;
  bgmEnabledRef.current = bgmEnabled;
  audioModeRef.current = audioMode;

  const totalDurationSec = useMemo(() => {
    return beats.reduce((sum, b) => sum + (actualDurationsRef.current[b.id] ?? b.durationSec), 0);
  }, [beats, beatIndex]);

  const elapsedSec = useMemo(() => {
    let acc = 0;
    for (let i = 0; i < beatIndex; i++) {
      acc += actualDurationsRef.current[beats[i].id] ?? beats[i].durationSec;
    }
    const currDur = actualDurationsRef.current[beats[beatIndex].id] ?? beats[beatIndex].durationSec;
    return acc + beatProgress * currDur;
  }, [beats, beatIndex, beatProgress]);

  const totalProgress = totalDurationSec > 0 ? Math.min(1, elapsedSec / totalDurationSec) : 0;

  const clearTimersAndSpeech = useCallback(() => {
    runTokenRef.current += 1;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsLoadingAudio(false);
    setIsSpeaking(false);
  }, []);

  // Initialize BGM once
  useEffect(() => {
    const engine = new BgmEngine();
    engine.setVolume(volumeRef.current);
    bgmRef.current = engine;
    return () => {
      clearTimersAndSpeech();
      engine.dispose();
      bgmRef.current = null;
    };
  }, [clearTimersAndSpeech]);

  // Keep BGM synced with play/mute/volume/speaking state
  useEffect(() => {
    const engine = bgmRef.current;
    if (!engine) return;
    engine.setVolume(volume);
    engine.setDucked(isSpeaking);
    if (isPlaying && bgmEnabled && !isCompleted) {
      engine.start();
    } else {
      engine.stop();
    }
  }, [isPlaying, bgmEnabled, volume, isSpeaking, isCompleted]);

  // Prefetch next narration beat silently for seamless transitions
  const prefetchUpcoming = useCallback(
    (fromIndex: number) => {
      if (audioModeRef.current !== "gemini-tts") return;
      const next = beats[fromIndex + 1];
      if (next && !next.isSilentPause && next.narration.trim()) {
        void fetchTtsAudioUrl(next).catch(() => {
          // Will fall back gracefully when that beat actually plays
        });
      }
    },
    [beats]
  );

  const startBeatRef = useRef<(idx: number, resumeRatio?: number) => void>(() => {});

  const advanceOrFinish = useCallback(
    (completedIdx: number) => {
      if (completedIdx + 1 < beats.length) {
        pausedProgressRef.current = 0;
        setBeatIndex(completedIdx + 1);
        setBeatProgress(0);
        startBeatRef.current(completedIdx + 1, 0);
      } else {
        setBeatProgress(1);
        setIsPlaying(false);
        setIsSpeaking(false);
        setIsCompleted(true);
        bgmRef.current?.stop();
        onCompleteRef.current?.();
      }
    },
    [beats.length]
  );

  const runVisualTimer = useCallback(
    (idx: number, durationSec: number, token: number, startRatio = 0, speakFlag = false) => {
      setIsSpeaking(speakFlag);
      const startTime = performance.now() - startRatio * durationSec * 1000;
      const tick = (now: number) => {
        if (runTokenRef.current !== token || !isPlayingRef.current) return;
        const ratio = Math.min(1, (now - startTime) / (durationSec * 1000));
        setBeatProgress(ratio);
        pausedProgressRef.current = ratio;
        if (ratio >= 1) {
          setIsSpeaking(false);
          advanceOrFinish(idx);
          return;
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [advanceOrFinish]
  );

  const runBrowserSpeech = useCallback(
    (beat: LessonBeat, idx: number, token: number, startRatio: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setAudioMode("visual");
        runVisualTimer(idx, beat.durationSec, token, startRatio, false);
        return;
      }

      setAudioMode("browser-speech");
      const utter = new SpeechSynthesisUtterance(beat.narration);
      const viVoice = getVietnameseVoice();
      if (viVoice) utter.voice = viVoice;
      utter.lang = "vi-VN";
      utter.rate = 0.96;
      utter.pitch = 1.04;
      utter.volume = Math.max(0, Math.min(1, volumeRef.current));

      let finished = false;
      const estSec = Math.max(beat.durationSec, beat.narration.length / 13);
      const startTime = performance.now() - startRatio * estSec * 1000;

      const tick = (now: number) => {
        if (runTokenRef.current !== token || !isPlayingRef.current || finished) return;
        const ratio = Math.min(0.98, (now - startTime) / (estSec * 1000));
        setBeatProgress(ratio);
        pausedProgressRef.current = ratio;
        rafRef.current = requestAnimationFrame(tick);
      };

      utter.onstart = () => {
        if (runTokenRef.current !== token) return;
        setIsSpeaking(true);
        rafRef.current = requestAnimationFrame(tick);
      };
      utter.onend = () => {
        if (runTokenRef.current !== token || finished) return;
        finished = true;
        setIsSpeaking(false);
        setBeatProgress(1);
        advanceOrFinish(idx);
      };
      utter.onerror = () => {
        if (runTokenRef.current !== token || finished) return;
        finished = true;
        setIsSpeaking(false);
        runVisualTimer(idx, beat.durationSec, token, startRatio, false);
      };

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    },
    [advanceOrFinish, runVisualTimer]
  );

  const startBeat = useCallback(
    async (idx: number, resumeRatio = 0) => {
      clearTimersAndSpeech();
      const token = runTokenRef.current;
      const beat = beats[idx];
      if (!beat) return;

      setBeatIndex(idx);
      setIsCompleted(false);
      setBeatProgress(resumeRatio);
      pausedProgressRef.current = resumeRatio;

      // Interactive question wait beat (holds until student answers or skips)
      if (beat.waitForUser) {
        prefetchUpcoming(idx);
        setIsSpeaking(false);
        setIsPlaying(false);
        isPlayingRef.current = false;
        setBeatProgress(0);
        pausedProgressRef.current = 0;
        return;
      }

      // Silent pause beat (e.g. countdown)
      if (beat.isSilentPause || !beat.narration.trim()) {
        prefetchUpcoming(idx);
        runVisualTimer(idx, beat.durationSec, token, resumeRatio, false);
        return;
      }

      if (audioModeRef.current === "gemini-tts") {
        setIsLoadingAudio(true);
        try {
          const url = await fetchTtsAudioUrl(beat);
          if (runTokenRef.current !== token || !isPlayingRef.current) return;

          setIsLoadingAudio(false);
          if (!audioRef.current) {
            audioRef.current = new Audio();
          }
          const audio = audioRef.current;
          audio.src = url;
          audio.volume = Math.max(0, Math.min(1, volumeRef.current));

          await new Promise<void>((resolve, reject) => {
            audio.onloadedmetadata = () => {
              if (runTokenRef.current !== token) return;
              if (Number.isFinite(audio.duration) && audio.duration > 0.2) {
                actualDurationsRef.current[beat.id] = audio.duration;
                if (resumeRatio > 0 && resumeRatio < 0.98) {
                  audio.currentTime = audio.duration * resumeRatio;
                }
              }
              resolve();
            };
            audio.onerror = () => reject(new Error("Audio decode failed"));
            audio.load();
          });

          if (runTokenRef.current !== token || !isPlayingRef.current) return;

          audio.onended = () => {
            if (runTokenRef.current !== token) return;
            setIsSpeaking(false);
            setBeatProgress(1);
            advanceOrFinish(idx);
          };

          const trackProgress = () => {
            if (runTokenRef.current !== token || !isPlayingRef.current) return;
            if (audio.duration > 0) {
              const ratio = Math.min(1, audio.currentTime / audio.duration);
              setBeatProgress(ratio);
              pausedProgressRef.current = ratio;
            }
            if (!audio.ended && !audio.paused) {
              rafRef.current = requestAnimationFrame(trackProgress);
            }
          };

          await audio.play();
          setIsSpeaking(true);
          prefetchUpcoming(idx);
          rafRef.current = requestAnimationFrame(trackProgress);
          return;
        } catch {
          if (runTokenRef.current !== token || !isPlayingRef.current) return;
          setIsLoadingAudio(false);
          // Graceful fallback to browser speech synthesis (Vietnamese)
          runBrowserSpeech(beat, idx, token, resumeRatio);
          return;
        }
      }

      if (audioModeRef.current === "browser-speech") {
        runBrowserSpeech(beat, idx, token, resumeRatio);
      } else {
        runVisualTimer(idx, beat.durationSec, token, resumeRatio, false);
      }
    },
    [beats, clearTimersAndSpeech, prefetchUpcoming, advanceOrFinish, runVisualTimer, runBrowserSpeech]
  );

  startBeatRef.current = (idx: number, resumeRatio = 0) => {
    void startBeat(idx, resumeRatio);
  };

  const play = useCallback(() => {
    const cur = beats[beatIndexRef.current];
    if (!isCompleted && cur?.waitForUser && beatIndexRef.current + 1 < beats.length) {
      const nextIdx = beatIndexRef.current + 1;
      pausedProgressRef.current = 0;
      setBeatIndex(nextIdx);
      setBeatProgress(0);
      setIsPlaying(true);
      isPlayingRef.current = true;
      void startBeat(nextIdx, 0);
      return;
    }
    const startIdx = isCompleted ? 0 : beatIndexRef.current;
    const resumeRatio = isCompleted ? 0 : pausedProgressRef.current >= 0.98 ? 0 : pausedProgressRef.current;
    setIsPlaying(true);
    isPlayingRef.current = true;
    setIsCompleted(false);
    void startBeat(startIdx, resumeRatio);
  }, [beats, isCompleted, startBeat]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    isPlayingRef.current = false;
    clearTimersAndSpeech();
  }, [clearTimersAndSpeech]);

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      pause();
    } else {
      play();
    }
  }, [play, pause]);

  const replay = useCallback(() => {
    pausedProgressRef.current = 0;
    setIsCompleted(false);
    setBeatIndex(0);
    setBeatProgress(0);
    setIsPlaying(true);
    isPlayingRef.current = true;
    void startBeat(0, 0);
  }, [startBeat]);

  const jumpToBeat = useCallback(
    (index: number, autoPlay = true) => {
      const clamped = Math.max(0, Math.min(beats.length - 1, index));
      pausedProgressRef.current = 0;
      setIsCompleted(false);
      setBeatIndex(clamped);
      setBeatProgress(0);
      if (autoPlay || isPlayingRef.current) {
        setIsPlaying(true);
        isPlayingRef.current = true;
        void startBeat(clamped, 0);
      } else {
        clearTimersAndSpeech();
      }
    },
    [beats.length, startBeat, clearTimersAndSpeech]
  );

  const nextBeat = useCallback(() => {
    if (beatIndexRef.current + 1 < beats.length) {
      jumpToBeat(beatIndexRef.current + 1, isPlayingRef.current);
    }
  }, [beats.length, jumpToBeat]);

  const prevBeat = useCallback(() => {
    if (beatIndexRef.current > 0) {
      jumpToBeat(beatIndexRef.current - 1, isPlayingRef.current);
    }
  }, [jumpToBeat]);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    volumeRef.current = clamped;
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    bgmRef.current?.setVolume(clamped);
  }, []);

  const toggleBgm = useCallback(() => {
    setBgmEnabled((prev) => !prev);
  }, []);

  const toggleSubtitles = useCallback(() => {
    setSubtitlesEnabled((prev) => !prev);
  }, []);

  // Pre-warm first narration clip when component mounts so first Play feels snappy
  useEffect(() => {
    if (beats[0] && !beats[0].isSilentPause && beats[0].narration.trim()) {
      void fetchTtsAudioUrl(beats[0]).catch(() => {
        // Fallback will handle playback seamlessly
      });
    }
  }, [beats]);

  return {
    beatIndex,
    currentBeat: beats[beatIndex],
    beatProgress,
    totalProgress,
    elapsedSec,
    totalDurationSec,
    isPlaying,
    isLoadingAudio,
    isSpeaking,
    audioMode,
    volume,
    bgmEnabled,
    subtitlesEnabled,
    isCompleted,
    play,
    pause,
    togglePlay,
    replay,
    jumpToBeat,
    nextBeat,
    prevBeat,
    setVolume,
    toggleBgm,
    toggleSubtitles,
  };
}
