import React from "react";
import { ArrowDown, ArrowUp, Clock, ListChecks, RotateCcw, Sparkles, Users } from "lucide-react";
import { INVERSE_DATA, INVERSE_POST_QUIZ, INVERSE_VIDEO_BEATS } from "../data/lessons";
import { useLessonTimeline } from "../audio/narrationPlayer";
import { VideoPlayerShell } from "./VideoPlayerShell";
import { NarratorMascot, WorkerSvg } from "./CartoonCharacters";
import { FormulaInverse, MathFormula } from "./MathText";
import { VideoQuestionInput, normalizeVietnameseAnswer } from "./VideoQuestionInput";
import { PostVideoQuiz } from "./PostVideoQuiz";

function checkInverseQuestionAnswer(raw: string): boolean {
  const s = normalizeVietnameseAnswer(raw);
  if (!s) return false;
  if (s === "2" || s === "2 lan" || s === "hai lan" || s === "1/2" || s === "0.5" || s === "0,5") {
    return true;
  }
  const hasTwo = s.includes("2") || s.includes("hai") || s.includes("nua") || s.includes("1/2") || s.includes("doi");
  if (s.includes("giam") && hasTwo) return true;
  if (s.includes("mot nua") || s.includes("bang nua")) return true;
  return false;
}

interface VideoInverseProps {
  onBackHome: () => void;
  onGoToSummary: () => void;
  onMarkWatched: () => void;
}

// Predefined positions ensuring EXACTLY 2, 3, 6, or 9 workers stand neatly along the brick wall!
const WORKER_SLOTS: Array<{ x: number; y: number; scale: number }> = [
  { x: 470, y: 452, scale: 1.05 }, // 1
  { x: 730, y: 452, scale: 1.05 }, // 2
  { x: 600, y: 452, scale: 1.05 }, // 3
  { x: 385, y: 452, scale: 1.02 }, // 4
  { x: 815, y: 452, scale: 1.02 }, // 5
  { x: 535, y: 392, scale: 0.92 }, // 6 (standing on scaffold/wall line)
  { x: 665, y: 392, scale: 0.92 }, // 7
  { x: 310, y: 452, scale: 0.98 }, // 8
  { x: 890, y: 452, scale: 0.98 }, // 9
];

