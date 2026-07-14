import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** translateY in px before reveal */
  y?: number;
};

/**
 * Smoothly fades + slides children in/out as they enter or leave the viewport.
 * Bidirectional: scroll up re-hides them gently. No animation library.
 */
export function Reveal({ children, delay = 0, className = "", y = 24 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0); // 0 hidden → 1 fully shown

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setProgress(1);
      return;
    }

    let raf = 0;
    const compute = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // Element is fully revealed when its top crosses ~70% of viewport,
      // fully hidden when its top is below the viewport bottom or above its own height.
      const start = vh * 0.95;   // start revealing when entering bottom 5%
      const end   = vh * 0.55;   // fully revealed when above this line
      const top = rect.top;
      let p: number;
      if (top >= start) p = 0;
      else if (top <= end) p = 1;
      else p = (start - top) / (start - end);
      // Also fade back out as it leaves the top of viewport
      if (rect.bottom < vh * 0.15) {
        const fadeOut = Math.max(0, rect.bottom / (vh * 0.15));
        p = Math.min(p, fadeOut);
      }
      setProgress(p);
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        compute();
      });
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const eased = progress; // already linear-from-position; CSS transition smooths
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: eased,
        transform: `translateY(${(1 - eased) * y}px)`,
        filter: `blur(${(1 - eased) * 5}px)`,
        transition:
          "opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1), filter 0.5s ease",
        transitionDelay: `${delay}ms`,
        willChange: "opacity, transform, filter",
      }}
    >
      {children}
    </div>
  );
}
