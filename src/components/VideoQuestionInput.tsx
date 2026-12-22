import React, { useState } from "react";
import { CheckCircle2, HelpCircle, Send, Eye, RotateCcw } from "lucide-react";

interface VideoQuestionInputProps {
  accent: "blue" | "purple";
  placeholder: string;
  hint: string;
  checkAnswer: (raw: string) => boolean;
  onCorrect: () => void;
  onRevealAnswer: () => void;
}

export function normalizeVietnameseAnswer(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9.,/\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function VideoQuestionInput({
  accent,
  placeholder,
  hint,
  checkAnswer,
  onCorrect,
  onRevealAnswer,
}: VideoQuestionInputProps) {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");

  const isBlue = accent === "blue";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    if (checkAnswer(value)) {
      setStatus("correct");
      window.setTimeout(() => {
        onCorrect();
      }, 1150);
    } else {
      setStatus("wrong");
    }
  };

  if (status === "correct") {
    return (
      <div className="mt-4 bg-emerald-500 text-white rounded-2xl px-5 py-4 shadow-xl border-2 border-emerald-200 flex items-center gap-3 anim-pop">
        <CheckCircle2 className="w-7 h-7 shrink-0" />
        <div>
          <p className="text-base sm:text-lg font-extrabold leading-tight">
            Bạn đã trả lời chính xác!
          </p>
          <p className="text-xs sm:text-sm text-emerald-50 mt-0.5">
            Đang mở đáp án chính thức và lời giải thích...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (status === "wrong") setStatus("idle");
          }}
          placeholder={placeholder}
          autoFocus
          className="flex-1 px-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border-2 border-white/80 focus:border-yellow-400 focus:outline-none text-sm sm:text-base font-semibold shadow-lg"
        />
        <button
          type="submit"
          disabled={!value.trim()}
          className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-bold text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0 ${
            isBlue
              ? "bg-orange-500 hover:bg-orange-600 btn-tactile-orange"
              : "bg-amber-500 hover:bg-amber-600 btn-tactile-orange"
          }`}
        >
          <Send className="w-4 h-4" />
          Trả lời
        </button>
      </form>

      {status === "wrong" && (
        <div className="mt-2.5 bg-amber-500/20 border border-amber-300/60 rounded-xl px-3.5 py-2.5 text-left flex items-start gap-2 anim-pop">
          <HelpCircle className="w-4 h-4 text-yellow-300 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-yellow-100 font-medium leading-snug">
            <strong>Chưa đúng rồi!</strong> {hint}
          </p>
        </div>
      )}

      <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-3">
        {status === "wrong" && (
          <button
            type="button"
            onClick={() => {
              setValue("");
              setStatus("idle");
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-white underline underline-offset-4 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Nhập lại
          </button>
        )}
        <button
          type="button"
          onClick={onRevealAnswer}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-200 hover:text-yellow-100 underline underline-offset-4 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          Xem đáp án ngay
        </button>
      </div>
    </div>
  );
}
