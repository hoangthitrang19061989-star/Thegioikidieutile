import React, { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, Play, SlidersHorizontal } from "lucide-react";
import { FormulaDirect, FormulaInverse, MathFormula, MathFraction } from "./MathText";

interface SummaryProps {
  onGoToExercises: () => void;
  onGoToVideo1: () => void;
  onGoToVideo2: () => void;
}

export function SummaryComparison({
  onGoToExercises,
  onGoToVideo1,
  onGoToVideo2,
}: SummaryProps) {
  const [sliderX, setSliderX] = useState(2);

  // Live direct proportion: y = 60x (constant y/x = 60)
  const directY = 60 * sliderX;
  const directBarPct = Math.min(100, (directY / 360) * 100);

  // Live inverse proportion: y = 36/x (constant x*y = 36)
  const inverseY = Math.round((36 / sliderX) * 10) / 10;
  const inverseBarPct = Math.min(100, (inverseY / 36) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <p className="text-sm font-semibold text-blue-600 mb-2">
          Tổng kết kiến thức · Toán 7 Kết nối tri thức
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight text-balance">
          BẠN ĐÃ PHÂN BIỆT ĐƯỢC HAI LOẠI TỈ LỆ CHƯA?
        </h1>
        <p className="mt-3 text-base text-slate-600">
          So sánh nhanh công thức, dấu hiệu nhận biết và kéo thanh trượt bên dưới để trực tiếp quan sát sự thay đổi của hai đại lượng.
        </p>
      </div>

      {/* Side-by-side comparison cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch mb-10">
        {/* Direct Proportion Card */}
        <section className="bg-white rounded-3xl border border-blue-200 card-3d overflow-hidden flex flex-col">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-blue-100">Đại lượng 1</p>
              <h2 className="text-2xl font-extrabold">TỈ LỆ THUẬN</h2>
              <div className="mt-2 text-2xl">
                <FormulaDirect />
              </div>
            </div>

            {/* Animated same-direction arrows */}
            <div className="flex items-center gap-1.5 bg-white/15 border border-white/25 rounded-2xl px-3.5 py-3 shrink-0">
              <div className="text-white anim-arrow-up">
                <ArrowUp className="w-8 h-8 stroke-[3]" />
              </div>
              <div className="text-yellow-300 anim-arrow-up" style={{ animationDelay: "0.2s" }}>
                <ArrowUp className="w-8 h-8 stroke-[3]" />
              </div>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
            <ul className="space-y-3 text-sm sm:text-base text-slate-700 font-medium">
              <li className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-blue-600">01.</span>
                <span>
                  Công thức: <MathFormula latex="y = ax \ (a \neq 0)" className="font-bold text-slate-900" />.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-blue-600">02.</span>
                <span>
                  Tỉ số <MathFraction numerator="y" denominator="x" /> luôn <strong>không đổi</strong> (bằng <MathFormula latex="a" />).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-blue-600">03.</span>
                <span>
                  Hai đại lượng biến thiên <strong>cùng chiều</strong> theo số lần (cùng tăng hoặc cùng giảm bấy nhiêu lần).
                </span>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">Ví dụ: Thời gian và quãng đường</span>
              <button
                onClick={onGoToVideo1}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-800 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Xem lại Video 1
              </button>
            </div>
          </div>
        </section>

        {/* Inverse Proportion Card */}
        <section className="bg-white rounded-3xl border border-purple-200 card-3d overflow-hidden flex flex-col">
          <div className="bg-gradient-to-br from-purple-600 to-violet-800 text-white p-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-purple-100">Đại lượng 2</p>
              <h2 className="text-2xl font-extrabold">TỈ LỆ NGHỊCH</h2>
              <div className="mt-2 text-2xl">
                <FormulaInverse />
              </div>
            </div>

            {/* Animated opposite-direction arrows */}
            <div className="flex items-center gap-1.5 bg-white/15 border border-white/25 rounded-2xl px-3.5 py-3 shrink-0">
              <div className="text-white anim-arrow-up">
                <ArrowUp className="w-8 h-8 stroke-[3]" />
              </div>
              <div className="text-yellow-300 anim-arrow-down">
                <ArrowDown className="w-8 h-8 stroke-[3]" />
              </div>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
            <ul className="space-y-3 text-sm sm:text-base text-slate-700 font-medium">
              <li className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-purple-600">01.</span>
                <span>
                  Công thức: <MathFormula latex="y = \frac{a}{x} \ (a \neq 0)" className="font-bold text-slate-900" />.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-purple-600">02.</span>
                <span>
                  Tích <MathFormula latex="x \cdot y" className="text-slate-900" /> luôn <strong>không đổi</strong> (bằng <MathFormula latex="a" />).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-purple-600">03.</span>
                <span>
                  Hai đại lượng biến thiên <strong>ngược chiều</strong> theo số lần (một tăng bao nhiêu lần thì kia giảm bấy nhiêu lần).
                </span>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">Ví dụ: Số công nhân và số ngày</span>
              <button
                onClick={onGoToVideo2}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-600 hover:text-purple-800 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Xem lại Video 2
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Interactive Dual-Ratio Comparison Lab */}
      <section className="bg-white rounded-3xl border border-slate-200 card-3d p-6 sm:p-8 mb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Phòng thí nghiệm so sánh trực tiếp
              </h3>
              <p className="text-sm text-slate-500">
                Thay đổi giá trị <MathFormula latex="x" /> để thấy sự khác biệt giữa hai quy luật
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="ratio-x-slider" className="text-sm font-bold text-slate-700 whitespace-nowrap inline-flex items-center gap-1.5">
              Giá trị <MathFormula latex={`x = ${sliderX}`} className="text-blue-700 text-base" />
            </label>
            <input
              id="ratio-x-slider"
              type="range"
              min={1}
              max={6}
              step={1}
              value={sliderX}
              onChange={(e) => setSliderX(Number(e.target.value))}
              className="studio-slider w-36 sm:w-48"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Direct bar visualizer */}
          <div className="rounded-2xl bg-blue-50/70 border border-blue-200 p-5">
            <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
              <h4 className="font-bold text-blue-900 inline-flex items-center gap-1.5">
                Tỉ lệ thuận (<MathFormula latex="y = 60x" />)
              </h4>
              <span className="text-sm font-semibold text-blue-800">
                <MathFormula latex={`\\frac{y}{x} = \\frac{${directY}}{${sliderX}} = 60`} />
              </span>
            </div>
            <div className="h-6 rounded-xl bg-white border border-blue-200 overflow-hidden mb-2">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-orange-500 transition-[width] duration-300"
                style={{ width: `${directBarPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">
                Khi <MathFormula latex={`x = ${sliderX}`} /> giờ
              </span>
              <span className="font-bold text-orange-600 text-base">
                <MathFormula latex={`y = ${directY}\\text{ km}`} />
              </span>
            </div>
          </div>

          {/* Inverse bar visualizer */}
          <div className="rounded-2xl bg-purple-50/70 border border-purple-200 p-5">
            <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
              <h4 className="font-bold text-purple-900 inline-flex items-center gap-1.5">
                Tỉ lệ nghịch (<MathFormula latex="y = \frac{36}{x}" />)
              </h4>
              <span className="text-sm font-semibold text-purple-800">
                <MathFormula latex={`x \\cdot y = ${sliderX} \\cdot ${String(inverseY).replace(".", "{,}")} = 36`} />
              </span>
            </div>
            <div className="h-6 rounded-xl bg-white border border-purple-200 overflow-hidden mb-2">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-amber-500 transition-[width] duration-300"
                style={{ width: `${inverseBarPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">
                Khi <MathFormula latex={`x = ${sliderX}`} /> người
              </span>
              <span className="font-bold text-amber-700 text-base">
                <MathFormula latex={`y = ${String(inverseY).replace(".", "{,}")}\\text{ ngày}`} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="text-center">
        <button
          onClick={onGoToExercises}
          className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-base sm:text-lg font-bold cursor-pointer btn-tactile-orange"
        >
          Chinh phục bài tập 3 cấp độ
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
