import React from "react";
import { ArrowUp, RotateCcw, Sparkles, Clock, ListChecks } from "lucide-react";
import { DIRECT_DATA, DIRECT_POST_QUIZ, DIRECT_VIDEO_BEATS } from "../data/lessons";
import { useLessonTimeline } from "../audio/narrationPlayer";
import { VideoPlayerShell } from "./VideoPlayerShell";
import { NarratorMascot, RedCartoonCar } from "./CartoonCharacters";
import { FormulaDirect, MathFormula, MathFraction } from "./MathText";
import { VideoQuestionInput, normalizeVietnameseAnswer } from "./VideoQuestionInput";
import { PostVideoQuiz } from "./PostVideoQuiz";

function checkDirectQuestionAnswer(raw: string): boolean {
  const s = normalizeVietnameseAnswer(raw);
  if (!s) return false;
  if (s === "5" || s === "5 lan" || s === "nam lan" || s === "x5" || s === "300" || s === "300 km" || s === "300km") {
    return true;
  }
  const hasFive = s.includes("5") || s.includes("nam");
  if ((s.includes("tang") || s.includes("gap")) && hasFive) return true;
  return false;
}

interface VideoDirectProps {
  onBackHome: () => void;
  onGoToVideo2: () => void;
  onMarkWatched: () => void;
}

