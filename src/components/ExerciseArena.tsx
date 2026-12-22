import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  RotateCcw,
  Trophy,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { QUIZ_QUESTIONS, type QuizQuestion } from "../data/exercises";
import { RichMathText } from "./MathText";

interface LevelProgress {
  [questionId: string]: {
    selected: string;
    isCorrect: boolean;
    attempts: number;
    revealedSolution: boolean;
  };
}

const STORAGE_KEY = "math7_ratio_quiz_progress_v1";

function loadProgress(): LevelProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LevelProgress) : {};
  } catch {
    return {};
  }
}

function saveProgress(data: LevelProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota failures
  }
}

function normalizeNumeric(val: string): string {
  return val.trim().replace(",", ".").replace(/\s+/g, "");
}

const LEVELS: Array<{ level: 1 | 2 | 3; title: string; desc: string; count: number; color: string }> = [
  {
    level: 1,
    title: "Cấp độ 1: Nhận biết",
    desc: "Khái niệm, công thức và dấu hiệu nhận biết",
    count: 5,
    color: "blue",
  },
  {
    level: 2,
    title: "Cấp độ 2: Thông hiểu",
    desc: "Phân biệt hai loại tỉ lệ qua bảng số liệu",
    count: 5,
    color: "purple",
  },
  {
    level: 3,
    title: "Cấp độ 3: Vận dụng",
    desc: "Giải bài toán thực tế về chuyển động, công việc, sản xuất",
    count: 4,
    color: "orange",
  },
];

