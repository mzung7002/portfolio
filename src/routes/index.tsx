import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/portfolio";
import { Globe2, TrendingUp, Briefcase, Sparkles, ChevronDown } from "lucide-react";
import avatarAsset from "@/assets/avatar-idcard.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nguyễn Minh Hoà — Portfolio Kỹ thuật số" },
      {
        name: "description",
        content:
          "Portfolio Kỹ thuật số của Nguyễn Minh Hoà — sinh viên Kinh tế quốc tế, ĐH Kinh Tế — ĐHQGHN.",
      },
      { property: "og:title", content: "Nguyễn Minh Hoà — Portfolio Kỹ thuật số" },
      {
        property: "og:description",
        content:
          "Portfolio Kỹ thuật số của Nguyễn Minh Hoà — sinh viên Kinh tế quốc tế, ĐH Kinh Tế — ĐHQGHN.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [revealed, setRevealed] = useState(false);
  const revealRef = useRef<HTMLDivElement>(null);

  const handleReveal = () => {
    setRevealed(true);
    // Wait one frame so section is in DOM, then smooth-scroll to it.
    requestAnimationFrame(() => {
      setTimeout(() => {
        revealRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <main className="flex-1">
        <Hero onReveal={handleReveal} revealed={revealed} />
        <div
          ref={revealRef}
          aria-hidden={!revealed}
          className={`overflow-hidden transition-[max-height,opacity] duration-1000 ease-out ${
            revealed ? "max-h-[9000px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <div
            className={`transition-all duration-1000 ease-out ${
              revealed ? "translate-y-0 blur-0" : "translate-y-8 blur-sm"
            }`}
            style={{ transitionDelay: revealed ? "150ms" : "0ms" }}
          >
            <About />
            <Future />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero({ onReveal, revealed }: { onReveal: () => void; revealed: boolean }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-20 h-[26rem] w-[26rem] rounded-full bg-[#A1C9F1]/55 blur-3xl" />
        <div className="absolute top-1/4 right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-[#FFC9B5]/55 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#FFE3A8]/55 blur-3xl" />
        <div className="absolute top-1/2 left-[45%] h-40 w-40 rounded-full bg-[#C7F0DB]/70 blur-2xl" />
        <div className="absolute bottom-10 right-1/4 h-56 w-56 rounded-full bg-[#F5C2D6]/50 blur-3xl" />
      </div>
      <div className="absolute inset-0 grain pointer-events-none opacity-40" />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/85 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-primary shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            ✿ Xin chào ~
          </div>
          <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-balance md:text-7xl">
            Em là{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#4A78B0] via-[#7FADD8] to-[#A1C9F1] bg-clip-text text-transparent">Nguyễn Minh Hoà</span>
              <span aria-hidden className="absolute -bottom-1 left-0 right-0 h-3 rounded-full bg-primary/25 blur-md" />
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80 md:text-xl">
            Portfolio môn <em className="text-foreground">Nhập môn Công nghệ số và Ứng dụng AI</em>.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/projects" className="btn-pixel btn-pixel--lg group">
              ✿ Xem các dự án
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link to="/conclusion" className="btn-pixel btn-pixel--ghost text-base">
              ♡ Tổng kết
            </Link>
          </div>

          <button
            type="button"
            onClick={onReveal}
            aria-expanded={revealed}
            className={`reveal-cta group mt-8 relative inline-flex items-center gap-3 rounded-2xl px-6 py-4 font-display text-base font-black tracking-tight text-white shadow-[0_20px_45px_-14px_color-mix(in_oklab,var(--primary)_70%,transparent)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_55px_-14px_color-mix(in_oklab,var(--primary)_85%,transparent)] focus:outline-none focus:ring-4 focus:ring-primary/30 ${revealed ? "opacity-80" : ""}`}
            style={{
              background: revealed
                ? "linear-gradient(135deg, #7FADD8, #A1C9F1)"
                : "linear-gradient(135deg, #4A78B0 0%, #A1C9F1 55%, #E8D5A3 100%)",
            }}
          >
            {!revealed && (
              <span aria-hidden className="absolute -inset-1 -z-10 rounded-2xl opacity-70 blur-xl transition-opacity group-hover:opacity-100" style={{ background: "linear-gradient(135deg, #A1C9F1, #E8D5A3)" }} />
            )}
            <span className={`grid h-8 w-8 place-items-center rounded-xl bg-white/25 backdrop-blur ${revealed ? "" : "animate-pulse"}`}>
              <ChevronDown size={18} strokeWidth={3} className={`transition-transform duration-500 ${revealed ? "rotate-180" : "group-hover:translate-y-0.5"}`} />
            </span>
            <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
              {revealed ? "Đã mở thẻ · Cuộn xuống nhé" : "Bấm vào thẻ ID để xem thêm"}
            </span>
            {!revealed && (
              <span className="ml-1 rounded-full bg-white/95 px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-widest text-primary shadow-sm">
                New ✨
              </span>
            )}
          </button>
        </div>

        <aside className="md:col-span-5 flex md:justify-end">
          <div className="relative w-full max-w-[36rem]">
            {/* Decorative pastel blobs behind card */}
            <div aria-hidden className="pointer-events-none absolute -inset-8 -z-10">
              <div className="absolute -top-8 -left-8 h-48 w-48 rounded-full bg-primary/30 blur-3xl" />
              <div className="absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-[#B9D6F3]/50 blur-3xl" />
              <div className="absolute top-1/2 -right-14 h-32 w-32 rounded-full bg-[#DCEBF9]/70 blur-2xl" />
            </div>

            <button
              type="button"
              onClick={onReveal}
              aria-label="Mở phần About Me và Định hướng tương lai"
              aria-expanded={revealed}
              className="block w-full text-left"
            >
            <div className={`group relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 shadow-[0_40px_80px_-24px_color-mix(in_oklab,var(--primary)_60%,transparent)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_52px_100px_-28px_color-mix(in_oklab,var(--primary)_75%,transparent)] cursor-pointer ${revealed ? "ring-2 ring-primary/40" : ""}`}>
              {/* Click hint chip */}
              <div className={`absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-primary shadow-md transition ${revealed ? "opacity-0" : "opacity-100 animate-pulse"}`}>
                <ChevronDown size={11} /> Bấm để mở
              </div>

              {/* Top color band */}
              <div className="relative h-32 bg-gradient-to-r from-primary via-[color-mix(in_oklab,var(--primary)_75%,white)] to-accent">
                <div className="absolute inset-0 grain opacity-30" />
                <div className="absolute inset-x-0 top-3 flex items-center justify-between px-5">
                  <div className="flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-primary shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    Student ID Card
                  </div>
                  <div className="rounded-full bg-black/85 px-3 py-1.5 font-mono text-[11px] font-bold text-white shadow-md">
                    #{profile.studentId}
                  </div>
                </div>
                {/* barcode strip */}
                <div className="absolute inset-x-6 bottom-3 flex h-3 items-end gap-[2px] opacity-70">
                  {Array.from({ length: 38 }).map((_, i) => (
                    <span key={i} className="w-[2px] rounded-sm bg-white/85" style={{ height: `${40 + ((i * 37) % 60)}%` }} />
                  ))}
                </div>
              </div>

              {/* Avatar — 40% bigger, breaks the band */}
              <div className="relative -mt-20 flex justify-center px-6">
                <div className="relative h-40 w-40 overflow-hidden rounded-full ring-[6px] ring-white shadow-[0_28px_54px_-16px_color-mix(in_oklab,var(--primary)_65%,transparent)]">
                  <img
                    src={avatarAsset.url}
                    alt={`Ảnh chân dung ${profile.name}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <span className="absolute bottom-1 right-1 grid h-8 w-8 place-items-center rounded-full bg-white text-[15px] shadow-md ring-2 ring-white">✿</span>
                </div>
              </div>

              {/* Name + role */}
              <div className="px-8 pt-5 pb-4 text-center">
                <div className="font-display text-3xl font-bold tracking-tight text-foreground">
                  {profile.name}
                </div>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Kinh tế quốc tế · K.QH-2025
                </div>
              </div>

              {/* Info footer — richer with more fields */}
              <div className="mx-5 mb-5 rounded-[1.25rem] bg-gradient-to-br from-white to-primary/5 p-5 ring-1 ring-primary/10">
                <div className="grid grid-cols-3 divide-x divide-dashed divide-primary/25 text-center">
                  <div className="px-2">
                    <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">Trường</div>
                    <div className="mt-1 text-sm font-black text-foreground">UEB</div>
                    <div className="font-mono text-[9px] text-muted-foreground">VNU</div>
                  </div>
                  <div className="px-2">
                    <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">Khoá</div>
                    <div className="mt-1 text-sm font-black text-foreground">QH-2025</div>
                    <div className="font-mono text-[9px] text-muted-foreground">2025 → 2029</div>
                  </div>
                  <div className="px-2">
                    <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">Môn</div>
                    <div className="mt-1 text-sm font-black text-primary">AI · CNS</div>
                    <div className="font-mono text-[9px] text-muted-foreground">Cuối kì</div>
                  </div>
                </div>
                <div className="mt-4 border-t border-dashed border-primary/20 pt-4">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">Email</div>
                  <div className="mt-0.5 truncate text-[12px] font-semibold text-foreground/85">{profile.email}</div>
                </div>

              </div>
            </div>
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}




function About() {
  return (
    <Reveal>
      <section id="about" className="relative border-b border-border bg-gradient-to-br from-muted/30 via-background to-primary/5 overflow-hidden">
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              01 — About Me
            </div>
            <h2 className="mt-4 font-display text-4xl font-black tracking-tight md:text-6xl leading-[0.95]">
              About{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-primary">Me</span>
                <span aria-hidden className="absolute -bottom-1 left-0 right-0 h-3 rounded-full bg-primary/25 blur-md" />
              </span>
              <span className="text-primary">.</span>
            </h2>
            <p className="mt-3 font-mono text-sm text-muted-foreground">
              Hi there ✨ — <span className="text-foreground/80">let em introduce myself</span>
            </p>



          </div>
          <div className="md:col-span-7 space-y-8">
            <p className="text-lg leading-relaxed text-foreground/90 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-2 first-letter:float-left first-letter:leading-none">
              {profile.about}
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Card 1 — teal, elevated */}
              <div className="group relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/15 via-white to-accent/25 p-6 shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--primary)_70%,transparent)] transition hover:-translate-y-1 hover:shadow-[0_28px_50px_-24px_color-mix(in_oklab,var(--primary)_80%,transparent)]">
                <div aria-hidden className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full bg-primary/25 blur-2xl" />
                <div className="relative flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-lg text-primary-foreground shadow-md">
                    🌸
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-primary/80">
                      02 · Học tập
                    </div>
                    <h3 className="font-display text-base font-bold text-foreground">
                      Mục tiêu học tập
                    </h3>
                  </div>
                </div>
                <ul className="relative mt-5 space-y-3 text-sm text-foreground/85">
                  {profile.goals.map((g, i) => (
                    <li key={g} className="flex gap-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-primary/15 font-mono text-[10px] font-bold text-primary">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed">{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card 2 — warm coral, contrasting */}
              <div className="group relative overflow-hidden rounded-2xl border border-[var(--warm)]/35 bg-gradient-to-br from-[var(--sun)]/25 via-white to-[var(--warm)]/25 p-6 shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--warm)_70%,transparent)] transition hover:-translate-y-1 hover:shadow-[0_28px_50px_-24px_color-mix(in_oklab,var(--warm)_80%,transparent)] sm:mt-8">
                <div aria-hidden className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[var(--warm)]/25 blur-2xl" />
                <div className="relative flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--warm)] text-lg text-[var(--warm-foreground)] shadow-md">
                    ✦
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--warm-foreground)]/70">
                      03 · Portfolio
                    </div>
                    <h3 className="font-display text-base font-bold text-foreground">
                      Mục tiêu Portfolio
                    </h3>
                  </div>
                </div>
                <ul className="relative mt-5 space-y-3 text-sm text-foreground/85">
                  {profile.portfolioGoals.map((g, i) => (
                    <li key={g} className="flex gap-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[var(--warm)]/20 font-mono text-[10px] font-bold text-[var(--warm-foreground)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed">{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

function Future() {
  const pillars: { icon: typeof Globe2; title: string; desc: string; color: string; soft: string }[] = [
    { icon: Globe2,     title: "Toàn cầu",  desc: "Thị trường quốc tế & chuỗi cung ứng",   color: "#A1C9F1", soft: "#DCEBF9" },
    { icon: TrendingUp, title: "Phân tích", desc: "Dữ liệu vĩ mô, tài chính, thương mại",  color: "#7FCDB0", soft: "#DFF5EA" },
    { icon: Briefcase,  title: "Sự nghiệp", desc: "Xuất nhập khẩu · Logistics · FDI",       color: "#F5B87A", soft: "#FCE7CE" },
    { icon: Sparkles,   title: "Công nghệ", desc: "AI + dữ liệu cho quyết định kinh tế",    color: "#E88AAB", soft: "#FADDE7" },
  ];
  const roadmap: { phase: string; year: string; headline: string; detail: string; color: string }[] = [
    { phase: "Năm 1–2",         year: "2025 → 2027", headline: "Nền tảng vững", detail: "Kinh tế học, ngoại ngữ (Anh + 1 ngoại ngữ 2), kỹ năng số và tư duy dữ liệu.", color: "#A1C9F1" },
    { phase: "Năm 3",           year: "2027 → 2028", headline: "Thực chiến",    detail: "Thực tập tại doanh nghiệp xuất nhập khẩu / logistics / ngân hàng thương mại quốc tế.", color: "#7FCDB0" },
    { phase: "Năm 4",           year: "2028 → 2029", headline: "Chuyên sâu",    detail: "Khoá luận về thương mại quốc tế thời AI, chứng chỉ CFA I hoặc chuyên ngành hải quan.", color: "#F5B87A" },
    { phase: "Sau tốt nghiệp",  year: "2029 →",      headline: "Bước ra thế giới", detail: "Chuyên viên phân tích thị trường quốc tế → mục tiêu Master ở nước ngoài.", color: "#E88AAB" },
  ];

  return (
    <Reveal>
      <section id="future" className="relative overflow-hidden border-b border-border bg-background">
        {/* Soft aurora background */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#B9D6F3]/50 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[22rem] w-[22rem] rounded-full bg-[#F5B87A]/35 blur-3xl" />
          <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-[#7FCDB0]/35 blur-3xl" />
          <div className="absolute top-10 right-10 h-64 w-64 rounded-full bg-[#E88AAB]/25 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-24">
          {/* Header */}
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-primary shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                04 — Future Vision
              </div>
              <h2 className="mt-5 font-display text-4xl font-black tracking-tight md:text-6xl leading-[0.95]">
                Định hướng <span className="text-primary">tương lai</span>
                <span className="text-primary">.</span>
              </h2>
              <p className="mt-4 max-w-xl text-lg text-foreground/75">
                Em chọn <strong className="text-primary">Kinh tế quốc tế</strong> vì tin rằng thương mại toàn cầu và công nghệ số sẽ là hai đòn bẩy lớn nhất của thế hệ mình.
              </p>
            </div>
            <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-[#B9D6F3] to-[#A1C9F1] px-5 py-3.5 text-primary-foreground shadow-[0_18px_36px_-14px_color-mix(in_oklab,var(--primary)_60%,transparent)]">
              <div className="font-mono text-[10px] uppercase tracking-widest opacity-70">Mục tiêu 2029</div>
              <div className="font-display text-lg font-black">Chuyên viên Kinh tế Quốc tế</div>
            </div>
          </div>

          {/* ============ Interconnected canvas ============ */}
          <div className="relative mt-16">
            {/* Vertical spine that links pillars → roadmap → manifesto */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 md:block"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 0%, #A1C9F1 12%, #B9D6F3 40%, #E8D5A3 70%, #7FADD8 92%, transparent 100%)",
              }}
            />

            {/* --- Pillars: four cores of the vision, connected --- */}
            <div className="relative">
              <div className="mb-8 flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary font-mono text-xs font-black text-primary-foreground shadow-md">01</span>
                <h3 className="font-display text-xl font-black tracking-tight md:text-2xl">Bốn trụ cột định hướng</h3>
                <span className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {pillars.map(({ icon: Icon, title, desc, color, soft }, i) => (
                  <div
                    key={title}
                    className="group relative overflow-hidden rounded-3xl border border-white bg-white/90 p-5 backdrop-blur-sm transition duration-300 hover:-translate-y-1.5"
                    style={{
                      borderColor: color + "80",
                      boxShadow: `0 18px 40px -22px ${color}, inset 0 0 0 1px ${color}22`,
                    }}
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full opacity-70 blur-2xl transition-opacity group-hover:opacity-100"
                      style={{ background: soft }}
                    />
                    <div className="relative flex items-start justify-between">
                      <span
                        className="grid h-11 w-11 place-items-center rounded-2xl shadow-md"
                        style={{ background: color, color: "#3A4A6B" }}
                      >
                        <Icon size={20} strokeWidth={2.4} />
                      </span>
                      <span className="font-mono text-[10px] font-bold tracking-widest text-foreground/40">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="relative mt-4 font-display text-lg font-black text-foreground">{title}</div>
                    <p className="relative mt-1 text-sm leading-relaxed text-foreground/70">{desc}</p>
                    <div
                      className="mt-4 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-full"
                      style={{ background: color }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Bridge — connects pillars to roadmap visually */}
            <div className="relative my-14 flex items-center justify-center">
              <div className="h-px w-24 bg-gradient-to-r from-transparent to-primary/40" />
              <div className="mx-3 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-white text-primary shadow-md">
                <ArrowDown />
              </div>
              <div className="h-px w-24 bg-gradient-to-l from-transparent to-primary/40" />
            </div>

            {/* --- Roadmap: zig-zag timeline with real thread --- */}
            <div className="relative">
              <div className="mb-8 flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary font-mono text-xs font-black text-primary-foreground shadow-md">02</span>
                <h3 className="font-display text-xl font-black tracking-tight md:text-2xl">Lộ trình 4 năm + 1</h3>
                <span className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
              </div>

              <ol className="relative space-y-6">
                {/* connecting line for mobile */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-[19px] top-2 bottom-2 w-px md:hidden"
                  style={{
                    background:
                      "linear-gradient(to bottom, #A1C9F1, #B9D6F3, #E8D5A3, #7FADD8)",
                  }}
                />
                {roadmap.map(({ phase, year, headline, detail, color }, i) => {
                  const leftSide = i % 2 === 0;
                  return (
                    <li
                      key={phase}
                      className={`relative md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6`}
                    >
                      {/* left slot */}
                      <div className={`hidden md:block ${leftSide ? "" : "invisible"}`}>
                        {leftSide && (
                          <RoadmapCard color={color} phase={phase} year={year} headline={headline} detail={detail} index={i} align="right" />
                        )}
                      </div>
                      {/* center node */}
                      <div className="relative flex items-center gap-4 md:justify-center">
                        <span
                          className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full text-[13px] font-black text-[#3A4A6B] shadow-[0_8px_18px_-6px_rgba(58,74,107,0.35)] ring-4 ring-white"
                          style={{ background: color }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {/* mobile card next to node */}
                        <div className="md:hidden flex-1">
                          <RoadmapCard color={color} phase={phase} year={year} headline={headline} detail={detail} index={i} align="left" />
                        </div>
                      </div>
                      {/* right slot */}
                      <div className={`hidden md:block ${leftSide ? "invisible" : ""}`}>
                        {!leftSide && (
                          <RoadmapCard color={color} phase={phase} year={year} headline={headline} detail={detail} index={i} align="left" />
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Bridge */}
            <div className="relative my-14 flex items-center justify-center">
              <div className="h-px w-24 bg-gradient-to-r from-transparent to-primary/40" />
              <div className="mx-3 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-white text-primary shadow-md">
                <ArrowDown />
              </div>
              <div className="h-px w-24 bg-gradient-to-l from-transparent to-primary/40" />
            </div>

            {/* --- Manifesto — flows out of the timeline --- */}
            <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-gradient-to-br from-[#B9D6F3] via-white to-[#E4EEFB] p-8 shadow-[0_30px_70px_-24px_color-mix(in_oklab,var(--primary)_60%,transparent)] md:p-12">
              <div aria-hidden className="absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#A1C9F1]/50 blur-3xl" />
              <div aria-hidden className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[#7FADD8]/40 blur-3xl" />
              <div className="relative flex items-start gap-4">
                <span className="hidden sm:grid h-10 w-10 place-items-center rounded-full bg-white/80 font-mono text-xs font-black text-primary shadow-md">
                  03
                </span>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-primary">Cam kết cá nhân</div>
                  <p className="mt-4 font-display text-2xl font-black leading-snug text-foreground md:text-4xl">
                    "Trở thành cầu nối giữa Việt Nam và thị trường quốc tế — bằng dữ liệu, ngoại ngữ và tư duy công nghệ."
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Dữ liệu", "Ngoại ngữ", "Công nghệ", "Bản lĩnh"].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-primary/40 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

function RoadmapCard({
  color,
  phase,
  year,
  headline,
  detail,
  index,
  align,
}: {
  color: string;
  phase: string;
  year: string;
  headline: string;
  detail: string;
  index: number;
  align: "left" | "right";
}) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border bg-white/95 p-5 backdrop-blur-sm transition duration-300 hover:-translate-y-1"
      style={{
        borderColor: color + "88",
        boxShadow: `0 20px 40px -24px ${color}, inset 0 0 0 1px ${color}22`,
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-1"
        style={{ background: color, [align === "right" ? "right" : "left"]: 0 } as React.CSSProperties}
      />
      <div className="relative flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2">
          <span
            className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#3A4A6B]"
            style={{ background: color + "55" }}
          >
            {phase}
          </span>
          <span className="font-mono text-[10px] font-bold text-foreground/50">{year}</span>
        </div>
        <span className="font-mono text-3xl font-black leading-none" style={{ color: color, opacity: 0.6 }}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="relative mt-2 font-display text-lg font-black text-foreground">{headline}</div>
      <p className="relative mt-1.5 text-sm leading-relaxed text-foreground/70">{detail}</p>
    </div>
  );
}

function ArrowDown() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}

