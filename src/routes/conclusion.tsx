import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";
import {
  Sparkles,
  Target,
  Trophy,
  Heart,
  Rocket,
  BookOpen,
  ArrowRight,
  Compass,
  Layers,
  Quote,
} from "lucide-react";

export const Route = createFileRoute("/conclusion")({
  head: () => ({
    meta: [
      { title: "Tổng kết — Nguyễn Minh Hoà" },
      {
        name: "description",
        content:
          "Trải nghiệm, bài học và thách thức khi xây dựng Portfolio Kỹ thuật số cho môn Nhập môn CNS và Ứng dụng AI.",
      },
    ],
  }),
  component: Conclusion,
});

/** Skill spotlight card data — each entry gets its own teal-family accent. */
const skills: {
  title: string;
  desc: string;
  icon: typeof Sparkles;
  color: string;
  soft: string;
}[] = [
  {
    title: "Prompt engineering",
    desc: "Hiểu rằng chất lượng input quyết định chất lượng output — vai trò, cấu trúc, ngữ cảnh.",
    icon: Sparkles,
    color: "#4A78B0",
    soft: "#DCEBF9",
  },
  {
    title: "Đánh giá nguồn",
    desc: "Phân biệt thông tin học thuật với nội dung trôi nổi — căn cứ vào tác giả, nhà xuất bản, peer-review.",
    icon: BookOpen,
    color: "#7FADD8",
    soft: "#E4EEFB",
  },
  {
    title: "Hợp tác số",
    desc: "Phối hợp công cụ (Trello + Docs + Drive + Discord) để chia việc và đồng bộ tiến độ.",
    icon: Rocket,
    color: "#A1C9F1",
    soft: "#EAF2FB",
  },
  {
    title: "Đạo đức AI",
    desc: "Sử dụng AI như cộng sự — không thay thế tư duy, luôn minh bạch và kiểm chứng.",
    icon: Heart,
    color: "#5687C0",
    soft: "#DCEBF9",
  },
];

const challenges: [string, string, typeof Compass, string, string][] = [
  ["Cân bằng AI ↔ tư duy", "Khi viết prompt cho các tác vụ học thuật, em phải luôn tự đặt câu hỏi trước rồi mới đối chiếu với AI.", Compass, "#4A78B0", "#DCEBF9"],
  ["Đồng bộ nhiều loại sản phẩm", "Văn bản, bảng, hình, video... tất cả được nhóm lại theo một hệ trục màu và bố cục thống nhất.", Layers, "#7FADD8", "#E4EEFB"],
  ["Đánh giá độ tin cậy nguồn", "Trong thời gian giới hạn, em thiết lập bộ 6 tiêu chí để chấm điểm nhanh 12 nguồn tham khảo.", Target, "#A1C9F1", "#EAF2FB"],
  ["Trình bày cho người ngoài ngành", "Chuyển ngôn ngữ chuyên ngành Kinh tế quốc tế sang cách nói trực quan, có ví dụ.", BookOpen, "#5687C0", "#DCEBF9"],
];