export function VideoInverseProportion({
  onBackHome,
  onGoToSummary,
  onMarkWatched,
}: VideoInverseProps) {
  const timeline = useLessonTimeline(INVERSE_VIDEO_BEATS, onMarkWatched);
  const { currentBeat, beatProgress, isSpeaking, isPlaying } = timeline;

  // Determine EXACT worker count and days count matching spoken narration strictly
  let workerCount = 2;
  let daysRemaining = 18;
  let brickRowsFilled = 2;
  let workersActive = false;

  if (currentBeat.scene === "intro") {
    workerCount = 2;
    daysRemaining = 18;
    brickRowsFilled = 2;
    workersActive = isPlaying;
  } else if (currentBeat.scene === "action") {
    const step = currentBeat.stepIndex ?? 1;
    if (step === 1) {
      workerCount = 2;
      daysRemaining = 18;
      brickRowsFilled = 2 + beatProgress * 1.4;
    } else if (step === 2) {
      workerCount = 3;
      daysRemaining = 12;
      brickRowsFilled = 3.4 + beatProgress * 1.5;
    } else if (step === 3) {
      workerCount = 6;
      daysRemaining = 6;
      brickRowsFilled = 4.9 + beatProgress * 1.6;
    } else {
      workerCount = 9;
      daysRemaining = 4;
      brickRowsFilled = 6.5 + beatProgress * 1.5;
    }
    workersActive = isPlaying;
  } else {
    workerCount = 9;
    daysRemaining = 4;
    brickRowsFilled = 8;
    workersActive = false;
  }

  const totalBrickRows = 8;
  const bricksPerRow = 10;

  const answerBeatIndex = INVERSE_VIDEO_BEATS.findIndex((b) => b.scene === "answer");
  const showTableX3 = currentBeat.scene === "table" && currentBeat.stepIndex === 1;
  const showTableX15 = currentBeat.scene === "table" && currentBeat.stepIndex === 2;

  const scrollToQuiz = () => {
    const el = document.getElementById("quiz-purple");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
    <VideoPlayerShell
      title="Bí mật của Đại lượng Tỉ lệ nghịch"
      subtitleLabel="Video 2 · Số công nhân và thời gian hoàn thành công việc"
      accent="purple"
      beats={INVERSE_VIDEO_BEATS}
      timeline={timeline}
      onBackHome={onBackHome}
    >
      <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-indigo-300 via-sky-200 to-amber-50">
        {/* Live 2D Cartoon Construction Site SVG */}
        <svg
          viewBox="0 0 1200 675"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="skyGradV2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="52%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#fef3c7" />
            </linearGradient>
          </defs>

          <rect width="1200" height="675" fill="url(#skyGradV2)" />

          {/* Sun */}
          <g transform="translate(1050, 96)">
            <circle r="68" fill="#fde047" opacity="0.28" />
            <circle r="44" fill="#facc15" />
            <circle r="34" fill="#fef08a" />
          </g>

          {/* Clouds */}
          <g className="anim-cloud" opacity="0.9">
            <path d="M120 110 a24 24 0 0 1 42 -8 a32 32 0 0 1 56 8 a22 22 0 0 1 6 38 h-104 a20 20 0 0 1 0 -38z" fill="#ffffff" />
          </g>
          <g className="anim-cloud" opacity="0.86" style={{ animationDelay: "3.2s" }}>
            <path d="M720 96 a20 20 0 0 1 38 -8 a28 28 0 0 1 48 6 a20 20 0 0 1 6 34 h-92 a18 18 0 0 1 0 -32z" fill="#ffffff" />
          </g>

          {/* Distant hills & trees */}
          <path d="M0 470 Q280 375 620 455 T1200 440 L1200 675 L0 675 Z" fill="#a7f3d0" />
          <path d="M0 500 L1200 500 L1200 675 L0 675 Z" fill="#d97706" opacity="0.16" />
          {/* Construction sandy ground */}
          <rect x="0" y="492" width="1200" height="183" fill="#e5d5b7" />
          <rect x="0" y="492" width="1200" height="14" fill="#d6be96" />

          {/* Yellow Tower Crane in background */}
          <g transform="translate(960, 120)">
            <rect x="0" y="20" width="22" height="365" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
            <line x1="0" y1="70" x2="22" y2="110" stroke="#b45309" strokeWidth="2.5" />
            <line x1="22" y1="70" x2="0" y2="110" stroke="#b45309" strokeWidth="2.5" />
            <line x1="0" y1="150" x2="22" y2="190" stroke="#b45309" strokeWidth="2.5" />
            <line x1="22" y1="150" x2="0" y2="190" stroke="#b45309" strokeWidth="2.5" />
            <line x1="0" y1="230" x2="22" y2="270" stroke="#b45309" strokeWidth="2.5" />
            <line x1="22" y1="230" x2="0" y2="270" stroke="#b45309" strokeWidth="2.5" />
            {/* Crane boom */}
            <rect x="-240" y="24" width="320" height="18" rx="4" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
            <rect x="50" y="4" width="42" height="44" rx="6" fill="#7c3aed" stroke="#4c1d95" strokeWidth="2.5" />
            {/* Hanging brick pallet line */}
            <line x1="-180" y1="42" x2="-180" y2="145" stroke="#475569" strokeWidth="2.5" />
            <rect x="-204" y="145" width="48" height="22" rx="3" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
          </g>

          {/* Brick supply stack on left */}
          <g transform="translate(80, 446)">
            {[0, 1, 2, 3].map((r) => (
              <g key={r} transform={`translate(0, ${-r * 16})`}>
                <rect x="0" y="34" width="34" height="14" rx="2" fill="#ea580c" stroke="#9a3412" strokeWidth="1.5" />
                <rect x="36" y="34" width="34" height="14" rx="2" fill="#f97316" stroke="#9a3412" strokeWidth="1.5" />
                <rect x="72" y="34" width="34" height="14" rx="2" fill="#ea580c" stroke="#9a3412" strokeWidth="1.5" />
              </g>
            ))}
          </g>

          {/* Wooden scaffolding behind wall when >= 6 workers */}
          <g opacity={workerCount >= 6 ? 1 : 0.35} style={{ transition: "opacity 400ms ease" }}>
            <rect x="390" y="280" width="12" height="220" fill="#92400e" />
            <rect x="798" y="280" width="12" height="220" fill="#92400e" />
            <rect x="382" y="425" width="436" height="12" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          </g>

          {/* Dynamic Red Brick Wall rising row-by-row */}
          <g transform="translate(360, 290)">
            {/* Wall outline target guide (so students see full job is constant!) */}
            <rect
              x="0"
              y="0"
              width="480"
              height="208"
              rx="4"
              fill="#f8fafc"
              fillOpacity="0.45"
              stroke="#64748b"
              strokeWidth="2.5"
              strokeDasharray="10 6"
            />
            {Array.from({ length: totalBrickRows }).map((_, rIdx) => {
              const rowFromBottom = rIdx;
              const yPos = 208 - (rowFromBottom + 1) * 26;
              const rowProgress = Math.max(0, Math.min(1, brickRowsFilled - rowFromBottom));
              const offset = rowFromBottom % 2 === 1 ? 24 : 0;

              return Array.from({ length: bricksPerRow + (offset > 0 ? 1 : 0) }).map((__, cIdx) => {
                if (cIdx >= Math.ceil(rowProgress * (bricksPerRow + (offset > 0 ? 1 : 0)))) return null;
                let bx = cIdx * 48;
                let bw = 46;
                if (offset > 0) {
                  if (cIdx === 0) {
                    bx = 0;
                    bw = 22;
                  } else {
                    bx = 24 + (cIdx - 1) * 48;
                    bw = 46;
                  }
                }
                const actualW = Math.min(bw, 478 - bx);
                if (actualW <= 4) return null;
                return (
                  <rect
                    key={`${rIdx}-${cIdx}`}
                    x={bx + 1}
                    y={yPos + 1}
                    width={actualW}
                    height="24"
                    rx="3"
                    fill={(rIdx + cIdx) % 2 === 0 ? "#dc2626" : "#ea580c"}
                    stroke="#7f1d1d"
                    strokeWidth="1.5"
                  />
                );
              });
            })}
          </g>

          {/* EXACT number of workers matching spoken data: 2 -> 3 -> 6 -> 9 */}
          {WORKER_SLOTS.slice(0, workerCount).map((slot, idx) => (
            <WorkerSvg
              key={idx}
              x={slot.x}
              y={slot.y}
              scale={slot.scale}
              working={workersActive}
              curious={currentBeat.scene === "question" || currentBeat.scene === "pause"}
              celebrate={currentBeat.scene === "answer" || currentBeat.scene === "outro"}
              delay={idx * 0.11}
            />
          ))}
        </svg>

        {/* Top-left exact worker & countdown clock HUD */}
        {(currentBeat.scene === "intro" || currentBeat.scene === "action") && (
          <div className="absolute top-3 left-3 sm:top-5 sm:left-5 flex flex-wrap items-center gap-2.5 sm:gap-3 z-20">
            <div className="bg-white/95 border border-purple-200 rounded-2xl px-3.5 py-2 shadow-lg flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs font-semibold text-slate-500 leading-none">
                  Số công nhân
                </p>
                <p className="font-mono text-base sm:text-xl font-bold text-purple-700 tabular-nums leading-tight">
                  {workerCount} người
                </p>
              </div>
            </div>

            <div className="bg-white/95 border border-amber-300 rounded-2xl px-3.5 py-2 shadow-lg flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs font-semibold text-slate-500 leading-none">
                  Thời gian hoàn thành
                </p>
                <p className="font-mono text-base sm:text-xl font-bold text-amber-700 tabular-nums leading-tight">
                  {daysRemaining} ngày
                </p>
              </div>
            </div>

            <div className="hidden sm:block bg-purple-950/90 text-white rounded-2xl px-4 py-2 shadow-lg">
              <p className="text-[10px] font-medium text-purple-200 leading-none">
                Khối lượng công việc
              </p>
              <p className="text-sm font-bold leading-tight">
                Không đổi (1 bức tường)
              </p>
            </div>
          </div>
        )}

        {/* Narrator mascot on intro */}
        {currentBeat.scene === "intro" && (
          <div className="absolute left-[4%] bottom-[13%] w-[19%] max-w-[180px] z-20 anim-pop">
            <NarratorMascot pose="point" speaking={isSpeaking} className="w-full h-auto drop-shadow-lg" />
          </div>
        )}

        {/* SCENE 1B: ANIMATED DATA TABLE */}
        {currentBeat.scene === "table" && (
          <div className="absolute inset-0 bg-slate-900/25 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-8 z-30">
            <div className="w-full max-w-3xl bg-white/98 rounded-3xl border-2 border-purple-200 shadow-2xl p-4 sm:p-7 anim-pop">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-semibold text-purple-600">Quan sát và phân tích</p>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                    Số công nhân và thời gian
                  </h2>
                </div>
                {showTableX15 && (
                  <div className="bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2 text-center anim-pop">
                    <span className="text-xs sm:text-sm font-semibold text-amber-800 inline-flex items-center gap-1">
                      Tích <MathFormula latex="x \cdot y = 36" /> (không đổi)
                    </span>
                  </div>
                )}
              </div>

              <div className="h-8 flex items-center justify-center mb-1">
                {showTableX3 && (
                  <div className="inline-flex items-center gap-2 bg-purple-600 text-white px-4 py-1 rounded-full text-xs sm:text-sm font-bold anim-pop">
                    Số công nhân: 2 → 6 (tăng gấp 3 lần)
                  </div>
                )}
                {showTableX15 && (
                  <div className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-1 rounded-full text-xs sm:text-sm font-bold anim-pop">
                    Số công nhân: 2 → 3 (tăng gấp 1,5 lần)
                  </div>
                )}
              </div>

              <div className="overflow-x-auto rounded-2xl border-2 border-slate-200">
                <table className="w-full text-center border-collapse">
                  <tbody>
                    <tr className="bg-purple-50">
                      <th className="py-3 sm:py-4 px-3 sm:px-4 text-left text-xs sm:text-base font-bold text-purple-900 border-b border-r border-slate-200 w-[36%]">
                        Số công nhân (<span className="math-serif">x</span>)
                      </th>
                      {INVERSE_DATA.map((d) => {
                        const lit =
                          (showTableX3 && (d.workers === 2 || d.workers === 6)) ||
                          (showTableX15 && (d.workers === 2 || d.workers === 3));
                        return (
                          <td
                            key={d.workers}
                            className={`py-3 sm:py-4 px-2 font-mono text-base sm:text-2xl font-bold border-b border-r last:border-r-0 border-slate-200 tabular-nums transition-all duration-300 ${
                              lit
                                ? showTableX3
                                  ? "bg-purple-600 text-white scale-105"
                                  : "bg-indigo-600 text-white scale-105"
                                : "text-slate-700"
                            }`}
                          >
                            {d.workers}
                          </td>
                        );
                      })}
                    </tr>
                    <tr className="bg-amber-50/70">
                      <th className="py-3 sm:py-4 px-3 sm:px-4 text-left text-xs sm:text-base font-bold text-amber-900 border-r border-slate-200">
                        Thời gian (<span className="math-serif">y</span>, ngày)
                      </th>
                      {INVERSE_DATA.map((d) => {
                        const lit =
                          (showTableX3 && (d.workers === 2 || d.workers === 6)) ||
                          (showTableX15 && (d.workers === 2 || d.workers === 3));
                        return (
                          <td
                            key={d.days}
                            className={`py-3 sm:py-4 px-2 font-mono text-base sm:text-2xl font-bold border-r last:border-r-0 border-slate-200 tabular-nums transition-all duration-300 ${
                              lit ? "bg-amber-500 text-white scale-105" : "text-slate-700"
                            }`}
                          >
                            {d.days}
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="h-9 flex items-center justify-center mt-3">
                {showTableX3 && (
                  <div className="inline-flex items-center gap-2 bg-amber-500 text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold anim-pop">
                    Thời gian: 18 ngày → 6 ngày (giảm đi 3 lần!)
                  </div>
                )}
                {showTableX15 && (
                  <div className="inline-flex items-center gap-2 bg-amber-500 text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold anim-pop">
                    Thời gian: 18 ngày → 12 ngày (giảm đi 1,5 lần!)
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
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/85 via-violet-900/85 to-indigo-900/85 flex items-center justify-center p-4 sm:p-8 z-30">
            {currentBeat.scene === "answer" &&
              Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute top-0 w-3 h-3 rounded-sm anim-confetti pointer-events-none"
                  style={{
                    left: `${6 + ((i * 5.2) % 88)}%`,
                    backgroundColor: ["#facc15", "#c084fc", "#38bdf8", "#fb923c", "#4ade80"][i % 5],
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
                      Nếu số công nhân tăng gấp <span className="text-yellow-300">2 lần</span> thì thời gian hoàn thành công việc thay đổi như thế nào?
                    </h2>

                    <VideoQuestionInput
                      accent="purple"
                      placeholder="Nhập đáp án của em..."
                      hint="Số công nhân và thời gian làm việc là hai đại lượng biến thiên ngược chiều nhau!"
                      checkAnswer={checkInverseQuestionAnswer}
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
                    <div className="inline-flex items-center gap-1.5 text-purple-600 font-bold text-xs sm:text-sm mb-1">
                      <Sparkles className="w-4 h-4" />
                      ĐÁP ÁN CHÍNH XÁC
                    </div>
                    <h2 className="text-xl sm:text-3xl font-extrabold text-purple-700 leading-snug">
                      Thời gian giảm đi 2 lần!
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 font-medium">
                      Ví dụ: <span className="font-mono font-bold text-slate-900">3 người → 12 ngày</span>, tăng gấp đôi lên <span className="font-mono font-bold text-slate-900">6 người</span> thì thời gian giảm còn <span className="font-mono font-bold text-amber-600">6 ngày</span>!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SCENE 3: KNOWLEDGE SUMMARY BOARD */}
        {currentBeat.scene === "knowledge" && (
          <div className="absolute inset-0 bg-slate-900/20 flex items-center justify-center p-4 sm:p-7 z-30">
            <div className="w-full max-w-4xl bg-white/98 rounded-3xl border-2 border-purple-500 shadow-2xl p-4 sm:p-6 anim-pop">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3 mb-4">
                <div>
                  <p className="text-xs font-bold text-purple-600">Kiến thức trọng tâm · Toán 7</p>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                    HAI ĐẠI LƯỢNG TỈ LỆ NGHỊCH
                  </h2>
                </div>
                <div className="flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-2xl px-4 py-2">
                  <div className="text-purple-600 anim-arrow-up">
                    <ArrowUp className="w-6 h-6 stroke-[3]" />
                  </div>
                  <div className="text-amber-500 anim-arrow-down">
                    <ArrowDown className="w-6 h-6 stroke-[3]" />
                  </div>
                  <span className="text-xs font-bold text-purple-900">Ngược chiều</span>
                </div>
              </div>

              {/* Split visual reminder matching spec */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-purple-50 border border-purple-200 rounded-xl px-3 py-2 flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-bold text-purple-900">Nhiều công nhân (9 người)</span>
                  <span className="font-mono text-xs sm:text-sm font-bold text-amber-700">4 ngày (ngắn)</span>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-bold text-purple-900">Ít công nhân (2 người)</span>
                  <span className="font-mono text-xs sm:text-sm font-bold text-amber-700">18 ngày (dài)</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 bg-gradient-to-br from-purple-600 to-violet-800 text-white rounded-2xl p-4 text-center shadow-lg">
                  <p className="text-xs font-medium text-purple-100 mb-1">Công thức liên hệ</p>
                  <div className="text-2xl sm:text-3xl py-1">
                    <FormulaInverse />
                  </div>
                  <p className="mt-1 text-xs text-purple-100">
                    <MathFormula latex="y" /> tỉ lệ nghịch với <MathFormula latex="x" /> theo hệ số <MathFormula latex="a" />
                  </p>
                </div>

                <div className="sm:col-span-7 space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
                  <p className="font-bold text-slate-900">Dấu hiệu nhận biết:</p>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">1.</span>
                    <span>
                      Tích <MathFormula latex="x \cdot y" /> luôn <strong>không đổi</strong> (bằng <MathFormula latex="a" />).
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">2.</span>
                    <span>Đại lượng này tăng bao nhiêu lần thì đại lượng kia <strong>giảm bấy nhiêu lần</strong>.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">3.</span>
                    <span>Đại lượng này giảm bao nhiêu lần thì đại lượng kia <strong>tăng bấy nhiêu lần</strong>.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* OUTRO CELEBRATION */}
        {currentBeat.scene === "outro" && (
          <div className="absolute inset-0 bg-gradient-to-br from-purple-800/92 via-violet-800/92 to-indigo-900/92 flex items-center justify-center p-4 sm:p-6 z-30">
            <div className="text-center max-w-2xl anim-pop flex flex-col items-center">
              <div className="w-20 sm:w-28 mx-auto mb-1">
                <NarratorMascot pose="celebrate" speaking={isSpeaking} className="w-full h-auto" />
              </div>
              <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight text-balance">
                Chúc mừng! Bạn đã chinh phục được bí mật của tỉ lệ nghịch!
              </h2>
              <p className="mt-2 text-xs sm:text-base text-purple-100 max-w-lg">
                Bây giờ hãy trả lời 5 câu hỏi trắc nghiệm bên dưới để hiểu rõ hơn về đại lượng tỉ lệ nghịch nhé!
              </p>
              <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={timeline.replay}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Xem lại Video 2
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
      storageKey="math7_inverse_post_quiz_v1"
      accent="purple"
      heading="5 câu hỏi hiểu sâu về Đại lượng Tỉ lệ nghịch"
      subheading={"Hoàn thành sau khi xem Video 2 để nắm vững công thức $y = \\frac{a}{x}$ và dấu hiệu nhận biết."}
      questions={INVERSE_POST_QUIZ}
      requireCompletionForNext={true}
      nextLabel="Sang phần Tổng kết so sánh"
      onNext={() => {
        timeline.pause();
        onGoToSummary();
      }}
    />
    </>
  );
}
