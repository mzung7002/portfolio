import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";
import { projects, principles, chapterThemes, previewByNum, type Project } from "@/data/portfolio";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { iconByChapter, IcSpark } from "@/components/ChapterIcon";
import type { ReactNode } from "react";

/** Map a reliability label to a CSS badge variant. */
function trustBadge(level: string): string {
  switch (level) {
    case "Rất cao":   return "badge-trust-1";
    case "Cao":       return "badge-trust-2";
    case "Khá":       return "badge-trust-3";
    case "Trung bình":return "badge-trust-4";
    default:          return "badge-trust-3";
  }
}

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }): { project: Project } => {
    const p = projects.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return { project: p };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.title} — Nguyễn Minh Hoà` },
          { name: "description", content: loaderData.project.short },
          { property: "og:title", content: loaderData.project.title },
          { property: "og:description", content: loaderData.project.short },
        ]
      : [],
  }),

  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <main className="flex-1 mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl font-bold">Không tìm thấy bài tập</h1>
        <Link to="/projects" className="mt-6 inline-block text-primary hover:underline">
          ← Quay lại danh sách dự án
        </Link>
      </main>
      <SiteFooter />
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <main className="flex-1 mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Đã xảy ra lỗi</h1>
        <p className="mt-4 text-muted-foreground">{error.message}</p>
        <button onClick={reset} className="mt-6 text-primary hover:underline">
          Thử lại
        </button>
      </main>
      <SiteFooter />
    </div>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData() as { project: Project };
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];
  const theme = chapterThemes[project.num];
  const Icon = iconByChapter[project.num];

  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="project-bg" aria-hidden="true" />
      <div className="project-bg-grid" aria-hidden="true" />

      <SiteNav />
      <main
        className="flex-1 relative z-10"
        style={{
          ["--primary" as string]: theme.ink,
          ["--accent" as string]: theme.accent,
          ["--warm" as string]: theme.accent,
          ["--warm-foreground" as string]: theme.ink,
          ["--sun" as string]: theme.soft,
          ["--border" as string]: `${theme.ink}33`,
        }}
      >
        <header
          className="relative overflow-hidden border-b text-foreground"
          style={{
            background: `linear-gradient(135deg, ${theme.soft} 0%, #ffffff 55%, ${theme.accent}22 100%)`,
            borderColor: `${theme.ink}33`,
          }}
        >
          <div className="absolute inset-0 grid-tech opacity-10" />
          {Icon ? (
            <div className="absolute right-[-30px] top-1/2 -translate-y-1/2 hidden md:block opacity-80">
              <Icon size={320} />
            </div>
          ) : null}

          <div className="relative mx-auto max-w-4xl px-6 py-20">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest hover:opacity-70"
              style={{ color: theme.ink }}
            >
              <ArrowLeft size={14} /> Tất cả dự án
            </Link>
            <div className="mt-6 flex items-baseline gap-4">
              <span className="font-mono text-6xl font-black" style={{ color: theme.ink }}>
                0{project.num}
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {project.chapter}
              </span>
            </div>
            <h1 className="mt-4 font-display text-4xl font-black leading-tight md:text-5xl text-foreground">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-foreground/80">{project.short}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full px-3 py-1 font-sans text-xs font-semibold shadow-sm"
                  style={{ backgroundColor: theme.soft, color: theme.ink, border: `1px solid ${theme.ink}33` }}
                >
                  {t}
                </span>
              ))}
            </div>

            {project.hasFile && project.file && (
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={project.file}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-theme"
                  style={{ ["--btn-bg" as string]: theme.ink }}
                  download
                >
                  <Download size={16} />
                  Tải báo cáo (.docx)
                </a>
                <a
                  href="#preview"
                  className="btn-theme-ghost"
                  style={{ ["--btn-bg" as string]: theme.ink }}
                >
                  <FileText size={16} />
                  Xem bản đầy đủ
                </a>
              </div>
            )}
          </div>
        </header>

        {previewByNum[project.num] && (
          <section id="preview" className="mx-auto max-w-5xl px-6 pt-12">
            <div className="mb-4 flex items-center gap-3">
              <span
                className="grid h-9 w-9 place-items-center rounded-xl text-white shadow-md"
                style={{ backgroundColor: theme.ink }}
              >
                <FileText size={18} />
              </span>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: theme.ink }}>
                  Bản xem trước
                </div>
                <h2 className="font-display text-2xl font-black tracking-tight">Đọc trực tiếp file bài tập</h2>
              </div>
            </div>
            <div
              className="overflow-hidden rounded-2xl border shadow-2xl"
              style={{ borderColor: `${theme.ink}33`, background: "#ffffff" }}
            >
              <iframe
                src={previewByNum[project.num]}
                title={`${project.title} — bản xem trước`}
                className="h-[85vh] w-full bg-white block"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-center text-xs" style={{ color: `${theme.ink}99` }}>
              Nếu bản xem trước không hiển thị đầy đủ, hãy dùng nút "Tải báo cáo" phía trên để tải file .docx.
            </p>
          </section>
        )}

        <article
          className="mx-auto max-w-3xl px-6 py-16 space-y-16"
          style={{
            ["--theme-ink" as string]: theme.ink,
            ["--theme-accent" as string]: theme.accent,
            ["--theme-soft" as string]: theme.soft,
          }}
        >
          <ProjectBody slug={project.slug} />
        </article>

        <nav className="mx-auto max-w-4xl px-6 pb-24">
          <div className="grid gap-6 sm:grid-cols-2">
            {prev ? (
              <Link
                to="/projects/$slug"
                params={{ slug: prev.slug }}
                className="block rounded-2xl border-2 p-5 transition hover:-translate-y-1"
                style={{
                  borderColor: `${theme.ink}55`,
                  background: theme.soft,
                  boxShadow: `0 12px 30px -18px ${theme.ink}`,
                }}
              >
                <div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: theme.ink }}>
                  ◀ Bài trước · 0{prev.num}
                </div>
                <div className="mt-1.5 font-display font-bold leading-snug" style={{ color: theme.ink }}>
                  {prev.title}
                </div>
              </Link>
            ) : <div />}
            {next ? (
              <Link
                to="/projects/$slug"
                params={{ slug: next.slug }}
                className="block rounded-2xl border-2 p-5 text-right transition hover:-translate-y-1"
                style={{
                  borderColor: `${theme.ink}55`,
                  background: theme.soft,
                  boxShadow: `0 12px 30px -18px ${theme.ink}`,
                }}
              >
                <div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: theme.ink }}>
                  Bài tiếp · 0{next.num} ▶
                </div>
                <div className="mt-1.5 font-display font-bold leading-snug" style={{ color: theme.ink }}>
                  {next.title}
                </div>
              </Link>
            ) : <div />}
          </div>
        </nav>

      </main>
      <SiteFooter />
    </div>
  );
}

