import React, { useEffect, useState } from "react";
import { Play, CheckCircle2, ArrowRight, BookOpen, Clock } from "lucide-react";
import { HERO_IMG, THUMB_DIRECT_IMG, THUMB_INVERSE_IMG } from "./data/lessons";
import { VideoDirectProportion } from "./components/VideoDirectProportion";
import { VideoInverseProportion } from "./components/VideoInverseProportion";
import { SummaryComparison } from "./components/SummaryComparison";
import { ExerciseArena } from "./components/ExerciseArena";
import { MathFormula } from "./components/MathText";

type PageRoute = "home" | "video1" | "video2" | "summary" | "exercises";

const WATCHED_KEY = "math7_ratio_watched_v1";

export default function App() {
  const [route, setRoute] = useState<PageRoute>("home");
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [v1ImgFailed, setV1ImgFailed] = useState(false);
  const [v2ImgFailed, setV2ImgFailed] = useState(false);
  const [watched, setWatched] = useState<{ v1: boolean; v2: boolean }>(() => {
    try {
      const raw = localStorage.getItem(WATCHED_KEY);
      return raw ? JSON.parse(raw) : { v1: false, v2: false };
    } catch {
      return { v1: false, v2: false };
    }
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [route]);

  const markWatched = (key: "v1" | "v2") => {
    setWatched((prev) => {
      const next = { ...prev, [key]: true };
      try {
        localStorage.setItem(WATCHED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const navItems: Array<{ id: PageRoute; label: string }> = [
    { id: "home", label: "Trang chủ" },
    { id: "video1", label: "Tỉ lệ thuận" },
    { id: "video2", label: "Tỉ lệ nghịch" },
    { id: "summary", label: "Tổng kết" },
    { id: "exercises", label: "Bài tập" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Clean 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            onClick={() => setRoute("home")}
            className="text-lg sm:text-xl font-extrabold tracking-tight text-blue-700 hover:text-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Thế Giới Tỉ Lệ
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setRoute(item.id)}
                className={`py-1 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  route === item.id
                    ? "text-blue-700 border-blue-600"
                    : "border-transparent hover:text-slate-900"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              onClick={() => setRoute("exercises")}
              className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-xl cursor-pointer whitespace-nowrap shrink-0 btn-tactile-orange"
            >
              Luyện tập ngay
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {route === "home" && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            {/* Hero Section — Balanced 2-Column Split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-semibold text-blue-600 mb-3">
                  Toán 7 · Kết nối tri thức với cuộc sống
                </p>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-[1.12] tracking-tight text-balance">
                  KHÁM PHÁ THẾ GIỚI{" "}
                  <span className="text-blue-600">TỈ LỆ</span>
                </h1>
                <p className="mt-4 text-lg sm:text-xl font-medium text-slate-600 leading-relaxed max-w-xl">
                  “Quan sát – Khám phá – Suy luận – Chinh phục Toán học!”
                </p>
                <p className="mt-3 text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl">
                  Hai video hoạt hình giáo dục sinh động có lồng tiếng Việt chuẩn, phụ đề đồng bộ và bài tập thực hành 3 cấp độ giúp em hiểu sâu bản chất đại lượng tỉ lệ thuận và tỉ lệ nghịch.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setRoute("video1")}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-base font-bold cursor-pointer btn-tactile-blue"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Bắt đầu xem Video 1
                  </button>
                  <button
                    onClick={() => setRoute("summary")}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-base font-semibold cursor-pointer card-3d"
                  >
                    <BookOpen className="w-4 h-4 text-purple-600" />
                    Bảng tổng kết
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="w-full h-full min-h-[260px] rounded-3xl overflow-hidden border border-slate-200 card-3d bg-gradient-to-br from-sky-200 via-indigo-100 to-amber-100">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMG}
                      alt="Thế giới kỳ diệu của tỉ lệ thuận và tỉ lệ nghịch với ô tô đỏ và công trường xây dựng"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 text-center">
                      <p className="text-xl font-bold text-blue-900">
                        Thế Giới Kỳ Diệu Của Tỉ Lệ Thuận Và Tỉ Lệ Nghịch
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Two Primary Video Cards */}
            <section className="mb-14">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Hai video bài học chính
                </h2>
                <span className="text-sm font-medium text-slate-500">
                  Chọn video để bắt đầu khám phá · Có thể xem lại nhiều lần
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
                {/* Video 1 Card */}
                <article className="bg-white rounded-3xl border border-blue-200 card-3d overflow-hidden flex flex-col group">
                  <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-sky-300 to-blue-500">
                    {!v1ImgFailed && (
                      <img
                        src={THUMB_DIRECT_IMG}
                        alt="Video 1: Chiếc ô tô hoạt hình màu đỏ di chuyển trên con đường phong cảnh"
                        referrerPolicy="no-referrer"
                        onError={() => setV1ImgFailed(true)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-semibold">
                      <span>Video 1 · Hoạt hình 2D</span>
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5" />
                        ~1:30
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <p className="text-xs font-semibold text-blue-600 inline-flex items-center gap-1.5">
                          <span>Thời gian & quãng đường ·</span>
                          <MathFormula latex="y = ax" />
                        </p>
                        {watched.v1 && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Đã xem
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug mb-2">
                        BÍ MẬT CỦA ĐẠI LƯỢNG TỈ LỆ THUẬN
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Đồng hành cùng chiếc ô tô đỏ chạy với vận tốc không đổi <MathFormula latex="60\text{ km/h}" /> để phát hiện quy luật cùng tăng, cùng giảm và công thức <MathFormula latex="y = ax" />.
                      </p>
                    </div>

                    <div className="mt-6">
                      <button
                        onClick={() => setRoute("video1")}
                        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-base font-bold cursor-pointer btn-tactile-blue"
                      >
                        <Play className="w-5 h-5 fill-current" />
                        XEM NGAY
                      </button>
                    </div>
                  </div>
                </article>

                {/* Video 2 Card */}
                <article className="bg-white rounded-3xl border border-purple-200 card-3d overflow-hidden flex flex-col group">
                  <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-purple-300 to-indigo-500">
                    {!v2ImgFailed && (
                      <img
                        src={THUMB_INVERSE_IMG}
                        alt="Video 2: Công trường xây dựng vui nhộn với các công nhân đội mũ bảo hộ vàng"
                        referrerPolicy="no-referrer"
                        onError={() => setV2ImgFailed(true)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-semibold">
                      <span>Video 2 · Hoạt hình 2D</span>
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5" />
                        ~1:35
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <p className="text-xs font-semibold text-purple-600 inline-flex items-center gap-1.5">
                          <span>Số công nhân & thời gian ·</span>
                          <MathFormula latex="y = \frac{a}{x}" />
                        </p>
                        {watched.v2 && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Đã xem
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug mb-2">
                        BÍ MẬT CỦA ĐẠI LƯỢNG TỈ LỆ NGHỊCH
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Ghé thăm công trường xây bức tường gạch khi tăng từ <MathFormula latex="2" /> lên <MathFormula latex="3,\ 6" /> rồi <MathFormula latex="9" /> công nhân để tự rút ra quy luật ngược chiều và công thức <MathFormula latex="y = \frac{a}{x}" />.
                      </p>
                    </div>

                    <div className="mt-6">
                      <button
                        onClick={() => setRoute("video2")}
                        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-base font-bold cursor-pointer btn-tactile-purple"
                      >
                        <Play className="w-5 h-5 fill-current" />
                        XEM NGAY
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            {/* Quick Learning Path Strip */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <button
                onClick={() => setRoute("summary")}
                className="text-left bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl p-6 card-3d flex items-center justify-between gap-4 cursor-pointer transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold text-purple-600 mb-1">Bước 3 · Tổng kết</p>
                  <h3 className="text-lg font-bold text-slate-900">
                    So sánh Tỉ lệ thuận & Tỉ lệ nghịch
                  </h3>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Bảng đối chiếu công thức kèm thanh trượt thử nghiệm trực tiếp
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 shrink-0" />
              </button>

              <button
                onClick={() => setRoute("exercises")}
                className="text-left bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl p-6 card-3d flex items-center justify-between gap-4 cursor-pointer transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold text-orange-600 mb-1">Bước 4 · Thực hành</p>
                  <h3 className="text-lg font-bold text-slate-900">
                    Bài tập củng cố 3 cấp độ (14 câu)
                  </h3>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Nhận biết, Thông hiểu bảng số liệu và Vận dụng thực tế
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 shrink-0" />
              </button>
            </section>
          </div>
        )}

        {route === "video1" && (
          <VideoDirectProportion
            onBackHome={() => setRoute("home")}
            onGoToVideo2={() => setRoute("video2")}
            onMarkWatched={() => markWatched("v1")}
          />
        )}

        {route === "video2" && (
          <VideoInverseProportion
            onBackHome={() => setRoute("home")}
            onGoToSummary={() => setRoute("summary")}
            onMarkWatched={() => markWatched("v2")}
          />
        )}

        {route === "summary" && (
          <SummaryComparison
            onGoToExercises={() => setRoute("exercises")}
            onGoToVideo1={() => setRoute("video1")}
            onGoToVideo2={() => setRoute("video2")}
          />
        )}

        {route === "exercises" && <ExerciseArena />}
      </main>

      {/* Mobile bottom compact nav (stays well under 15% viewport height) */}
      <nav className="md:hidden sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 grid grid-cols-5 gap-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setRoute(item.id)}
            className={`py-2 px-1 rounded-lg text-[11px] font-bold text-center whitespace-nowrap truncate cursor-pointer ${
              route === item.id ? "bg-blue-50 text-blue-700" : "text-slate-500"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Clean Footer */}
      <footer className="border-t border-slate-200/80 bg-white/60 py-6 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            Thế Giới Kỳ Diệu Của Tỉ Lệ Thuận Và Tỉ Lệ Nghịch · Toán 7 (Kết nối tri thức với cuộc sống)
          </span>
          <div className="flex items-center gap-4">
            <button onClick={() => setRoute("video1")} className="hover:text-slate-900 cursor-pointer">
              Video 1
            </button>
            <button onClick={() => setRoute("video2")} className="hover:text-slate-900 cursor-pointer">
              Video 2
            </button>
            <button onClick={() => setRoute("summary")} className="hover:text-slate-900 cursor-pointer">
              Tổng kết
            </button>
            <button onClick={() => setRoute("exercises")} className="hover:text-slate-900 cursor-pointer">
              Bài tập
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