export function VideoDirectProportion({
  onBackHome,
  onGoToVideo2,
  onMarkWatched,
}: VideoDirectProps) {
  const timeline = useLessonTimeline(DIRECT_VIDEO_BEATS, onMarkWatched);
  const { currentBeat, beatProgress, isSpeaking, isPlaying } = timeline;

  // Compute exact synchronized car distance (0..240 km) and clock time (0..4 h)
  let hoursValue = 0;
  let kmValue = 0;
  let visibleMarkersCount = 0;
  let isCarMoving = false;

  if (currentBeat.scene === "intro") {
    hoursValue = 0;
    kmValue = 0;
    visibleMarkersCount = 0;
    isCarMoving = false;
  } else if (currentBeat.scene === "action") {
    const step = currentBeat.stepIndex ?? 1; // 1..4
    // Smooth constant-velocity progress matching 60 km/h (no jerky stop-start between hours)
    hoursValue = step - 1 + beatProgress;
    kmValue = hoursValue * 60;
    visibleMarkersCount = beatProgress > 0.35 ? step : step - 1;
    isCarMoving = isPlaying && beatProgress < 0.99;
  } else if (currentBeat.scene === "table" || currentBeat.scene === "question" || currentBeat.scene === "pause" || currentBeat.scene === "answer") {
    hoursValue = 4;
    kmValue = 240;
    visibleMarkersCount = 4;
    isCarMoving = false;
  } else {
    hoursValue = 4;
    kmValue = 240;
    visibleMarkersCount = 4;
    isCarMoving = isPlaying;
  }

  // Car screen x-coordinate (% of road width)
  const carLeftPercent =
    currentBeat.scene === "intro"
      ? 12
      : 6 + (Math.min(240, kmValue) / 240) * 68;

  const answerBeatIndex = DIRECT_VIDEO_BEATS.findIndex((b) => b.scene === "answer");
  const showTableX2 = currentBeat.scene === "table" && currentBeat.stepIndex === 1;
  const showTableX3 = currentBeat.scene === "table" && currentBeat.stepIndex === 2;

  const scrollToQuiz = () => {
    const el = document.getElementById("quiz-blue");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
    <VideoPlayerShell
      title="Bí mật của Đại lượng Tỉ lệ thuận"
      subtitleLabel="Video 1 · Thời gian và quãng đường (vận tốc 60 km/h)"
      accent="blue"
      beats={DIRECT_VIDEO_BEATS}
      timeline={timeline}
      onBackHome={onBackHome}
    >
      {/* Full live 2D cartoon SVG + layered scene */}
      <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-100">
        {/* Background Sky, Sun, Clouds, Mountains, Trees, Highway */}
        <svg
          viewBox="0 0 1200 675"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skyGradV1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="60%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#fef9c3" />
            </linearGradient>
            <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#93c5fd" />
            </linearGradient>
            <linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
          </defs>

          <rect width="1200" height="675" fill="url(#skyGradV1)" />

          {/* Sun with gentle rays */}
          <g transform="translate(1030, 105)">
            <circle r="76" fill="#fde047" opacity="0.28" />
            <circle r="52" fill="#facc15" />
            <circle r="40" fill="#fef08a" />
          </g>

          {/* Drifting clouds */}
          <g className="anim-cloud" opacity="0.92">
            <path d="M130 110 a28 28 0 0 1 50 -10 a34 34 0 0 1 60 8 a24 24 0 0 1 8 44 h-118 a22 22 0 0 1 0 -42z" fill="#ffffff" />
          </g>
          <g className="anim-cloud" opacity="0.88" style={{ animationDelay: "3s" }}>
            <path d="M560 82 a24 24 0 0 1 42 -8 a30 30 0 0 1 54 6 a22 22 0 0 1 6 38 h-102 a20 20 0 0 1 0 -36z" fill="#ffffff" />
          </g>
          <g className="anim-cloud" opacity="0.8" style={{ animationDelay: "5.5s" }}>
            <path d="M840 165 a20 20 0 0 1 36 -8 a26 26 0 0 1 44 6 a18 18 0 0 1 4 32 h-84 a16 16 0 0 1 0 -30z" fill="#ffffff" />
          </g>

          {/* Distant blue mountains */}
          <path d="M0 430 L170 280 L340 410 L540 245 L740 415 L960 270 L1200 400 L1200 675 L0 675 Z" fill="url(#hillFar)" opacity="0.65" />
          {/* Snow caps */}
          <polygon points="540,245 496,282 528,274 544,292 562,272 586,282" fill="#ffffff" opacity="0.8" />
          <polygon points="960,270 924,300 950,293 962,306 978,292 996,298" fill="#ffffff" opacity="0.72" />

          {/* Rolling green hills */}
          <path d="M0 445 Q240 355 510 430 T1020 420 Q1120 400 1200 425 L1200 675 L0 675 Z" fill="#86efac" />
          <path d="M0 480 Q320 420 680 475 T1200 462 L1200 675 L0 675 Z" fill="url(#hillNear)" />

          {/* Trees lining the scenic highway */}
          {[90, 235, 385, 550, 720, 885, 1060].map((tx, i) => (
            <g key={tx} transform={`translate(${tx}, ${i % 2 === 0 ? 415 : 428})`}>
              <rect x="-7" y="18" width="14" height="42" rx="4" fill="#92400e" />
              <circle cx="0" cy="4" r={i % 2 === 0 ? 32 : 26} fill={i % 2 === 0 ? "#16a34a" : "#22c55e"} />
              <circle cx="-12" cy="8" r="18" fill="#4ade80" opacity="0.55" />
            </g>
          ))}

          {/* Grass shoulder */}
          <rect x="0" y="486" width="1200" height="190" fill="#22c55e" />

          {/* Asphalt highway */}
          <rect x="0" y="512" width="1200" height="106" fill="#334155" />
          <rect x="0" y="512" width="1200" height="8" fill="#f8fafc" />
          <rect x="0" y="610" width="1200" height="8" fill="#f8fafc" />

          {/* Moving center dashed line */}
          <line
            x1="0"
            y1="565"
            x2="1200"
            y2="565"
            stroke="#fde047"
            strokeWidth="7"
            strokeDasharray="48 48"
            className={isCarMoving ? "anim-road-dash" : ""}
          />

          {/* Distance markers along the highway */}
          {[1, 2, 3, 4].map((m) => {
            const mx = 160 + m * 204;
            const reached = visibleMarkersCount >= m;
            return (
              <g key={m} transform={`translate(${mx}, 456)`}>
                <rect x="-4" y="22" width="8" height="36" fill="#64748b" />
                <rect
                  x="-34"
                  y="-6"
                  width="68"
                  height="32"
                  rx="8"
                  fill={reached ? "#2563eb" : "#e2e8f0"}
                  stroke={reached ? "#1e3a8a" : "#94a3b8"}
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="16"
                  textAnchor="middle"
                  fill={reached ? "#ffffff" : "#64748b"}
                  fontSize="16"
                  fontWeight="700"
                  fontFamily="Be Vietnam Pro, sans-serif"
                >
                  {reached ? `${m * 60}` : "?"}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Top-left live Clock & Distance HUD during intro & action */}
        {(currentBeat.scene === "intro" || currentBeat.scene === "action") && (
          <div className="absolute top-3 left-3 sm:top-5 sm:left-5 flex flex-wrap items-center gap-2.5 sm:gap-3 z-20">
            <div className="bg-white/95 border border-blue-200 rounded-2xl px-3.5 py-2 shadow-lg flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs font-semibold text-slate-500 leading-none">
                  Thời gian
                </p>
                <p className="font-mono text-base sm:text-xl font-bold text-blue-700 tabular-nums leading-tight">
                  {Math.round(hoursValue * 10) / 10} giờ
                </p>
              </div>
            </div>

            {currentBeat.scene === "action" && (
              <div className="bg-white/95 border border-orange-200 rounded-2xl px-3.5 py-2 shadow-lg flex items-center gap-2.5 anim-pop">
                <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold text-sm">
                  km
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs font-semibold text-slate-500 leading-none">
                    Quãng đường
                  </p>
                  <p className="font-mono text-base sm:text-xl font-bold text-orange-600 tabular-nums leading-tight">
                    {Math.round(kmValue)} km
                  </p>
                </div>
              </div>
            )}

            <div className="hidden sm:block bg-blue-900/90 text-white rounded-2xl px-4 py-2 shadow-lg">
              <p className="text-[10px] font-medium text-blue-200 leading-none">
                Vận tốc không đổi
              </p>
              <p className="font-mono text-base font-bold tabular-nums leading-tight">
                60 km/h
              </p>
            </div>
          </div>
        )}

        {/* Active Distance Progress Ribbon when moving (GPU scaleX, zero layout thrash) */}
        {currentBeat.scene === "action" && (
          <div className="absolute bottom-[27%] left-[8%] right-[8%] h-3 rounded-full bg-white/45 border border-white/70 overflow-hidden z-10">
            <div
              className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-orange-400 to-red-500 will-change-transform"
              style={{ transform: `scaleX(${Math.min(240, kmValue) / 240})` }}
            />
          </div>
        )}

        {/* Animated Red Cartoon Car driving smoothly along the road (GPU translate3d) */}
        {(currentBeat.scene === "intro" ||
          currentBeat.scene === "action" ||
          currentBeat.scene === "knowledge" ||
          currentBeat.scene === "outro") && (
          <div
            className={`absolute inset-x-0 bottom-[9%] z-20 pointer-events-none ${
              currentBeat.scene === "knowledge" || currentBeat.scene === "outro"
                ? "anim-car-cruise"
                : "will-change-transform"
            }`}
            style={
              currentBeat.scene === "knowledge" || currentBeat.scene === "outro"
                ? undefined
                : { transform: `translate3d(${carLeftPercent}%, 0, 0)` }
            }
          >
            <div className="w-[24%] max-w-[250px]">
              <RedCartoonCar moving={isCarMoving} className="w-full h-auto drop-shadow-lg" />
            </div>
          </div>
        )}

        {/* Narrator Mascot on Intro Scene */}
        {currentBeat.scene === "intro" && (
          <div className="absolute right-[4%] bottom-[13%] w-[20%] max-w-[190px] z-20 anim-pop">
            <div className="hidden sm:block mb-2 bg-white border-2 border-blue-200 rounded-2xl rounded-br-none px-3.5 py-2 shadow-lg text-center">
              <p className="text-xs font-bold text-blue-700">
                Xin chào các bạn!
              </p>
            </div>
            <NarratorMascot pose="wave" speaking={isSpeaking} className="w-full h-auto drop-shadow-lg" />
          </div>
        )}

        {/* SCENE 1B: ANIMATED DATA TABLE */}
        {currentBeat.scene === "table" && (
          <div className="absolute inset-0 bg-slate-900/25 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-8 z-30">
            <div className="w-full max-w-3xl bg-white/98 rounded-3xl border-2 border-blue-200 shadow-2xl p-4 sm:p-7 anim-pop">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-semibold text-blue-600">Quan sát bảng số liệu</p>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                    Thời gian và quãng đường
                  </h2>
                </div>
                {showTableX3 && (
                  <div className="bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2 text-center anim-pop">
                    <span className="text-xs sm:text-sm font-semibold text-amber-800 inline-flex items-center gap-1">
                      Tỉ số <MathFormula latex="\frac{y}{x} = 60" /> (không đổi)
                    </span>
                  </div>
                )}
              </div>

              {/* Curved multiplier callout ABOVE table */}
              <div className="h-8 flex items-center justify-center mb-1">
                {showTableX2 && (
                  <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs sm:text-sm font-bold anim-pop">
                    Thời gian: 1 giờ → 2 giờ (tăng gấp 2 lần)
                  </div>
                )}
                {showTableX3 && (
                  <div className="inline-flex items-center gap-2 bg-purple-600 text-white px-4 py-1 rounded-full text-xs sm:text-sm font-bold anim-pop">
                    Thời gian: 1 giờ → 3 giờ (tăng gấp 3 lần)
                  </div>
                )}
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-2xl border-2 border-slate-200">
                <table className="w-full text-center border-collapse">
                  <tbody>
                    <tr className="bg-blue-50">
                      <th className="py-3 sm:py-4 px-3 sm:px-4 text-left text-xs sm:text-base font-bold text-blue-900 border-b border-r border-slate-200 w-[34%]">
                        Thời gian (<span className="math-serif">x</span>, giờ)
                      </th>
                      {DIRECT_DATA.map((d) => {
                        const lit =
                          (showTableX2 && (d.time === 1 || d.time === 2)) ||
                          (showTableX3 && (d.time === 1 || d.time === 3));
                        return (
                          <td
                            key={d.time}
                            className={`py-3 sm:py-4 px-2 font-mono text-base sm:text-2xl font-bold border-b border-r last:border-r-0 border-slate-200 tabular-nums transition-all duration-300 ${
                              lit
                                ? showTableX2
                                  ? "bg-blue-600 text-white scale-105"
                                  : "bg-purple-600 text-white scale-105"
                                : "text-slate-700"
                            }`}
                          >
                            {d.time}
                          </td>
                        );
                      })}
                    </tr>
                    <tr className="bg-orange-50/70">
                      <th className="py-3 sm:py-4 px-3 sm:px-4 text-left text-xs sm:text-base font-bold text-orange-900 border-r border-slate-200">
                        Quãng đường (<span className="math-serif">y</span>, km)
                      </th>
                      {DIRECT_DATA.map((d) => {
                        const lit =
                          (showTableX2 && (d.time === 1 || d.time === 2)) ||
                          (showTableX3 && (d.time === 1 || d.time === 3));
                        return (
                          <td
                            key={d.distance}
                            className={`py-3 sm:py-4 px-2 font-mono text-base sm:text-2xl font-bold border-r last:border-r-0 border-slate-200 tabular-nums transition-all duration-300 ${
                              lit
                                ? "bg-orange-500 text-white scale-105"
                                : "text-slate-700"
                            }`}
                          >
                            {d.distance}
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Curved multiplier callout BELOW table */}
              <div className="h-9 flex items-center justify-center mt-3">
                {showTableX2 && (
                  <div className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold anim-pop">
                    Quãng đường: 60 km → 120 km (cũng tăng gấp 2 lần!)
                  </div>
                )}
                {showTableX3 && (
                  <div className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold anim-pop">
                    Quãng đường: 60 km → 180 km (cũng tăng gấp 3 lần!)
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SCENE 2: DISCOVERY QUESTION, 3s PAUSE & ANSWER */}
        {(currentBeat.scene === "question" ||
          currentBeat.scene === "pause" ||
          currentBeat.scene === "answer") && (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/85 via-indigo-900/85 to-blue-800/85 flex items-center justify-center p-4 sm:p-8 z-30">
            {/* Celebratory confetti on Answer */}
            {currentBeat.scene === "answer" &&
              Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute top-0 w-3 h-3 rounded-sm anim-confetti pointer-events-none"
                  style={{
                    left: `${6 + ((i * 5.2) % 88)}%`,
                    backgroundColor: ["#facc15", "#fb923c", "#38bdf8", "#4ade80", "#f472b6"][i % 5],
                    animationDelay: `${(i % 5) * 0.14}s`,
                  }}
                />
              ))}

            <div className="w-full max-w-4xl flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
              <div className="w-28 sm:w-44 shrink-0">
                <NarratorMascot
                  pose={currentBeat.scene === "answer" ? "celebrate" : "think"}
                  speaking={isSpeaking}
                  className="w-full h-auto drop-shadow-2xl"
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                {currentBeat.scene !== "answer" ? (
                  <>
                    <div className="inline-flex items-center gap-2 text-yellow-300 font-extrabold text-2xl sm:text-4xl mb-2 anim-float">
                      <span>?</span>
                      <span className="text-sm sm:text-base font-bold tracking-wide text-yellow-200">
                        CÂU HỎI KHÁM PHÁ
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-3xl font-extrabold text-white leading-snug text-balance">
                      Nếu thời gian tăng gấp <span className="text-yellow-300">5 lần</span> thì quãng đường sẽ thay đổi như thế nào?
                    </h2>

                    <VideoQuestionInput
                      accent="blue"
                      placeholder="Nhập đáp án của em..."
                      hint="Thời gian và quãng đường là hai đại lượng cùng tăng theo cùng một số lần!"
                      checkAnswer={checkDirectQuestionAnswer}
                      onCorrect={() => {
                        if (answerBeatIndex >= 0) timeline.jumpToBeat(answerBeatIndex, true);
                      }}
                      onRevealAnswer={() => {
                        if (answerBeatIndex >= 0) timeline.jumpToBeat(answerBeatIndex, true);
                      }}
                    />
                  </>
                ) : (
                  <div className="anim-pop bg-white rounded-3xl p-5 sm:p-7 shadow-2xl border-4 border-yellow-400">
                    <div className="inline-flex items-center gap-1.5 text-orange-600 font-bold text-xs sm:text-sm mb-1">
                      <Sparkles className="w-4 h-4" />
                      ĐÁP ÁN CHÍNH XÁC
                    </div>
                    <h2 className="text-xl sm:text-3xl font-extrabold text-blue-700 leading-snug">
                      Quãng đường cũng tăng gấp 5 lần!
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 font-medium">
                      Ví dụ: <span className="font-mono font-bold text-slate-900">1 giờ → 60 km</span>, khi tăng gấp 5 lần lên <span className="font-mono font-bold text-slate-900">5 giờ</span> thì quãng đường đạt <span className="font-mono font-bold text-orange-600">300 km</span>!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SCENE 3: KNOWLEDGE SUMMARY BOARD */}
        {currentBeat.scene === "knowledge" && (
          <div className="absolute inset-0 bg-slate-900/20 flex items-start justify-center pt-4 sm:pt-7 px-4 z-30">
            <div className="w-full max-w-4xl bg-white/98 rounded-3xl border-2 border-blue-500 shadow-2xl p-4 sm:p-6 anim-pop">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3 mb-3">
                <div>
                  <p className="text-xs font-bold text-blue-600">Kiến thức trọng tâm · Toán 7</p>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                    HAI ĐẠI LƯỢNG TỈ LỆ THUẬN
                  </h2>
                </div>
                <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-2xl px-4 py-2">
                  <div className="flex items-center text-blue-600 anim-arrow-up">
                    <ArrowUp className="w-6 h-6 stroke-[3]" />
                  </div>
                  <div className="flex items-center text-orange-500 anim-arrow-up" style={{ animationDelay: "0.18s" }}>
                    <ArrowUp className="w-6 h-6 stroke-[3]" />
                  </div>
                  <span className="text-xs font-bold text-blue-900">Cùng chiều</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-4 text-center shadow-lg">
                  <p className="text-xs font-medium text-blue-100 mb-1">Công thức liên hệ</p>
                  <div className="text-2xl sm:text-3xl">
                    <FormulaDirect />
                  </div>
                  <p className="mt-1 text-xs text-blue-100">
                    <MathFormula latex="y" /> tỉ lệ thuận với <MathFormula latex="x" /> theo hệ số <MathFormula latex="a" />
                  </p>
                </div>

                <div className="sm:col-span-7 space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
                  <p className="font-bold text-slate-900">Dấu hiệu nhận biết:</p>
                  <div className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">1.</span>
                    <span>
                      Tỉ số <MathFraction numerator="y" denominator="x" /> luôn <strong>không đổi</strong> (bằng <MathFormula latex="a" />).
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">2.</span>
                    <span>Đại lượng này tăng bao nhiêu lần thì đại lượng kia cũng <strong>tăng bấy nhiêu lần</strong>.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">3.</span>
                    <span>Đại lượng này giảm bao nhiêu lần thì đại lượng kia cũng <strong>giảm bấy nhiêu lần</strong>.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* OUTRO CELEBRATION */}
        {currentBeat.scene === "outro" && (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-700/90 via-indigo-700/90 to-blue-900/90 flex items-center justify-center p-4 sm:p-6 z-30">
            <div className="text-center max-w-2xl anim-pop flex flex-col items-center">
              <div className="w-20 sm:w-28 mx-auto mb-1">
                <NarratorMascot pose="celebrate" speaking={isSpeaking} className="w-full h-auto" />
              </div>
              <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight text-balance">
                Chúc mừng! Bạn đã khám phá được bí mật của tỉ lệ thuận!
              </h2>
              <p className="mt-2 text-xs sm:text-base text-blue-100 max-w-lg">
                Bây giờ hãy cùng làm 5 câu hỏi trắc nghiệm bên dưới để hiểu rõ hơn về đại lượng tỉ lệ thuận nhé!
              </p>
              <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={timeline.replay}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Xem lại Video 1
                </button>
                <button
                  onClick={() => {
                    timeline.pause();
                    scrollToQuiz();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm cursor-pointer shadow-lg"
                >
                  <ListChecks className="w-4 h-4" />
                  Làm 5 câu hỏi trắc nghiệm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </VideoPlayerShell>

    <PostVideoQuiz
      storageKey="math7_direct_post_quiz_v1"
      accent="blue"
      heading="5 câu hỏi hiểu sâu về Đại lượng Tỉ lệ thuận"
      subheading="Hoàn thành sau khi xem Video 1 để nắm vững công thức $y = ax$ và dấu hiệu nhận biết."
      questions={DIRECT_POST_QUIZ}
      requireCompletionForNext={true}
      nextLabel="Xem Video 2: Tỉ lệ nghịch"
      onNext={() => {
        timeline.pause();
        onGoToVideo2();
      }}
    />
    </>
  );
}