export function ExerciseArena() {
  const [activeLevel, setActiveLevel] = useState<1 | 2 | 3>(1);
  const [progress, setProgress] = useState<LevelProgress>(loadProgress);
  const [inputDrafts, setInputDrafts] = useState<Record<string, string>>({});
  const [confettiId, setConfettiId] = useState<string | null>(null);

  const questions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.level === activeLevel),
    [activeLevel]
  );

  const levelScores = useMemo(() => {
    const scores: Record<number, { correct: number; total: number }> = {
      1: { correct: 0, total: 5 },
      2: { correct: 0, total: 5 },
      3: { correct: 0, total: 4 },
    };
    for (const q of QUIZ_QUESTIONS) {
      if (progress[q.id]?.isCorrect) {
        scores[q.level].correct += 1;
      }
    }
    return scores;
  }, [progress]);

  const totalCorrect = levelScores[1].correct + levelScores[2].correct + levelScores[3].correct;
  const currentLevelAllCorrect = levelScores[activeLevel].correct === levelScores[activeLevel].total;

  const commitAnswer = (q: QuizQuestion, answerRaw: string) => {
    const isCorrect =
      q.kind === "input"
        ? Math.abs(Number(normalizeNumeric(answerRaw)) - Number(q.correctAnswer)) < 0.001 &&
          normalizeNumeric(answerRaw) !== ""
        : answerRaw === q.correctAnswer;

    const prev = progress[q.id];
    const next: LevelProgress = {
      ...progress,
      [q.id]: {
        selected: answerRaw,
        isCorrect,
        attempts: (prev?.attempts ?? 0) + 1,
        revealedSolution: isCorrect || (prev?.revealedSolution ?? false),
      },
    };
    setProgress(next);
    saveProgress(next);

    if (isCorrect) {
      setConfettiId(q.id);
      window.setTimeout(() => {
        setConfettiId((cur) => (cur === q.id ? null : cur));
      }, 1500);
    }
  };

  const revealSolution = (qId: string) => {
    const prev = progress[qId];
    if (!prev) return;
    const next: LevelProgress = {
      ...progress,
      [qId]: { ...prev, revealedSolution: true },
    };
    setProgress(next);
    saveProgress(next);
  };

  const resetLevel = (level: 1 | 2 | 3) => {
    const next: LevelProgress = { ...progress };
    for (const q of QUIZ_QUESTIONS) {
      if (q.level === level) delete next[q.id];
    }
    setProgress(next);
    saveProgress(next);
    setInputDrafts({});
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Header + Overall Progress */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-semibold text-orange-600 mb-1">
            Luyện tập sau bài học · Tự động chấm điểm
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            BÀI TẬP CỦNG CỐ
          </h1>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl px-5 py-3 card-3d flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 leading-none">Tổng điểm</p>
            <p className="font-mono text-xl font-extrabold text-slate-900 tabular-nums">
              {totalCorrect} / {QUIZ_QUESTIONS.length}
            </p>
          </div>
        </div>
      </div>

      {/* 3 Level Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {LEVELS.map((lv) => {
          const isActive = activeLevel === lv.level;
          const sc = levelScores[lv.level];
          const activeClass =
            lv.color === "blue"
              ? "bg-blue-600 text-white border-blue-700 card-3d-blue"
              : lv.color === "purple"
              ? "bg-purple-600 text-white border-purple-700 card-3d-purple"
              : "bg-orange-500 text-white border-orange-600 shadow-lg";

          return (
            <button
              key={lv.level}
              onClick={() => setActiveLevel(lv.level)}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                isActive
                  ? activeClass
                  : "bg-white border-slate-200 text-slate-800 hover:border-slate-300 card-3d"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-bold text-base">{lv.title}</span>
                <span
                  className={`font-mono text-xs font-bold tabular-nums ${
                    isActive ? "text-white/90" : "text-slate-500"
                  }`}
                >
                  {sc.correct}/{sc.total}
                </span>
              </div>
              <p className={`text-xs leading-relaxed ${isActive ? "text-white/85" : "text-slate-500"}`}>
                {lv.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Level completion celebration */}
      {currentLevelAllCorrect && (
        <div className="mb-6 bg-emerald-50 border border-emerald-300 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 anim-pop">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
            <div>
              <h2 className="font-extrabold text-emerald-900">
                Xuất sắc! Em đã hoàn thành đúng tất cả câu hỏi Cấp độ {activeLevel}!
              </h2>
              <p className="text-sm text-emerald-700">
                {activeLevel < 3
                  ? "Hãy chuyển sang cấp độ tiếp theo để thử sức nhé!"
                  : "Chúc mừng em đã chinh phục trọn vẹn cả 3 cấp độ!"}
              </p>
            </div>
          </div>
          {activeLevel < 3 && (
            <button
              onClick={() => setActiveLevel((activeLevel + 1) as 2 | 3)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
            >
              Lên Cấp độ {activeLevel + 1}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Question List */}
      <div className="space-y-6">
        {questions.map((q, idx) => {
          const state = progress[q.id];
          const isCorrect = state?.isCorrect === true;
          const isWrong = state !== undefined && !state.isCorrect;

          return (
            <article
              key={q.id}
              className="relative bg-white rounded-3xl border border-slate-200 card-3d p-5 sm:p-7 overflow-hidden"
            >
              {/* Local celebratory confetti burst */}
              {confettiId === q.id &&
                Array.from({ length: 12 }).map((_, cIdx) => (
                  <span
                    key={cIdx}
                    className="absolute top-0 w-2.5 h-2.5 rounded-sm anim-confetti pointer-events-none"
                    style={{
                      left: `${10 + cIdx * 7}%`,
                      backgroundColor: ["#facc15", "#22c55e", "#3b82f6", "#f97316", "#a855f7"][cIdx % 5],
                      animationDelay: `${(cIdx % 4) * 0.08}s`,
                    }}
                  />
                ))}

              <div className="flex items-start justify-between gap-4 mb-3">
                <span className="text-xs font-bold text-slate-500">
                  Câu {idx + 1} / {questions.length}
                </span>
                {isCorrect && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    Chính xác
                  </span>
                )}
                {isWrong && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600">
                    <XCircle className="w-4 h-4" />
                    Thử lại nhé
                  </span>
                )}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed mb-4">
                <RichMathText text={q.prompt} />
              </h3>

              {/* Optional data table for Level 2 */}
              {q.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 mb-5 max-w-xl">
                  <table className="w-full text-center border-collapse">
                    <tbody>
                      <tr className="bg-blue-50/80">
                        <th className="py-2.5 px-3 text-left text-sm font-bold text-blue-900 border-b border-r border-slate-200 w-[34%]">
                          <RichMathText text={q.table.xLabel} />
                        </th>
                        {q.table.xValues.map((v) => (
                          <td
                            key={v}
                            className="py-2.5 px-3 font-mono text-base font-bold text-slate-800 border-b border-r last:border-r-0 border-slate-200 tabular-nums"
                          >
                            {v}
                          </td>
                        ))}
                      </tr>
                      <tr className="bg-amber-50/60">
                        <th className="py-2.5 px-3 text-left text-sm font-bold text-amber-900 border-r border-slate-200">
                          <RichMathText text={q.table.yLabel} />
                        </th>
                        {q.table.yValues.map((v) => (
                          <td
                            key={v}
                            className="py-2.5 px-3 font-mono text-base font-bold text-slate-800 border-r last:border-r-0 border-slate-200 tabular-nums"
                          >
                            {v}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {/* Answer Input Area */}
              {q.kind === "choice" && q.options ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt) => {
                    const picked = state?.selected === opt.id;
                    let cls =
                      "bg-slate-50 hover:bg-blue-50 border-slate-200 hover:border-blue-300 text-slate-800";
                    if (picked && isCorrect) {
                      cls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                    } else if (picked && isWrong) {
                      cls = "bg-rose-50 border-rose-400 text-rose-900";
                    } else if (isCorrect && opt.id === q.correctAnswer) {
                      cls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => commitAnswer(q, opt.id)}
                        className={`text-left px-4 py-3.5 rounded-xl border-2 text-sm sm:text-base transition-colors cursor-pointer flex items-center gap-3 ${cls}`}
                      >
                        <span className="font-mono font-bold text-sm w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                          {opt.id}
                        </span>
                        <RichMathText text={opt.label} />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    commitAnswer(q, inputDrafts[q.id] ?? state?.selected ?? "");
                  }}
                  className="flex flex-wrap items-center gap-3"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="Nhập kết quả..."
                      value={inputDrafts[q.id] ?? state?.selected ?? ""}
                      onChange={(e) =>
                        setInputDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      className="w-40 sm:w-48 px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-orange-500 focus:outline-none font-mono text-base font-bold text-slate-900"
                    />
                    {q.unit && (
                      <span className="text-sm font-semibold text-slate-600">{q.unit}</span>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold cursor-pointer btn-tactile-orange"
                  >
                    Kiểm tra đáp án
                  </button>
                </form>
              )}

              {/* Hint when wrong */}
              {isWrong && (
                <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-sm text-amber-900">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold">Gợi ý:</strong> <RichMathText text={q.hint} />
                    </div>
                  </div>
                  {!state.revealedSolution && (
                    <button
                      type="button"
                      onClick={() => revealSolution(q.id)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 hover:underline cursor-pointer shrink-0"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Xem lời giải
                    </button>
                  )}
                </div>
              )}

              {/* Step-by-step Solution after completion */}
              {state?.revealedSolution && (
                <div
                  className={`mt-4 rounded-xl p-4 text-sm border ${
                    isCorrect
                      ? "bg-emerald-50/80 border-emerald-200 text-emerald-950"
                      : "bg-slate-50 border-slate-200 text-slate-800"
                  }`}
                >
                  <p className="font-bold mb-1">
                    {isCorrect ? "Chúc mừng! " : ""}Lời giải chi tiết:
                  </p>
                  <p className="leading-relaxed">
                    <RichMathText text={q.solution} />
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Reset current level button */}
      <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
        <button
          onClick={() => resetLevel(activeLevel)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Làm lại Cấp độ {activeLevel}
        </button>

        {activeLevel < 3 && (
          <button
            onClick={() => setActiveLevel((activeLevel + 1) as 2 | 3)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold cursor-pointer btn-tactile-blue"
          >
            Sang Cấp độ {activeLevel + 1}
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
