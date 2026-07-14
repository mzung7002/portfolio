import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";
import { projects, chapterThemes } from "@/data/portfolio";
import { iconByChapter, IcSpark } from "@/components/ChapterIcon";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Dự án — Nguyễn Minh Hoà" },
      {
        name: "description",
        content:
          "6 bài tập tính điểm cuối kì: từ thao tác file, đánh giá nguồn, prompt engineering, hợp tác trực tuyến, AI tạo sinh, đến đạo đức AI.",
      },
    ],
  }),
  component: ProjectsList,
});

/**
 * Vibrant, per-chapter listing. Each card wears its chapter theme (see
 * chapterThemes) so the six exercises read as a rhythmic mosaic instead of
 * a monotone grid. Cover panels use a coloured gradient + big glyph +
 * pixel-art icon, no photo covers.
 */
function ProjectsList() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <main className="flex-1 mx-auto max-w-6xl w-full px-6 py-16">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
          <IcSpark size={14} className="text-primary pixel-blink" />
          Projects · 06 bài tập
        </div>
        <h1 className="mt-3 font-display text-5xl font-bold tracking-tight md:text-6xl">
          Tập hợp các <span className="pixel-mark">bài tập</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Mỗi bài tập tương ứng với một chương của môn học — mỗi ô mang một sắc màu riêng để dễ ghi nhớ và không gây nhàm chán.
        </p>

        <ol className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const Pixel = iconByChapter[p.num];
            const t = chapterThemes[p.num];
            return (
              <li key={p.slug}>
                <Reveal delay={i * 60}>
                  <Link
                    to="/projects/$slug"
                    params={{ slug: p.slug }}
                    className="group block overflow-hidden rounded-2xl border-2 border-[var(--ink)]/15 bg-card shadow-[6px_6px_0_0_var(--ink)]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0_0_color-mix(in_oklab,var(--ink)_20%,transparent)] hover:border-[var(--ink)]/30"
                    style={{ "--chip": t.accent } as React.CSSProperties}
                  >
                    {/* Cover: per-chapter gradient + oversized glyph + pixel icon */}
                    <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${t.gradient}`}>
                      <div className="pixel-dither absolute inset-0 pointer-events-none opacity-40" />
                      <span
                        aria-hidden
                        className="absolute -left-2 -top-6 text-[8rem] leading-none opacity-15 select-none"
                      >
                        {t.glyph}
                      </span>
                      <span
                        className="absolute left-4 top-4 rounded-xl bg-white/85 px-3 py-1 font-display text-2xl font-black shadow-sm backdrop-blur"
                        style={{ color: t.ink }}
                      >
                        0{p.num}
                      </span>
                      <span
                        className="absolute right-4 top-4 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow"
                        style={{ backgroundColor: t.ink }}
                      >
                        ✿ Mở
                      </span>
                      <div className="absolute right-3 bottom-3 transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3">
                        {Pixel ? <Pixel size={96} /> : null}
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-5">
                      <div
                        className="font-mono text-[10px] uppercase tracking-widest"
                        style={{ color: t.ink }}
                      >
                        {p.chapter}
                      </div>
                      <h2 className="mt-1.5 font-display text-lg font-bold leading-snug">
                        {p.title}
                      </h2>
                      <p className="mt-2 text-sm text-foreground/70 line-clamp-2">
                        {p.short}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                            style={{
                              backgroundColor: t.soft,
                              color: t.ink,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-dashed border-[var(--ink)]/15 pt-3 text-xs font-mono">
                        <span className="text-muted-foreground">./bai-{p.num}.pdf</span>
                        <span
                          className="font-bold transition-transform duration-200 group-hover:translate-x-1"
                          style={{ color: t.ink }}
                        >
                          OPEN →
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </main>
      <SiteFooter />
    </div>
  );
}
