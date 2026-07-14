import { Link } from "@tanstack/react-router";
import { FolderOpen, ScrollText, GraduationCap, Home } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const links = [
  { to: "/", label: "Trang chủ", icon: Home, exact: true },
  { to: "/projects", label: "Bài tập", icon: FolderOpen, exact: false },
  { to: "/conclusion", label: "Tổng kết", icon: ScrollText, exact: true },
] as const;

export function SiteNav() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = typeof window !== "undefined" ? window.scrollY : 0;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const diff = y - lastY;
        setScrolled(y > 20);
        if (y < 80) setHidden(false);
        else if (diff > 6) setHidden(true);
        else if (diff < -6) setHidden(false);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-4 z-40 mx-auto w-full max-w-5xl px-4 transition-all duration-500 ease-out will-change-transform ${
        hidden ? "-translate-y-[160%] opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div
        className={`relative flex items-center gap-3 rounded-full border px-3 py-2 backdrop-blur-2xl transition-all duration-300 ${
          scrolled
            ? "border-primary/40 bg-white/95 shadow-[0_18px_45px_-18px_color-mix(in_oklab,var(--primary)_75%,transparent)]"
            : "border-primary/25 bg-white/75 shadow-[0_14px_36px_-18px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
        }`}
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-full pl-1.5 pr-3 py-1.5 transition hover:bg-primary/10"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#B9D6F3] to-[#A1C9F1] text-white shadow-[0_6px_14px_-4px_color-mix(in_oklab,var(--primary)_70%,transparent)] ring-2 ring-white transition-transform duration-300 group-hover:rotate-6">
            <GraduationCap size={18} strokeWidth={2.6} />
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-[15px] font-black tracking-tight text-foreground">
              <span className="text-primary">{profile.name.split(" ").pop()}</span>
              <span className="text-foreground/45">.portfolio</span>
            </span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
              UEB · VNU
            </span>
          </span>
        </Link>

        {/* Center nav */}
        <nav className="ml-auto flex items-center gap-1 rounded-full bg-secondary/50 p-1">
          {links.map(({ to, label, icon: Icon, exact }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact }}
              className="nav-pill group"
            >
              <Icon
                size={16}
                strokeWidth={2.6}
                className="transition-transform duration-300 group-hover:-rotate-6"
              />
              <span className="hidden md:inline">{label}</span>
            </Link>
          ))}
        </nav>

      </div>

    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border bg-secondary/40 text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-display text-2xl font-bold flex items-center gap-2">
              <GraduationCap size={22} className="text-primary" />
              {profile.name}
            </div>
            <div className="mt-1 text-sm opacity-80">{profile.school}</div>
          </div>
          <div className="text-sm opacity-80 font-mono">
            © 2026 · /portfolio
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-border text-center text-xs font-mono opacity-70">
          <a href="mailto:25050914@vnu.edu.vn" className="hover:text-primary transition">
            ✉ 25050914@vnu.edu.vn
          </a>
        </div>
      </div>
    </footer>
  );
}
