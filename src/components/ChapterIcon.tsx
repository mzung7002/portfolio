/**
 * Chapter illustrations — redesigned. Each icon uses a fresh visual metaphor
 * for its chapter's spirit while pulling colours from the unified blue-teal
 * palette (image 2). All shapes stay soft & organic to match the pastel brand.
 */
import type { ReactElement } from "react";

type IconProps = {
  size?: number;
  className?: string;
};

const PALETTE: Record<number, { ink: string; accent: string; soft: string; deep: string }> = {
  1: { ink: "#4A78B0", accent: "#A1C9F1", soft: "#DCEBF9", deep: "#2E4E7A" },
  2: { ink: "#5687C0", accent: "#B9D6F3", soft: "#E4EEFB", deep: "#37608F" },
  3: { ink: "#8A6714", accent: "#F5D96A", soft: "#FFF4CE", deep: "#5B420A" },
  4: { ink: "#94791C", accent: "#F7E28A", soft: "#FFF8DE", deep: "#6B5511" },
  5: { ink: "#7A5814", accent: "#F0CC5A", soft: "#FEF0BE", deep: "#553D09" },
  6: { ink: "#3E6BA0", accent: "#A8C7E8", soft: "#E8F0FA", deep: "#264775" },
};

function Wrap({ size = 96, className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/** 01 — Cloud archive. File Explorer as a floating cloud-drive tower. */
export function IcFolder(p: IconProps) {
  const c = PALETTE[1];
  return (
    <Wrap {...p}>
      <defs>
        <linearGradient id="ic1-a" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={c.soft} />
          <stop offset="1" stopColor={c.accent} />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="52" fill={c.soft} opacity="0.6" />
      <path d="M30 42 a14 14 0 0 1 22 -10 a12 12 0 0 1 22 4 a10 10 0 0 1 4 20 H32 a10 10 0 0 1 -2 -14 z"
            fill="url(#ic1-a)" stroke={c.ink} strokeWidth="2.4" />
      <rect x="30" y="66" width="60" height="14" rx="3" fill="white" stroke={c.ink} strokeWidth="2" />
      <rect x="30" y="82" width="60" height="14" rx="3" fill={c.accent} stroke={c.ink} strokeWidth="2" />
      <circle cx="46" cy="73" r="1.8" fill={c.deep} />
      <circle cx="46" cy="89" r="1.8" fill={c.deep} />
      <rect x="54" y="71" width="26" height="4" rx="2" fill={c.soft} />
      <rect x="54" y="87" width="26" height="4" rx="2" fill="white" opacity="0.85" />
      <path d="M60 46 v10 M56 52 l4 4 l4 -4" stroke={c.deep} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Wrap>
  );
}

/** 02 — Library lens. Stacked open books + magnifier = academic search. */
export function IcSearch(p: IconProps) {
  const c = PALETTE[2];
  return (
    <Wrap {...p}>
      <circle cx="60" cy="60" r="52" fill={c.soft} opacity="0.65" />
      <rect x="22" y="76" width="70" height="10" rx="2" fill={c.accent} stroke={c.ink} strokeWidth="2" />
      <rect x="28" y="66" width="62" height="10" rx="2" fill="white" stroke={c.ink} strokeWidth="2" />
      <rect x="24" y="56" width="58" height="10" rx="2" fill={c.soft} stroke={c.ink} strokeWidth="2" />
      <line x1="34" y1="61" x2="72" y2="61" stroke={c.ink} strokeWidth="1.2" opacity="0.5" />
      <line x1="38" y1="71" x2="80" y2="71" stroke={c.ink} strokeWidth="1.2" opacity="0.5" />
      <circle cx="76" cy="38" r="18" fill="white" stroke={c.ink} strokeWidth="3" />
      <circle cx="76" cy="38" r="12" fill={c.accent} opacity="0.55" />
      <path d="M88 50 l14 14" stroke={c.deep} strokeWidth="5" strokeLinecap="round" />
      <path d="M70 38 h12 M76 32 v12" stroke={c.deep} strokeWidth="2" strokeLinecap="round" />
    </Wrap>
  );
}

/** 03 — Prompt terminal. Chat bubble with cursor and gear. */
export function IcPrompt(p: IconProps) {
  const c = PALETTE[3];
  return (
    <Wrap {...p}>
      <defs>
        <linearGradient id="ic3-a" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={c.accent} />
          <stop offset="1" stopColor={c.deep} />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="52" fill={c.soft} opacity="0.7" />
      <path d="M22 34 h76 a6 6 0 0 1 6 6 v32 a6 6 0 0 1 -6 6 H52 l-14 14 v-14 H22 a6 6 0 0 1 -6 -6 V40 a6 6 0 0 1 6 -6 z"
            fill="url(#ic3-a)" stroke={c.ink} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="28" y="46" width="36" height="4" rx="2" fill="white" opacity="0.95" />
      <rect x="28" y="55" width="60" height="4" rx="2" fill="white" opacity="0.75" />
      <rect x="28" y="64" width="24" height="4" rx="2" fill="white" opacity="0.55" />
      <rect x="56" y="63" width="3" height="7" fill="white">
        <animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite" />
      </rect>
      <circle cx="94" cy="24" r="8" fill={c.accent} stroke={c.ink} strokeWidth="1.6" />
      <circle cx="94" cy="24" r="3" fill="white" />
    </Wrap>
  );
}

/** 04 — Connected hub. Overlapping nodes = collaboration network. */
export function IcNetwork(p: IconProps) {
  const c = PALETTE[4];
  const node = (cx: number, cy: number, r: number, fill: string, letter: string) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={c.ink} strokeWidth="2" />
      <text x={cx} y={cy + 4} fontSize="10" textAnchor="middle" fill={c.deep} fontFamily="monospace" fontWeight="700">{letter}</text>
    </g>
  );
  return (
    <Wrap {...p}>
      <circle cx="60" cy="60" r="52" fill={c.soft} opacity="0.65" />
      <circle cx="60" cy="60" r="14" fill={c.accent} stroke={c.ink} strokeWidth="2.4" />
      <path d="M53 60 h14 M60 53 v14" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M60 60 L30 30 M60 60 L90 30 M60 60 L30 90 M60 60 L90 90" stroke={c.ink} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
      {node(28, 28, 10, "white", "T")}
      {node(92, 28, 10, c.soft, "G")}
      {node(28, 92, 10, c.soft, "D")}
      {node(92, 92, 10, "white", "R")}
    </Wrap>
  );
}

/** 05 — Palette + spark. AI creative content = paint palette with sparkle. */
export function IcVideo(p: IconProps) {
  const c = PALETTE[5];
  return (
    <Wrap {...p}>
      <circle cx="60" cy="60" r="52" fill={c.soft} opacity="0.65" />
      <path d="M62 22 c 22 0 40 16 40 34 c 0 12 -10 20 -22 20 h -8 c -6 0 -8 4 -6 10 c 2 8 -4 12 -12 12 c -18 0 -34 -16 -34 -38 c 0 -22 20 -38 42 -38 z"
            fill="white" stroke={c.ink} strokeWidth="2.4" />
      <circle cx="42" cy="42" r="6" fill={c.accent} stroke={c.ink} strokeWidth="1.5" />
      <circle cx="66" cy="34" r="6" fill={c.soft} stroke={c.ink} strokeWidth="1.5" />
      <circle cx="86" cy="48" r="6" fill={c.deep} />
      <circle cx="82" cy="70" r="5" fill={c.accent} stroke={c.ink} strokeWidth="1.5" />
      <g transform="translate(30,80)">
        <path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill={c.deep} />
      </g>
      <g transform="translate(96,20)">
        <path d="M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5 Z" fill={c.ink} opacity="0.8" />
      </g>
    </Wrap>
  );
}

/** 06 — Balance shield. Scales + shield = ethics & academic integrity. */
export function IcShield(p: IconProps) {
  const c = PALETTE[6];
  return (
    <Wrap {...p}>
      <defs>
        <linearGradient id="ic6-a" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={c.accent} />
          <stop offset="1" stopColor={c.deep} />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="52" fill={c.soft} opacity="0.65" />
      <path d="M60 18 C 78 22 92 28 96 32 V 58 C 96 82 78 98 60 106 C 42 98 24 82 24 58 V 32 C 28 28 42 22 60 18 Z"
            fill="url(#ic6-a)" stroke={c.ink} strokeWidth="2.4" />
      <line x1="60" y1="38" x2="60" y2="80" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="42" y1="48" x2="78" y2="48" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M36 48 L46 62 H36 z" fill="white" opacity="0.85" />
      <path d="M32 62 h18" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path d="M74 48 L84 62 H74 z" fill="white" opacity="0.85" />
      <path d="M70 62 h18" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <circle cx="60" cy="38" r="3" fill="white" />
      <path d="M52 82 h16 M56 86 h8" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
    </Wrap>
  );
}

export const iconByChapter: Record<number, (p: IconProps) => ReactElement> = {
  1: IcFolder,
  2: IcSearch,
  3: IcPrompt,
  4: IcNetwork,
  5: IcVideo,
  6: IcShield,
};

/** Small sparkle used inline for accents. */
export function IcSpark({ size = 16, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path d="M12 2 l1.8 6.5 L20 10 l-6.2 1.5 L12 22 l-1.8 -10.5 L4 10 l6.2 -1.5 z" fill="currentColor" />
    </svg>
  );
}
