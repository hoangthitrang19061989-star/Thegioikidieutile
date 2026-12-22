import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  RotateCcw,
  Trophy,
  ArrowRight,
  Send,
} from "lucide-react";
import { RichMathText } from "./MathText";

export interface PostQuizItem {
  id: string;
  prompt: string;
  table?: {
    xLabel: string;
    yLabel: string;
    xValues: number[];
    yValues: number[];
  };
  options: { id: string; label: string }[];
  correctAnswer: string;
  hint: string;
  solution: string;
}

interface PostVideoQuizProps {
  storageKey?: string;
  accent: "blue" | "purple";
  heading: string;
  subheading: string;
  questions: PostQuizItem[];
  nextLabel: string;
  onNext: () => void;
  requireCompletionForNext?: boolean;
}

export function PostVideoQuiz({
  accent,
  heading,
  subheading,
  questions,
  nextLabel,
  onNext,
  requireCompletionForNext = false,
}: PostVideoQuizProps) {
  // Always start fresh so students actually take the quiz themselves.
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const isBlue = accent === "blue";
  const selectedCount = questions.filter((q) => Boolean(selected[q.id])).length;
  const allAnswered = selectedCount === questions.length;
  const correctCount = questions.filter(
    (q) => selected[q.id] === q.correctAnswer
  ).length;

  const pickOption = (qId: string, optId: string) => {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [qId]: optId }));
  };

  const speakCongratulations = async (score: number, total: number) => {
    const message = `Chúc mừng! Bạn đã trả lời chính xác ${score} trên ${total} câu hỏi!`;
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: message,
          voice: "Kore",
          style: "Joyful, warm, encouraging Vietnamese middle school teacher congratulating a student on finishing a quiz.",
        }),
      });
      if (!res.ok) throw new Error("TTS failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.onended = () => URL.revokeObjectURL(url);
      audio.onerror = () => URL.revokeObjectURL(url);
      await audio.play();
    } catch {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        const utter = new SpeechSynthesisUtterance(message);
        const viVoice = window.speechSynthesis
          .getVoices()
          .find((v) => v.lang.toLowerCase().startsWith("vi"));
        if (viVoice) utter.voice = viVoice;
        utter.lang = "vi-VN";
        utter.rate = 0.98;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
      }
    }
  };

  const handleSubmit = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    setShowConfetti(true);
    window.setTimeout(() => setShowConfetti(false), 1800);
    void speakCongratulations(correctCount, questions.length);
    const el = document.getElementById(`quiz-result-${accent}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const resetAll = () => {
    setSelected({});
    setSubmitted(false);
    setShowConfetti(false);
    const el = document.getElementById(`quiz-${accent}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const canShowNext = !requireCompletionForNext || submitted;

  return (
    <section
      id={`quiz-${accent}`}
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-10 scroll-mt-20"
    >
      <div
        className={`relative bg-white rounded-3xl border card-3d overflow-hidden ${
          isBlue ? "border-blue-200" : "border-purple-200"
        }`}
      >
        {/* Confetti burst upon finishing & submitting */}
        {showConfetti &&
          Array.from({ length: 18 }).map((_, cIdx) => (
            <span
              key={cIdx}
              className="absolute top-0 w-3 h-3 rounded-sm anim-confetti pointer-events-none z-20"
              style={{
                left: `${5 + ((cIdx * 5.2) % 90)}%`,
                backgroundColor: ["#facc15", "#22c55e", "#3b82f6", "#f97316", "#a855f7"][cIdx % 5],
                animationDelay: `${(cIdx % 5) * 0.1}s`,
              }}
            />
          ))}

        {/* Header band */}
        <div
          className={`px-6 py-5 sm:px-8 sm:py-6 flex flex-wrap items-center justify-between gap-4 border-b ${
            isBlue
              ? "bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-700 text-white"
              : "bg-gradient-to-r from-purple-600 to-violet-700 border-purple-700 text-white"
          }`}
        >
          <div>
            <p className="text-xs font-semibold text-white/85 mb-1">
              Kiểm tra nhanh sau video · 5 câu trắc nghiệm
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">
              {heading}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 mt-1">
              <RichMathText text={subheading} />
            </p>
          </div>

          <div className="bg-white/15 border border-white/25 rounded-2xl px-4 py-2.5 flex items-center gap-3 shrink-0">
            <Trophy className="w-6 h-6 text-yellow-300" />
            <div>
              <p className="text-[11px] font-medium text-white/80 leading-none">
                {submitted ? "Kết quả" : "Đã chọn"}
              </p>
              <p className="font-mono text-xl font-extrabold tabular-nums">
                {submitted
                  ? `${correctCount} / ${questions.length}`
                  : `${selectedCount} / ${questions.length}`}
              </p>
            </div>
          </div>
        </div>

        {/* Questions body */}
        <div className="p-5 sm:p-8 space-y-6">
          {/* Result banner shown ONLY after submitting all 5 questions */}
          {submitted && (
            <div
              id={`quiz-result-${accent}`}
              className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 anim-pop"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-base sm:text-lg font-extrabold text-emerald-900">
                    Chúc mừng! Bạn đã trả lời chính xác {correctCount}/{questions.length} câu hỏi!
                  </p>
                  <p className="text-sm text-emerald-700">
                    {correctCount === questions.length
                      ? "Xuất sắc! Bạn đã nắm rất chắc kiến thức phần này."
                      : "Hãy xem lại gợi ý và lời giải chi tiết ở từng câu bên dưới nhé!"}
                  </p>
                </div>
              </div>
              <button
                onClick={onNext}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold cursor-pointer ${
                  isBlue
                    ? "bg-orange-500 hover:bg-orange-600 btn-tactile-orange"
                    : "bg-purple-600 hover:bg-purple-700 btn-tactile-purple"
                }`}
              >
                {nextLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {questions.map((q, idx) => {
            const chosen = selected[q.id];
            const isCorrect = submitted && chosen === q.correctAnswer;
            const isWrong = submitted && chosen !== q.correctAnswer;

            return (
              <article
                key={q.id}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-6 overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-slate-500">
                    Câu {idx + 1} / {questions.length}
                  </span>
                  {!submitted && chosen && (
                    <span
                      className={`text-xs font-bold ${
                        isBlue ? "text-blue-600" : "text-purple-600"
                      }`}
                    >
                      Đã chọn đáp án {chosen}
                    </span>
                  )}
                  {isCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" />
                      Chính xác
                    </span>
                  )}
                  {isWrong && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600">
                      <XCircle className="w-4 h-4" />
                      Chưa đúng (Đáp án đúng: {q.correctAnswer})
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed mb-3">
                  <RichMathText text={q.prompt} />
                </h3>

                {q.table && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 mb-4 max-w-lg bg-white">
                    <table className="w-full text-center border-collapse">
                      <tbody>
                        <tr className={isBlue ? "bg-blue-50/80" : "bg-purple-50/80"}>
                          <th
                            className={`py-2 px-3 text-left text-sm font-bold border-b border-r border-slate-200 w-[34%] ${
                              isBlue ? "text-blue-900" : "text-purple-900"
                            }`}
                          >
                            <RichMathText text={q.table.xLabel} />
                          </th>
                          {q.table.xValues.map((v) => (
                            <td
                              key={v}
                              className="py-2 px-3 font-mono text-base font-bold text-slate-800 border-b border-r last:border-r-0 border-slate-200 tabular-nums"
                            >
                              {v}
                            </td>
                          ))}
                        </tr>
                        <tr className="bg-amber-50/60">
                          <th className="py-2 px-3 text-left text-sm font-bold text-amber-900 border-r border-slate-200">
                            <RichMathText text={q.table.yLabel} />
                          </th>
                          {q.table.yValues.map((v) => (
                            <td
                              key={v}
                              className="py-2 px-3 font-mono text-base font-bold text-slate-800 border-r last:border-r-0 border-slate-200 tabular-nums"
                            >
                              {v}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => {
                    const isPicked = chosen === opt.id;
                    let cls = isBlue
                      ? "bg-white hover:bg-blue-50 border-slate-200 hover:border-blue-300 text-slate-800"
                      : "bg-white hover:bg-purple-50 border-slate-200 hover:border-purple-300 text-slate-800";

                    if (!submitted && isPicked) {
                      cls = isBlue
                        ? "bg-blue-50 border-blue-600 text-blue-950 font-bold"
                        : "bg-purple-50 border-purple-600 text-purple-950 font-bold";
                    } else if (submitted && opt.id === q.correctAnswer) {
                      cls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                    } else if (submitted && isPicked && opt.id !== q.correctAnswer) {
                      cls = "bg-rose-50 border-rose-400 text-rose-900";
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={submitted}
                        onClick={() => pickOption(q.id, opt.id)}
                        className={`text-left px-3.5 py-3 rounded-xl border-2 text-sm sm:text-base transition-colors flex items-center gap-3 ${
                          submitted ? "cursor-default" : "cursor-pointer"
                        } ${cls}`}
                      >
                        <span className="font-mono font-bold text-xs w-7 h-7 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                          {opt.id}
                        </span>
                        <RichMathText text={opt.label} />
                      </button>
                    );
                  })}
                </div>

                {/* Show hint & full solution ONLY after submitting */}
                {isWrong && (
                  <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-900 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Gợi ý:</strong> <RichMathText text={q.hint} />
                    </span>
                  </div>
                )}

                {submitted && (
                  <div
                    className={`mt-3 rounded-xl p-3.5 text-sm border anim-pop ${
                      isCorrect
                        ? "bg-emerald-50/90 border-emerald-200 text-emerald-950"
                        : "bg-slate-50 border-slate-200 text-slate-800"
                    }`}
                  >
                    <strong className="font-bold">Lời giải (Đáp án {q.correctAnswer}):</strong>{" "}
                    <RichMathText text={q.solution} />
                  </div>
                )}
              </article>
            );
          })}

          {/* Footer actions */}
          <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200">
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Làm lại 5 câu này
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {!submitted && (
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleSubmit}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                    isBlue
                      ? "bg-blue-600 hover:bg-blue-700 btn-tactile-blue"
                      : "bg-purple-600 hover:bg-purple-700 btn-tactile-purple"
                  }`}
                >
                  <Send className="w-4 h-4" />
                  {allAnswered
                    ? "Nộp bài & xem kết quả"
                    : `Hãy chọn đủ 5 câu (${selectedCount}/${questions.length})`}
                </button>
              )}

              {canShowNext && submitted && (
                <button
                  type="button"
                  onClick={onNext}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-bold cursor-pointer ${
                    isBlue
                      ? "bg-orange-500 hover:bg-orange-600 btn-tactile-orange"
                      : "bg-purple-600 hover:bg-purple-700 btn-tactile-purple"
                  }`}
                >
                  {nextLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