function Section({ title, icon, children, variant }: { title: string; icon?: ReactNode; children: ReactNode; variant?: "summary" | "default" }) {
  const isSummary = variant === "summary";
  return (
    <Reveal className="mb-12 block">
      <section>
        <div className="mb-5 flex items-center gap-3">
          {icon ? (
            <span
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-md ring-2 ring-white"
              style={{
                background: isSummary
                  ? "linear-gradient(135deg, var(--theme-ink, var(--primary)), color-mix(in oklab, var(--theme-accent, var(--primary)) 55%, black))"
                  : "linear-gradient(135deg, var(--theme-ink, var(--primary)), color-mix(in oklab, var(--theme-accent, var(--primary)) 70%, white))",
              }}
            >
              {icon}
            </span>
          ) : (
            <span className="h-1 w-8 rounded-full" style={{ background: "linear-gradient(90deg, var(--theme-ink, var(--primary)), var(--theme-accent, var(--primary)))" }} />
          )}
          <h2 className="font-display text-2xl font-black tracking-tight" style={isSummary ? { color: "var(--theme-ink, var(--primary))" } : undefined}>
            {title}
          </h2>
          <span className="hidden sm:block h-px flex-1" style={{ background: "linear-gradient(90deg, color-mix(in oklab, var(--theme-ink, var(--primary)) 45%, transparent), transparent)" }} />
        </div>
        {isSummary ? (
          <div className="summary-callout">
            <div className="prose-content space-y-4 text-foreground/90 leading-relaxed text-base md:text-lg">
              {children}
            </div>
          </div>
        ) : (
          <div className="prose-content space-y-4 text-foreground/90 leading-relaxed">
            {children}
          </div>
        )}
      </section>
    </Reveal>
  );
}

function Bullet({ items }: { items: string[] }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {items.map((i, n) => (
        <div
          key={i}
          className="flex gap-3 rounded-xl border border-primary/25 px-4 py-3 text-sm leading-relaxed backdrop-blur transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
          style={{ background: "linear-gradient(135deg, color-mix(in oklab, var(--theme-soft, var(--accent)) 60%, white) 0%, white 100%)" }}
        >
          <span
            className="grid h-6 w-6 shrink-0 place-items-center rounded-lg font-mono text-[10px] font-black text-white shadow-sm"
            style={{ background: "var(--theme-ink, var(--primary))" }}
          >
            {String(n + 1).padStart(2, "0")}
          </span>
          <span className="text-foreground/90">{i}</span>
        </div>
      ))}
    </div>
  );
}