function Conclusion() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative background — pure blue family */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#A1C9F1]/35 blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-[#4A78B0]/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-[#DCEBF9]/60 blur-3xl" />
      </div>

      <SiteNav />
      <main className="flex-1 mx-auto max-w-6xl px-6 py-16 relative">
        {/* HERO — split layout with big statement + stats */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-[#4A78B0]/30 bg-white/85 backdrop-blur-xl shadow-[0_40px_100px_-30px_rgba(62,124,137,0.65)]">
            {/* left slate strip */}
            <div className="grid md:grid-cols-[1.2fr_1fr]">
              <div className="relative p-10 md:p-14">
                <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#4A78B0]/40 bg-white/80 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#4A78B0] shadow-md">
                  <Trophy size={14} strokeWidth={2.6} />
                  Tổng kết · Hành trình
                </div>
                <h1 className="mt-5 font-display text-5xl font-black tracking-tight md:text-7xl leading-[0.95] text-[#2E4E7A]">
                  Hành trình{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10 bg-gradient-to-r from-[#4A78B0] via-[#A1C9F1] to-[#2E4E7A] bg-clip-text text-transparent">
                      và cảm nhận
                    </span>
                    <span
                      aria-hidden
                      className="absolute -bottom-2 left-0 right-0 h-4 rounded-full bg-gradient-to-r from-[#A1C9F1]/60 via-[#A1C9F1]/60 to-[#4A78B0]/40 blur-lg"
                    />
                  </span>
                  <span className="text-[#4A78B0]">.</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#2E4E7A]/85 md:text-xl">
                  Không chỉ là bài tập tổng kết — đây là cơ hội để em nhìn lại toàn bộ hành trình
                  từ những thao tác cơ bản, đến tư duy có hệ thống về{" "}
                  <em className="text-[#4A78B0] font-semibold not-italic">cách công nghệ số và AI định hình việc học</em>.
                </p>
              </div>

              {/* right — stat mosaic */}
              <div className="relative bg-gradient-to-br from-[#DCEBF9] via-[#EAF2FB] to-[#A1C9F1] p-8 md:p-10 flex flex-col justify-center gap-4 border-t-2 md:border-t-0 md:border-l-2 border-dashed border-[#4A78B0]/25">
                {[
                  ["06", "Bài tập trọng tâm", "#4A78B0"],
                  ["12+", "Kỹ năng số tích luỹ", "#4A78B0"],
                  ["24h", "Tổng số giờ triển khai", "#2E4E7A"],
                  ["100%", "Nội dung do em kiểm chứng", "#2E4E7A"],
                ].map(([n, l, c]) => (
                  <div
                    key={l}
                    className="flex items-center gap-4 rounded-2xl border-2 border-white/80 bg-white/85 px-4 py-3 shadow-md backdrop-blur"
                  >
                    <div
                      className="font-display text-3xl font-black tabular-nums md:text-4xl"
                      style={{ color: c }}
                    >
                      {n}
                    </div>
                    <div className="flex-1">
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#2E4E7A]/60">
                        Chỉ số
                      </div>
                      <div className="font-display text-sm font-bold text-[#2E4E7A]">{l}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Insight card */}
        <Reveal>
          <section className="mt-14 relative rounded-[2rem] border-2 border-[#4A78B0]/25 bg-white/80 backdrop-blur px-8 py-8 md:px-12 md:py-10 shadow-lg overflow-hidden">
            <div aria-hidden className="absolute -top-8 -right-8 h-40 w-40 rounded-full bg-[#A1C9F1]/50 blur-2xl" />
            <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#4A78B0] to-[#2E4E7A] text-white shadow-lg">
                <Quote size={28} strokeWidth={2.4} />
              </div>
              <p className="text-lg leading-relaxed text-[#2E4E7A]/90 md:text-2xl font-display">
                Ban đầu các chủ đề tưởng chừng rời rạc — nhưng khi ghép lại,{" "}
                <span className="bg-gradient-to-r from-[#4A78B0] to-[#A1C9F1] bg-clip-text text-transparent font-black">
                  mọi kỹ năng đều bổ trợ lẫn nhau
                </span>{" "}
                và cùng phục vụ một mục tiêu duy nhất: <em className="text-[#4A78B0] not-italic font-semibold">học có chiến lược trong kỷ nguyên số</em>.
              </p>
            </div>
          </section>
        </Reveal>

        {/* SKILLS — bento grid */}
        <Reveal>
          <section className="mt-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#4A78B0]/40 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#4A78B0]">
                  <Sparkles size={12} strokeWidth={2.8} />
                  01 · Skills
                </div>
                <h2 className="mt-3 font-display text-3xl font-black tracking-tight md:text-5xl text-[#2E4E7A]">
                  Kỹ năng <span className="text-[#4A78B0]">quan trọng nhất</span>
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#2E4E7A]/70">
                Mỗi kỹ năng ứng với một mảng của portfolio và tương ứng với một sắc thái xanh riêng.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map(({ title, desc, icon: Icon, color, soft }, i) => (
                <div
                  key={title}
                  className="group relative overflow-hidden rounded-3xl border-2 bg-white/90 p-6 backdrop-blur-xl shadow-md transition hover:-translate-y-2 hover:shadow-2xl"
                  style={{ borderColor: color + "40" }}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
                    style={{ background: color }}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full blur-2xl opacity-40 transition-opacity group-hover:opacity-70"
                    style={{ background: color }}
                  />
                  <div className="relative flex items-center gap-3">
                    <span
                      className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-md ring-2 ring-white"
                      style={{ background: `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color} 55%, black))` }}
                    >
                      <Icon size={24} strokeWidth={2.4} />
                    </span>
                    <div>
                      <div
                        className="font-mono text-[10px] font-bold uppercase tracking-widest"
                        style={{ color }}
                      >
                        Skill · {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="font-display text-lg font-black text-[#2E4E7A] leading-tight">
                        {title}
                      </div>
                    </div>
                  </div>
                  <p className="relative mt-4 text-sm leading-relaxed text-[#2E4E7A]/80">{desc}</p>
                  <div
                    className="relative mt-5 h-1 w-16 rounded-full"
                    style={{ background: `linear-gradient(90deg, ${color}, ${soft})` }}
                  />
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* FAVORITE — feature spotlight */}
        <Reveal>
          <section className="mt-20">
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#4A78B0]/40 bg-gradient-to-br from-[#4A78B0] via-[#A1C9F1] to-[#2E4E7A] p-8 md:p-14 text-white shadow-[0_40px_100px_-24px_rgba(36,55,70,0.75)]">
              <div aria-hidden className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#A1C9F1]/25 blur-3xl" />
              <div aria-hidden className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-[#DCEBF9]/20 blur-3xl" />
              <div aria-hidden className="absolute inset-0 grid-tech opacity-15" />

              <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest backdrop-blur">
                    <Sparkles size={12} strokeWidth={2.8} />
                    Điểm tâm đắc nhất
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-black tracking-tight md:text-5xl leading-tight">
                    Sử dụng AI tạo sinh trong sáng tạo nội dung
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
                    Em thật sự thích quá trình biến một khái niệm kinh tế khô khan thành cẩm nang
                    ngắn, dễ thương, dễ hiểu. Trải nghiệm này cho em thấy công nghệ số có thể giúp
                    sinh viên Kinh tế quốc tế truyền đạt ý tưởng một cách sinh động hơn rất nhiều.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 md:min-w-[16rem]">
                  {[
                    ["Gemini", "Nội dung"],
                    ["Stable Diffusion", "Icon"],
                    ["Canva", "Dàn trang"],
                    ["Em", "Kiểm chứng"],
                  ].map(([name, role]) => (
                    <div
                      key={name}
                      className="rounded-2xl border-2 border-white/30 bg-white/10 p-3 backdrop-blur"
                    >
                      <div className="font-mono text-[9px] uppercase tracking-widest text-white/70">
                        {role}
                      </div>
                      <div className="mt-1 font-display text-sm font-black">{name}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* CHALLENGES — horizontal steps */}
        <Reveal>
          <section className="mt-20">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-1.5 w-10 rounded-full bg-gradient-to-r from-[#4A78B0] to-[#2E4E7A]" />
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#4A78B0]">
                  02 · Challenges
                </div>
                <h2 className="font-display text-3xl font-black tracking-tight md:text-4xl text-[#2E4E7A]">
                  Thách thức đã vượt qua
                </h2>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {challenges.map(([title, detail, Icon, color, soft], i) => (
                <div
                  key={title}
                  className="group relative overflow-hidden rounded-2xl border-2 bg-white/85 p-6 backdrop-blur shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                  style={{ borderColor: color + "40" }}
                >
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1.5" style={{ background: color }} />
                  <div aria-hidden className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-45 blur-2xl transition-opacity group-hover:opacity-70" style={{ background: soft }} />
                  <div className="relative flex items-start gap-4">
                    <div className="relative">
                      <span
                        className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-lg ring-4 ring-white"
                        style={{ background: `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color} 55%, black))` }}
                      >
                        <Icon size={22} strokeWidth={2.4} />
                      </span>
                      <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full font-mono text-[10px] font-black text-[#2E4E7A] shadow ring-2 ring-white" style={{ background: soft }}>
                        {i + 1}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-black text-[#2E4E7A] leading-tight">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2E4E7A]/80">{detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* THANKS */}
        <Reveal>
          <div className="mt-24 relative overflow-hidden rounded-[2.5rem] border-2 border-[#4A78B0]/40 bg-gradient-to-br from-[#DCEBF9] via-white to-[#A1C9F1] p-10 md:p-14 shadow-[0_40px_100px_-24px_rgba(62,124,137,0.55)]">
            <div aria-hidden className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#4A78B0]/20 blur-3xl" />
            <div aria-hidden className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#A1C9F1]/25 blur-3xl" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#4A78B0]/40 bg-white/80 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[#4A78B0] shadow">
                <Heart size={12} strokeWidth={2.8} fill="currentColor" />
                Lời cảm ơn
              </div>
              <h3 className="mt-5 font-display text-3xl font-black leading-tight md:text-5xl text-[#2E4E7A]">
                Cảm ơn thầy cô & bạn đọc <span className="text-[#4A78B0]">♡</span>
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#2E4E7A]/85 md:text-lg">
                Cảm ơn giảng viên đã thiết kế môn học vừa rộng vừa thực tiễn, và cảm ơn bạn đã dành
                thời gian xem qua Portfolio này. Mọi góp ý đều được trân trọng đón nhận.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/projects" className="btn-pixel">
                  ← Xem lại các dự án
                </Link>
                <Link to="/conclusion" className="btn-pixel btn-pixel--ghost inline-flex items-center gap-2">
                  ♡ Về đầu trang
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </main>
      <SiteFooter />
    </div>
  );
}
