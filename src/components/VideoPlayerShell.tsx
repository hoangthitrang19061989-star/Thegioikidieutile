import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Music,
  Subtitles,
  Maximize2,
  Minimize2,
  SkipBack,
  SkipForward,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import type { LessonBeat } from "../data/lessons";
import type { TimelineState } from "../audio/narrationPlayer";
import { RichMathText } from "./MathText";

interface VideoPlayerShellProps {
  title: string;
  subtitleLabel: string;
  accent: "blue" | "purple";
  beats: LessonBeat[];
  timeline: TimelineState;
  onBackHome: () => void;
  children: React.ReactNode;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

export function VideoPlayerShell({
  title,
  subtitleLabel,
  accent,
  beats,
  timeline,
  onBackHome,
  children,
}: VideoPlayerShellProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in some embedded contexts
    }
  };

  // Pick distinct chapter jump markers from beats
  const chapterStarts = beats.reduce<Array<{ index: number; label: string }>>(
    (acc, beat, idx) => {
      if (idx === 0 || beat.scene !== beats[idx - 1].scene) {
        if (beat.scene !== "pause") {
          acc.push({ index: idx, label: beat.chapterLabel });
        }
      }
      return acc;
    },
    []
  );

  const isBlue = accent === "blue";
  const progressBarColor = isBlue ? "bg-blue-600" : "bg-purple-600";
  const primaryBtnClass = isBlue
    ? "bg-blue-600 hover:bg-blue-700 text-white btn-tactile-blue"
    : "bg-purple-600 hover:bg-purple-700 text-white btn-tactile-purple";
  const activeChapterClass = isBlue
    ? "bg-blue-600 text-white border-blue-700"
    : "bg-purple-600 text-white border-purple-700";

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5">
      {/* Top breadcrumb bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <button
          onClick={() => {
            timeline.pause();
            onBackHome();
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại trang chủ
        </button>

        <div className="text-right">
          <p className="text-xs font-medium text-slate-500">{subtitleLabel}</p>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
            {title}
          </h1>
        </div>
      </div>

      {/* Main theater shell */}
      <div
        ref={containerRef}
        className={`bg-white border border-slate-200 card-3d overflow-hidden flex flex-col ${
          isFullscreen ? "rounded-none h-screen justify-between bg-slate-950 border-none" : "rounded-2xl"
        }`}
      >
        {/* 16:9 Animated Stage */}
        <div
          className={`relative w-full aspect-video select-none overflow-hidden ${
            isFullscreen ? "flex-1 max-h-[calc(100vh-180px)] mx-auto" : ""
          } ${timeline.isPlaying ? "" : "paused-anim"}`}
        >
          {children}

          {/* Big centered Play overlay before video begins */}
          {!timeline.isPlaying && timeline.beatIndex === 0 && timeline.beatProgress === 0 && !timeline.isCompleted && (
            <div className="absolute inset-0 bg-slate-950/28 flex flex-col items-center justify-center p-4 backdrop-blur-[1px]">
              <button
                onClick={timeline.play}
                className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-lg font-bold cursor-pointer ${primaryBtnClass}`}
              >
                <Play className="w-6 h-6 fill-current" />
                Phát video bài học
              </button>
              <p className="mt-3 text-sm font-medium text-white drop-shadow">
                Có thuyết minh tiếng Việt, phụ đề đồng bộ và nhạc nền nhẹ nhàng
              </p>
            </div>
          )}

          {/* Subtle loading indicator while synthesizing the very first uncached audio beat */}
          {timeline.isLoadingAudio && (
            <div className="absolute top-3 right-3 bg-slate-900/75 text-white px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Đang chuẩn bị giọng đọc...
            </div>
          )}
        </div>

        {/* Dedicated subtitle strip placed BELOW the stage so it NEVER obscures characters or numbers */}
        {timeline.subtitlesEnabled && (
          <div
            className={`px-5 py-3 border-t min-h-[58px] flex items-center justify-center text-center transition-colors ${
              isFullscreen
                ? "bg-slate-900 border-slate-800 text-white"
                : "bg-slate-900 border-slate-800 text-white"
            }`}
          >
            <p className="text-sm sm:text-base font-medium leading-snug max-w-4xl tracking-wide">
              <RichMathText text={timeline.currentBeat.subtitle} />
            </p>
          </div>
        )}

        {/* Controls Panel */}
        <div
          className={`px-4 sm:px-5 pt-3 pb-4 border-t ${
            isFullscreen ? "bg-slate-950 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800"
          }`}
        >
          {/* Scrubber Timeline */}
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-semibold tabular-nums opacity-75 w-10">
              {formatTime(timeline.elapsedSec)}
            </span>
            <div className="flex-1 flex items-center gap-1">
              {beats.map((b, i) => {
                const fill =
                  i < timeline.beatIndex
                    ? 100
                    : i === timeline.beatIndex
                    ? Math.round(timeline.beatProgress * 100)
                    : 0;
                return (
                  <button
                    key={b.id}
                    type="button"
                    title={b.chapterLabel}
                    onClick={() => timeline.jumpToBeat(i, true)}
                    className={`relative h-2.5 flex-1 rounded-full overflow-hidden cursor-pointer transition-transform hover:scale-y-125 ${
                      isFullscreen ? "bg-slate-800" : "bg-slate-200"
                    }`}
                  >
                    <div
                      className={`h-full transition-[width] duration-75 ${progressBarColor}`}
                      style={{ width: `${fill}%` }}
                    />
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums opacity-75 w-10 text-right">
              {formatTime(timeline.totalDurationSec)}
            </span>
          </div>

          {/* Buttons Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={timeline.togglePlay}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${primaryBtnClass}`}
                aria-label={timeline.isPlaying ? "Tạm dừng" : "Phát"}
              >
                {timeline.isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    Tạm dừng
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    {timeline.isCompleted ? "Xem lại" : "Phát"}
                  </>
                )}
              </button>

              <button
                onClick={timeline.replay}
                title="Phát lại từ đầu"
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                  isFullscreen
                    ? "border-slate-700 hover:bg-slate-800 text-slate-200"
                    : "border-slate-200 hover:bg-slate-100 text-slate-700"
                }`}
                aria-label="Phát lại"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={timeline.prevBeat}
                disabled={timeline.beatIndex === 0}
                title="Đoạn trước"
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                  isFullscreen
                    ? "border-slate-700 hover:bg-slate-800 text-slate-200"
                    : "border-slate-200 hover:bg-slate-100 text-slate-700"
                }`}
                aria-label="Đoạn trước"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                onClick={timeline.nextBeat}
                disabled={timeline.beatIndex >= beats.length - 1}
                title="Đoạn tiếp theo"
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                  isFullscreen
                    ? "border-slate-700 hover:bg-slate-800 text-slate-200"
                    : "border-slate-200 hover:bg-slate-100 text-slate-700"
                }`}
                aria-label="Đoạn tiếp theo"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {/* Volume Control */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => timeline.setVolume(timeline.volume > 0 ? 0 : 0.9)}
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    isFullscreen ? "hover:bg-slate-800" : "hover:bg-slate-100"
                  }`}
                  aria-label="Bật tắt âm thanh"
                >
                  {timeline.volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-rose-500" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={timeline.volume}
                  onChange={(e) => timeline.setVolume(Number(e.target.value))}
                  aria-label="Điều chỉnh âm lượng"
                  className={`studio-slider w-20 sm:w-24 ${isBlue ? "" : "purple-thumb"}`}
                />
              </div>

              {/* Background music toggle */}
              <button
                onClick={timeline.toggleBgm}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  timeline.bgmEnabled
                    ? isBlue
                      ? "bg-blue-50 text-blue-700 border-blue-200"
                      : "bg-purple-50 text-purple-700 border-purple-200"
                    : isFullscreen
                    ? "bg-slate-900 text-slate-400 border-slate-700"
                    : "bg-slate-50 text-slate-500 border-slate-200"
                }`}
              >
                <Music className="w-3.5 h-3.5" />
                Nhạc nền: {timeline.bgmEnabled ? "Bật" : "Tắt"}
              </button>

              {/* Subtitle toggle */}
              <button
                onClick={timeline.toggleSubtitles}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  timeline.subtitlesEnabled
                    ? isBlue
                      ? "bg-blue-50 text-blue-700 border-blue-200"
                      : "bg-purple-50 text-purple-700 border-purple-200"
                    : isFullscreen
                    ? "bg-slate-900 text-slate-400 border-slate-700"
                    : "bg-slate-50 text-slate-500 border-slate-200"
                }`}
              >
                <Subtitles className="w-3.5 h-3.5" />
                Phụ đề: {timeline.subtitlesEnabled ? "Bật" : "Tắt"}
              </button>

              {/* Fullscreen */}
              <button
                onClick={toggleFullscreen}
                title={isFullscreen ? "Thoát toàn màn hình" : "Xem toàn màn hình"}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  isFullscreen
                    ? "border-slate-700 hover:bg-slate-800 text-slate-200"
                    : "border-slate-200 hover:bg-slate-100 text-slate-700"
                }`}
                aria-label="Toàn màn hình"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Quick Scene Jump Bar */}
          {!isFullscreen && (
            <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-slate-400 mr-1">Chuyển nhanh:</span>
              {chapterStarts.map((ch) => {
                const isActive = timeline.currentBeat.chapterLabel === ch.label;
                return (
                  <button
                    key={ch.index}
                    onClick={() => timeline.jumpToBeat(ch.index, true)}
                    className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? activeChapterClass
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {ch.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