/** Numbered step card. */
function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="space-y-3">
      {items.map(([n, t]) => (
        <li
          key={n}
          className="flex gap-4 rounded-xl border border-primary/20 p-4 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md"
          style={{ background: "linear-gradient(120deg, color-mix(in oklab, var(--theme-soft, var(--accent)) 55%, white), white 70%)" }}
        >
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg font-mono text-sm font-black text-white shadow-md"
            style={{ background: "linear-gradient(135deg, var(--theme-ink, var(--primary)), color-mix(in oklab, var(--theme-accent, var(--primary)) 55%, black))" }}
          >
            {n}
          </span>
          <span className="pt-1 text-sm leading-relaxed text-foreground/90">{t}</span>
        </li>
      ))}
    </ol>
  );
}

function ProjectBody({ slug }: { slug: string }) {
  switch (slug) {
    case "bai-1":
      return (
        <>
          <Section title="Mục tiêu" icon={<IcSpark className="text-white" />} variant="summary">
            <p>
              Thực hành 12 thao tác cơ bản trên <span className="pixel-mark font-semibold">File Explorer</span> của Windows: tạo cây thư mục, đổi tên, sao chép, di chuyển, xoá và khôi phục tệp tin — nền tảng cho mọi kỹ năng số sau này.
            </p>
          </Section>

          <Section title="Cấu trúc thư mục đã dựng">
            <div className="overflow-hidden rounded-xl border-2 border-[color:var(--ink)] bg-[color:var(--ink)] shadow-[6px_6px_0_0_var(--primary)]">
              <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
                <span className="ml-2 font-mono text-xs text-white/60">D:\ThucHanh_NguyenMinhHoa</span>
              </div>
              <pre className="overflow-x-auto p-5 text-sm font-mono leading-relaxed text-white"><span className="text-primary">ThucHanh_NguyenMinhHoa/</span>{"\n├── "}<span className="text-accent">TaiLieu/</span>{"\n│   └── "}<span className="text-white/85">GhiChuQuanTrong.txt</span>{"\n├── "}<span className="text-white/85">GhiChuQuanTrong.txt</span>{"\n└── "}<span className="text-white/85">DiChuyen.txt</span></pre>
            </div>
          </Section>

          <Section title="12 bước thao tác đã thực hiện">
            <TwelveSteps
              phases={[
                {
                  title: "Khởi động",
                  hint: "Mở File Explorer & định vị vị trí làm việc",
                  steps: [
                    ["01", "Mở File Explorer bằng phím Windows + E."],
                    ["02", "Truy cập ổ D: (hoặc Documents nếu chỉ có ổ C:)."],
                    ["03", "Tạo thư mục ThucHanh_NguyenMinhHoa và Enter."],
                  ],
                },
                {
                  title: "Tạo & đặt tên",
                  hint: "Tạo tệp mới rồi rename gọn gàng",
                  steps: [
                    ["04", "Nhấp đúp mở thư mục vừa tạo."],
                    ["05", "New → Text Document, tạo tệp GhiChu.txt."],
                    ["06", "Rename thành GhiChuQuanTrong.txt."],
                  ],
                },
                {
                  title: "Sao chép & di chuyển",
                  hint: "Copy / Cut để tổ chức lại dữ liệu",
                  steps: [
                    ["07", "Tạo thư mục con TaiLieu trong thư mục gốc."],
                    ["08", "Copy (Ctrl+C, Ctrl+V) tệp GhiChuQuanTrong.txt vào TaiLieu."],
                    ["09", "Tạo DiChuyen.txt rồi Cut (Ctrl+X) sang TaiLieu."],
                  ],
                },
                {
                  title: "Xoá & khôi phục",
                  hint: "Phân biệt xoá thường và xoá vĩnh viễn",
                  steps: [
                    ["10", "Xoá GhiChuQuanTrong.txt trong TaiLieu → Recycle Bin."],
                    ["11", "Shift + Delete DiChuyen.txt để xoá vĩnh viễn."],
                    ["12", "Mở Recycle Bin, Restore GhiChuQuanTrong.txt về vị trí cũ."],
                  ],
                },
              ]}
            />
          </Section>


          <Section title="Kết luận">
            <p>
              Việc phân tách <code className="font-mono text-primary">TaiLieu/</code> khỏi thư mục gốc giúp em tránh trộn lẫn tệp thao tác và tệp lưu trữ. Phân biệt rõ giữa <em>xoá thường</em> (còn khôi phục được) và <em>xoá vĩnh viễn</em> là kỹ năng quan trọng để không mất dữ liệu ngoài ý muốn.
            </p>
          </Section>
        </>
      );

    case "bai-2":
      return (
        <>
          <Section title="Chủ đề nghiên cứu" icon={<IcSpark className="text-white" />} variant="summary">
            <p>
              <strong>Tác động của toàn cầu hoá thương mại đến tăng trưởng kinh tế</strong> ở các quốc gia đang phát triển — một trong những vấn đề nền tảng của ngành Kinh tế quốc tế.
            </p>
          </Section>

          <Section title="Nguồn dữ liệu & từ khoá">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Google Scholar · Microsoft Academic", "CSDL học thuật"],
                ["World Bank · IMF · WTO", "Báo cáo tổ chức quốc tế"],
                ['"trade globalization economic growth"', "Từ khoá tiếng Anh"],
                ['"toàn cầu hoá thương mại và tăng trưởng"', "Từ khoá tiếng Việt"],
              ].map(([q, d]) => (
                <div key={q} className="rounded-lg border border-primary/20 bg-white/70 p-4 backdrop-blur">
                  <code className="font-mono text-sm text-primary">{q}</code>
                  <div className="mt-1 text-xs text-muted-foreground">{d}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Bảng đánh giá 12 nguồn tham khảo">
            <div className="overflow-x-auto rounded-xl border border-primary/20 bg-white/70 backdrop-blur">
              <table className="w-full text-sm">
                <thead className="bg-primary/10 text-primary">
                  <tr>
                    <th className="px-3 py-2 text-left">Nguồn</th>
                    <th className="px-3 py-2 text-left">Loại</th>
                    <th className="px-3 py-2 text-left">Cập nhật</th>
                    <th className="px-3 py-2 text-left">Độ tin cậy</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Frankel & Romer (1999)", "Bài báo · American Economic Review", "Cũ", "Rất cao"],
                    ["Dollar & Kraay (2004)", "Bài báo · Economic Journal", "Trung bình", "Rất cao"],
                    ["Sachs & Warner (1995)", "Bài báo kinh điển", "Cũ", "Cao"],
                    ["Rodrik (2018)", "Sách · Straight Talk on Trade", "Mới", "Cao"],
                    ["Krugman (2008)", "Sách · International Economics", "Trung bình", "Cao"],
                    ["Rodríguez & Rodrik (2000)", "Bài báo · NBER", "Trung bình", "Rất cao"],
                    ["Helpman (2011)", "Sách · Understanding Global Trade", "Trung bình", "Cao"],
                    ["Nguyen (2021)", "Bài báo · Asian Economic Papers", "Mới", "Trung bình"],
                    ["World Bank (2020)", "Báo cáo · WDR", "Mới", "Rất cao"],
                    ["IMF (2021)", "Báo cáo · WEO", "Mới", "Rất cao"],
                    ["WTO (2022)", "Báo cáo · World Trade Report", "Mới", "Rất cao"],
                    ["McKinsey (2022)", "Báo cáo tư vấn", "Mới", "Trung bình"],
                  ].map(([n, l, u, e]) => (
                    <tr key={n} className="border-t border-primary/10">
                      <td className="px-3 py-2 font-medium">{n}</td>
                      <td className="px-3 py-2 text-muted-foreground">{l}</td>
                      <td className="px-3 py-2 text-muted-foreground">{u}</td>
                      <td className="px-3 py-2">
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${trustBadge(e)}`}>{e}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="Kết luận">
            <p>
              Kết hợp nhiều nguồn — đặc biệt là bài báo peer-review và báo cáo của World Bank/IMF/WTO — giúp nâng cao độ tin cậy và tính toàn diện. Các nguồn cũ như Frankel & Romer (1999) hay Sachs & Warner (1995) vẫn có giá trị nền tảng nhưng cần được đối chiếu với dữ liệu mới của WTO 2022.
            </p>
          </Section>
        </>
      );

    case "bai-3":
      return (
        <>
          <Section title="3 tác vụ học tập được chọn" icon={<IcSpark className="text-white" />} variant="summary">
            <Bullet items={[
              "Tóm tắt tài liệu học thuật — rút gọn nhưng giữ nguyên hệ thống ý chính.",
              "Giải thích khái niệm phức tạp — chuyển kiến thức chuyên sâu sang dễ hiểu.",
              "Tạo câu hỏi ôn tập — phân tầng theo thang tư duy Bloom.",
            ]} />
          </Section>

          <Section title="3 tác vụ × 3 mức Prompt">
            <PromptMatrix
              blocks={[
                {
                  task: "Tóm tắt tài liệu",
                  icon: "📝",
                  rows: [
                    ["Cơ bản", "Tóm tắt đoạn văn sau."],
                    ["Cải tiến", "Tóm tắt thành 5 ý chính, mỗi ý 1–2 câu."],
                    ["Nâng cao", "Đóng vai giảng viên, trình bày dạng gạch đầu dòng, mỗi ý có giải thích ngắn."],
                  ],
                },
                {
                  task: "Giải thích khái niệm",
                  icon: "💡",
                  rows: [
                    ["Cơ bản", "Giải thích \"học sâu\"."],
                    ["Cải tiến", "Giải thích đơn giản, có ví dụ."],
                    ["Nâng cao", "Đóng vai giảng viên, trình bày 3 ý chính, có ví dụ và so sánh thực tế."],
                  ],
                },
                {
                  task: "Tạo câu hỏi ôn tập",
                  icon: "❓",
                  rows: [
                    ["Cơ bản", "Tạo câu hỏi về xác suất."],
                    ["Cải tiến", "Tạo 10 câu trắc nghiệm có đáp án."],
                    ["Nâng cao", "Chia 3 mức độ (Nhận biết → Vận dụng → Nâng cao), mỗi câu có đáp án và giải thích."],
                  ],
                },
              ]}
            />
          </Section>


          <Section title="So sánh kết quả 3 mức prompt">
            <div className="overflow-x-auto rounded-xl border border-primary/20 bg-white/70 backdrop-blur">
              <table className="w-full text-sm">
                <thead className="bg-primary/10 text-primary">
                  <tr>
                    <th className="px-3 py-2 text-left">Tác vụ</th>
                    <th className="px-3 py-2 text-left">Cơ bản</th>
                    <th className="px-3 py-2 text-left">Cải tiến</th>
                    <th className="px-3 py-2 text-left">Nâng cao</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Tóm tắt", "Thiếu ý, không cấu trúc", "Đủ ý hơn", "Rõ ràng, có hệ thống"],
                    ["Giải thích", "Khó hiểu", "Có ví dụ", "Dễ hiểu, có so sánh"],
                    ["Câu hỏi", "Rời rạc", "Có đáp án", "Phân tầng, đầy đủ"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-primary/10">
                      {row.map((c, i) => (
                        <td key={i} className={i === 0 ? "px-3 py-2 font-semibold" : "px-3 py-2 text-foreground/80"}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="Nguyên tắc viết prompt hiệu quả">
            <Bullet items={[
              "Xác định mục tiêu rõ ràng ngay từ đầu prompt.",
              "Chỉ định vai trò (role prompting) để tăng chất lượng phản hồi.",
              "Đưa ra ràng buộc cụ thể: số ý, độ dài, đối tượng người đọc.",
              "Sử dụng ví dụ minh hoạ khi cần và tránh mọi biểu đạt mơ hồ.",
            ]} />
          </Section>
        </>
      );

    case "bai-4":
      return (
        <>
          <Section title="Bối cảnh dự án" icon={<IcSpark className="text-white" />} variant="summary">
            <p>
              Nhóm em triển khai dự án phát triển thương hiệu <strong>TriSip</strong> — bình nước giữ nhiệt <em>đa ngăn</em> giải quyết pain-points của người tiêu dùng Gen Z. Với vai trò phụ trách <span className="pixel-mark font-semibold">nội dung & marketing</span>, em khảo sát hành vi Gen Z Hà Nội, viết kịch bản thuyết trình và điều phối các thành viên.
            </p>
          </Section>

          <Section title="Bộ 4 công cụ được thiết lập">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { name: "Trello", role: "Quản lý dự án", desc: "Bảng công việc + nhãn ưu tiên + Automation Butler tự dịch chuyển thẻ khi xong checklist." },
                { name: "Google Docs", role: "Soạn thảo", desc: "Suggested Edits, tag tên thành viên và bình luận theo dòng cho từng đoạn." },
                { name: "Google Drive", role: "Lưu trữ", desc: "Cây thư mục 3 cấp: TriSip_Project_2026 → Quản trị/Nghiên cứu/Báo cáo, phân quyền Viewer/Editor." },
                { name: "Discord", role: "Giao tiếp nhóm", desc: "Kênh riêng theo chuyên môn: Nội dung, Hình ảnh, Thông báo khẩn + Threads." },
              ].map((t, i) => (
                <div key={t.name} className="rounded-xl border border-primary/20 bg-white/70 p-5 backdrop-blur shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary to-[var(--warm)] font-mono text-sm font-black text-white shadow-md">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-base font-black">{t.name}</h3>
                    </div>
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-widest text-primary">{t.role}</span>
                  </div>
                  <p className="mt-3 text-sm text-foreground/80">{t.desc}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Nhịp cập nhật cá nhân trong tuần">
            <Steps items={[
              ["T2", "Nhận task tuần mới — Nghiên cứu hành vi Gen Z cho TriSip, chuyển sang Doing và đặt deadline."],
              ["T4", "Cập nhật ~50% checklist, đính kèm link Google Docs đang viết vào thẻ Trello."],
              ["T6", "Cập nhật lần 2, nhờ nhóm trưởng review sớm bằng comment tag tên."],
              ["CN", "Kéo thẻ sang Done — Butler tự thông báo cho trưởng nhóm nghiệm thu."],
            ]} />
          </Section>

          <Section title="3 thách thức → 3 giải pháp đã áp dụng">
            <div className="grid gap-3 sm:grid-cols-1">
              {[
                ["Xung đột nội dung khi đồng chỉnh sửa", "Bắt buộc dùng Suggested Edits — người phụ trách chính là người bấm Accept."],
                ["Bất đối xứng về kỹ năng công nghệ giữa các thành viên", "Quay video 2 phút hướng dẫn Trello + tạo file mẫu cấu trúc thư mục chuẩn."],
                ["Thông báo deadline bị trôi trong 1 kênh chat duy nhất", "Tách 3 kênh: #01_Thong_Bao_Khan · #02_Thao_Luan_Noi_Dung · #03_Tan_Gau."],
              ].map(([prob, sol], i) => (
                <div key={prob} className="rounded-xl border border-primary/20 bg-white/70 p-5 backdrop-blur">
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--warm)]/25 font-mono text-xs font-black text-[var(--warm-foreground)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-base font-bold">{prob}</span>
                  </div>
                  <div className="mt-2 flex items-start gap-2 pl-11 text-sm text-foreground/85">
                    <span className="font-mono font-bold text-primary">→</span>
                    <span>{sol}</span>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </>
      );

    case "bai-5":
      return (
        <>
          <Section title="Sản phẩm dự án" icon={<IcSpark className="text-white" />} variant="summary">
            <p>
              Cẩm nang số ngắn <strong>"Bí kíp Chinh phục Nghiên cứu Khoa học và Viết tiểu luận xuất sắc"</strong> — kết hợp giữa nội dung học thuật, bộ biểu tượng minh hoạ độc quyền và bố cục thiết kế phẳng, dành cho sinh viên năm nhất và năm hai.
            </p>
          </Section>

          <Section title="Chuỗi 3 công cụ AI được phối hợp">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { name: "Google Gemini", role: "Nội dung", desc: "Cấu trúc lộ trình 5 bước viết tiểu luận + văn bản học thuật thô." },
                { name: "Stable Diffusion", role: "Hình ảnh", desc: "Bộ icon phẳng độc quyền theo tông xanh dương pastel." },
                { name: "Canva", role: "Bố cục", desc: "Dàn trang A4 với font Inter/Roboto, phân cấp thị giác rõ ràng." },
              ].map((t) => (
                <div key={t.name} className="rounded-xl border border-primary/20 bg-white/70 p-5 backdrop-blur">
                  <div className="rounded-full inline-block bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-widest text-primary">{t.role}</div>
                  <h3 className="mt-2 font-display text-base font-black">{t.name}</h3>
                  <p className="mt-2 text-sm text-foreground/80">{t.desc}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Quy trình 3 giai đoạn triển khai">
            <Steps items={[
              ["01", "Hệ thống hoá nội dung học thuật — role prompt Gemini làm giảng viên, tạo lộ trình 5 bước; em biên tập thêm ~50%: bổ sung Mendeley/Zotero, Turnitin và ví dụ kinh tế vĩ mô xuyên suốt."],
              ["02", "Sinh bộ biểu tượng minh hoạ bằng Stable Diffusion (bóng đèn, kính lúp, dàn ý, bút, checklist); em vector-hoá lại và đồng bộ dải xanh dương chủ đạo."],
              ["03", "Dàn trang A4 trong Canva; em đổi font sang Inter/Roboto để không lỗi tiếng Việt, tự thiết kế các khối tương phản để nhấn phần \"mẹo tránh đạo văn\"."],
            ]} />
          </Section>

          <Section title="Phản tư về vai trò của con người">
            <p>
              AI cung cấp <em>nguyên liệu thô</em> nhanh và đa dạng, nhưng chính bàn tay con người — sửa lỗi tiếng Việt, đưa trải nghiệm thực tế của sinh viên vào bài, vector-hoá hình ảnh — mới biến sản phẩm thành một tài liệu học tập <span className="pixel-mark font-semibold">có giá trị thật</span>.
            </p>
          </Section>

          <Section title="Hai vấn đề đạo đức em cân nhắc">
            <Bullet items={[
              "Tính chính trực tri thức — không phó mặc cho AI viết cẩm nang chống đạo văn; mọi số liệu và trích dẫn phải được em kiểm chứng.",
              "Quyền sở hữu dữ liệu huấn luyện — công khai công đoạn dùng AI, chỉnh sửa chuyên sâu để tạo sản phẩm phái sinh hợp pháp.",
            ]} />
          </Section>
        </>
      );

    case "bai-6":
      return (
        <>
          <Section title="Bối cảnh nghiên cứu" icon={<IcSpark className="text-white" />} variant="summary">
            <p>
              Nghiên cứu chính sách quản lý AI của <strong>Trường Đại học Kinh tế — ĐHQGHN (UEB)</strong> theo triết lý <em>"không cấm đoán công nghệ, kiểm soát nghiêm ngặt bằng tính minh bạch"</em>, so sánh với RMIT Việt Nam và Đại học Kinh tế Quốc dân (NEU).
            </p>
          </Section>

          <Section title="3 trụ cột chính sách AI của UEB">
            <Bullet items={[
              "Định vị AI là trợ lý học tập — không được dùng cho công đoạn cốt lõi như phân tích dữ liệu hay viết kết luận.",
              "Bắt buộc khai báo AI ở phụ lục: tên nền tảng, mục đích và toàn bộ prompt đã dùng.",
              "Hậu kiểm bằng Turnitin (module AI Writing Detection) + vấn đáp trực tiếp khi cần.",
            ]} />
          </Section>

          <Section title="Đối chiếu 3 mô hình trường đại học">
            <div className="overflow-x-auto rounded-xl border border-primary/20 bg-white/70 backdrop-blur">
              <table className="w-full text-sm">
                <thead className="bg-primary/10 text-primary">
                  <tr>
                    <th className="px-3 py-2 text-left">Trường</th>
                    <th className="px-3 py-2 text-left">Triết lý</th>
                    <th className="px-3 py-2 text-left">Điểm nhấn</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["RMIT Việt Nam", "Mở hoàn toàn", "Phân 3 mức cho mỗi bài: cấm / có giới hạn / tự do dùng AI."],
                    ["NEU", "Thận trọng, bảo vệ bản quyền", "Kiểm soát gắt gao sao chép công nghệ, đề cao sở hữu trí tuệ."],
                    ["UEB", "Cân bằng", "Cho phép dùng AI công khai + hậu kiểm Turnitin + vấn đáp trực tiếp."],
                  ].map((r) => (
                    <tr key={r[0]} className="border-t border-primary/10">
                      <td className="px-3 py-2 font-semibold">{r[0]}</td>
                      <td className="px-3 py-2 text-foreground/80">{r[1]}</td>
                      <td className="px-3 py-2 text-foreground/80">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="Thực hành: xây dựng giả thuyết nghiên cứu">
            <p className="text-sm">
              Đề tài: <em>"Tác động của lạm phát đến xu hướng tiêu dùng của Gen Z tại Hà Nội (2026)"</em>. Em dùng kỹ thuật <span className="pixel-mark font-semibold">giao vai trò + bối cảnh</span>, sau đó chỉnh sửa lại ngôn ngữ học thuật và mở rộng thành 10 câu hỏi khảo sát.
            </p>
            <Steps items={[
              ["H1", "Tỷ lệ lạm phát gia tăng có mối tương quan nghịch với quỹ chi tiêu cho dịch vụ giải trí của Gen Z Hà Nội (hiệu ứng thu nhập thực tế giảm)."],
              ["H2", "Sự leo thang giá cả thiết yếu thúc đẩy hành vi săn mã giảm giá trên sàn thương mại điện tử (hiệu ứng thay thế)."],
            ]} />
            <p className="text-sm text-muted-foreground">
              Tuyên bố minh bạch: AI đóng góp <strong>20%</strong> khung lý thuyết; tinh chỉnh văn phong, kiểm chứng logic và phát triển bảng hỏi là <strong>80%</strong> tư duy độc lập của em.
            </p>
          </Section>

          <Section title="6 nguyên tắc cá nhân khi sử dụng AI">
            <ol className="space-y-3">
              {principles.map((p, i) => (
                <li key={p} className="flex gap-4 rounded-xl border border-primary/20 bg-white/70 p-4 backdrop-blur">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-[var(--warm)] font-mono text-sm font-bold text-white shadow-md">
                    {i + 1}
                  </span>
                  <span className="pt-1.5 text-sm leading-relaxed">{p}</span>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Cam kết">
            <blockquote className="rounded-xl border-l-4 border-primary bg-primary/5 px-6 py-4 italic">
              "Em cam kết sử dụng AI như một công cụ hỗ trợ học tập, luôn giữ vai trò chủ động trong tư duy, và tuân thủ mọi quy định về liêm chính học thuật của Trường Đại học Kinh tế — ĐHQGHN."
            </blockquote>
          </Section>
        </>
      );

    default:
      return null;
  }
}

/** Phased 12-step timeline with connecting spine and grouped steps. */
type Phase = { title: string; hint: string; steps: [string, string][] };
function TwelveSteps({ phases }: { phases: Phase[] }) {
  return (
    <div className="relative">
      {/* vertical spine */}
      <div
        aria-hidden
        className="absolute left-[1.15rem] top-4 bottom-4 w-[3px] rounded-full"
        style={{
          background:
            "linear-gradient(to bottom, var(--theme-ink,var(--primary)) 0%, var(--theme-accent,var(--accent)) 100%)",
          opacity: 0.35,
        }}
      />
      <div className="space-y-8">
        {phases.map((phase, pi) => (
          <div key={phase.title} className="relative pl-14">
            {/* phase dot */}
            <span
              className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full font-display text-sm font-black text-white shadow-lg ring-4 ring-white"
              style={{ background: "var(--theme-ink, var(--primary))" }}
            >
              {String(pi + 1).padStart(2, "0")}
            </span>
            {/* phase header */}
            <div className="mb-3">
              <div
                className="font-mono text-[10px] uppercase tracking-widest"
                style={{ color: "var(--theme-ink, var(--primary))" }}
              >
                Giai đoạn {pi + 1} / {phases.length}
              </div>
              <h3 className="font-display text-xl font-black text-foreground">
                {phase.title}
              </h3>
              <p className="text-sm text-muted-foreground">{phase.hint}</p>
            </div>
            {/* step cards */}
            <div className="grid gap-3 sm:grid-cols-3">
              {phase.steps.map(([n, t]) => (
                <div
                  key={n}
                  className="group relative overflow-hidden rounded-xl border-2 bg-white/85 p-4 backdrop-blur shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  style={{ borderColor: "color-mix(in oklab, var(--theme-ink,var(--primary)) 25%, white)" }}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-6 -right-6 h-16 w-16 rounded-full blur-xl opacity-50"
                    style={{ background: "var(--theme-accent, var(--accent))" }}
                  />
                  <div className="relative flex items-center gap-2">
                    <span
                      className="grid h-8 w-8 place-items-center rounded-lg font-mono text-xs font-black text-white shadow"
                      style={{ background: "var(--theme-ink, var(--primary))" }}
                    >
                      {n}
                    </span>
                    <span
                      className="font-mono text-[10px] uppercase tracking-widest"
                      style={{ color: "var(--theme-ink, var(--primary))" }}
                    >
                      Bước {n}
                    </span>
                  </div>
                  <p className="relative mt-2 text-sm leading-relaxed text-foreground/85">
                    {t}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Matrix layout for bài 3 — 3 task columns × 3 level cards, themed. */
type PromptBlock = { task: string; icon: string; rows: [string, string][] };
function PromptMatrix({ blocks }: { blocks: PromptBlock[] }) {
  const levelStyles: Record<string, { bg: string; ink: string; border: string; label: string }> = {
    "Cơ bản":  { bg: "color-mix(in oklab, var(--theme-soft,var(--accent)) 90%, white)", ink: "var(--theme-ink,var(--primary))", border: "color-mix(in oklab, var(--theme-ink,var(--primary)) 20%, white)", label: "L1" },
    "Cải tiến": { bg: "color-mix(in oklab, var(--theme-accent,var(--primary)) 30%, white)", ink: "var(--theme-ink,var(--primary))", border: "color-mix(in oklab, var(--theme-ink,var(--primary)) 40%, white)", label: "L2" },
    "Nâng cao": { bg: "var(--theme-ink, var(--primary))", ink: "white", border: "var(--theme-ink, var(--primary))", label: "L3" },
  };
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {blocks.map((b, i) => (
        <div
          key={b.task}
          className="relative overflow-hidden rounded-2xl border-2 bg-white/85 p-5 backdrop-blur shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          style={{ borderColor: "color-mix(in oklab, var(--theme-ink,var(--primary)) 25%, white)" }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full blur-2xl opacity-50"
            style={{ background: "var(--theme-accent, var(--accent))" }}
          />
          {/* header */}
          <div className="relative flex items-center gap-3">
            <span
              className="grid h-11 w-11 place-items-center rounded-xl text-xl shadow-md ring-2 ring-white"
              style={{ background: "var(--theme-ink, var(--primary))", color: "white" }}
            >
              {b.icon}
            </span>
            <div>
              <div
                className="font-mono text-[10px] font-bold uppercase tracking-widest"
                style={{ color: "var(--theme-ink, var(--primary))" }}
              >
                Tác vụ {i + 1}
              </div>
              <h3 className="font-display text-base font-black text-foreground leading-tight">
                {b.task}
              </h3>
            </div>
          </div>

          {/* levels stack */}
          <div className="relative mt-5 space-y-3">
            {b.rows.map(([lvl, txt], li) => {
              const s = levelStyles[lvl] ?? levelStyles["Cơ bản"];
              return (
                <div key={lvl} className="relative">
                  {/* connector between levels */}
                  {li > 0 && (
                    <div
                      aria-hidden
                      className="absolute left-4 -top-3 h-3 w-0.5"
                      style={{ background: "var(--theme-ink, var(--primary))", opacity: 0.4 }}
                    />
                  )}
                  <div
                    className="relative rounded-xl border-2 p-3 pl-11 shadow-sm"
                    style={{ background: s.bg, borderColor: s.border, color: s.ink }}
                  >
                    <span
                      className="absolute left-2 top-2 grid h-7 w-7 place-items-center rounded-lg font-mono text-[10px] font-black shadow-sm"
                      style={{
                        background: lvl === "Nâng cao" ? "white" : "var(--theme-ink, var(--primary))",
                        color: lvl === "Nâng cao" ? "var(--theme-ink, var(--primary))" : "white",
                      }}
                    >
                      {s.label}
                    </span>
                    <div
                      className="font-mono text-[10px] font-bold uppercase tracking-widest"
                      style={{ opacity: 0.85 }}
                    >
                      {lvl}
                    </div>
                    <p className="mt-1 text-[13px] leading-snug italic">"{txt}"</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

