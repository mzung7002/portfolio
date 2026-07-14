/**
 * Tiny pixel-art SVGs used in place of generic icons across the project pages.
 * Each piece is a 16x16 grid drawn with discrete rects + crispEdges rendering,
 * coloured from semantic design tokens so they fit both the brand and layout.
 */
import type { CSSProperties, ReactElement } from "react";

type PixelArtProps = {
  size?: number;
  className?: string;
  style?: CSSProperties;
};

const PIXEL = "shape-rendering: crispEdges";

/** Helper to render a flat row of colored cells from a string template. */
function Grid({
  rows,
  palette,
  size = 64,
  className,
  style,
}: {
  rows: string[]; // each char references a palette key, "." = transparent
  palette: Record<string, string>;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const h = rows.length;
  const w = rows[0]?.length ?? 0;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={size}
      height={size}
      className={className}
      style={{ ...style, shapeRendering: "crispEdges" }}
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        row.split("").map((ch, x) => {
          if (ch === "." || !palette[ch]) return null;
          return (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1.02}
              height={1.02}
              fill={palette[ch]}
            />
          );
        }),
      )}
    </svg>
  );
}

/**
 * Per-chapter palette lookup — mirrors `chapterThemes` in portfolio.ts so
 * every pixel-art icon carries its own accent colour instead of all six
 * chapters bleeding into the same teal. Kept as hex strings to keep the SVG
 * crisp regardless of CSS-variable resolution.
 */
const CHAPTER_INK: Record<number, { ink: string; accent: string; soft: string }> = {
  1: { ink: "#4A78B0", accent: "#A1C9F1", soft: "#DCEBF9" },
  2: { ink: "#5687C0", accent: "#B9D6F3", soft: "#E4EEFB" },
  3: { ink: "#8A6714", accent: "#F5D96A", soft: "#FFF4CE" },
  4: { ink: "#94791C", accent: "#F7E28A", soft: "#FFF8DE" },
  5: { ink: "#7A5814", accent: "#F0CC5A", soft: "#FEF0BE" },
  6: { ink: "#3E6BA0", accent: "#A8C7E8", soft: "#E8F0FA" },
};

function paletteFor(chapter: number) {
  const t = CHAPTER_INK[chapter];
  return { "#": t.ink, "p": t.accent, "a": t.soft, "w": "white", "o": "#1a1a1a" };
}

/** 01 — Folder (sky). */
export function PxFolder(p: PixelArtProps) {
  const palette = paletteFor(1);
  const rows = [
    "................",
    "..pppp..........",
    ".p####p.........",
    "##############..",
    "#wwwwwwwwwwww#..",
    "#waaaaaaaaaaw#..",
    "#wwwwwwwwwwww#..",
    "#waaaaaaaaaaw#..",
    "#wwwwwwwwwwww#..",
    "#waaaaaaaaaaw#..",
    "#wwwwwwwwwwww#..",
    "##############..",
    "................",
    "...pppppppppp...",
    "................",
    "...pp.pp.pp.pp..",
  ];
  return <Grid rows={rows} palette={palette} {...p} />;
}

/** 02 — Magnifier + doc (amber). */
export function PxSearch(p: PixelArtProps) {
  const palette = paletteFor(2);
  const rows = [
    "..########......",
    "..#wwwwww#......",
    "..#wpppww#......",
    "..#wpppww#......",
    "..#wppppw#......",
    "..########......",
    "................",
    ".....####.......",
    "....#aaaa#......",
    "...#a####a#.....",
    "...#a#pp#a#.....",
    "...#a####a#.....",
    "....#aaaa##.....",
    ".....####.##....",
    "...........##...",
    "............##..",
  ];
  return <Grid rows={rows} palette={palette} {...p} />;
}

/** 03 — Brain / prompt (plum). */
export function PxPrompt(p: PixelArtProps) {
  const palette = paletteFor(3);
  const rows = [
    "....########....",
    "...#pppppppp#...",
    "..#paaaaaapp#...",
    "..#paawwaapp#...",
    "..#paaaaaapp#...",
    "..#pppppppppp#..",
    "...#pppppppp#...",
    "....########....",
    "................",
    "..############..",
    "..#wwwwwwwwww#..",
    "..#waaaaaaaaw#..",
    "..#wwwwwwwwww#..",
    "..############..",
    ".....##.........",
    "....##..........",
  ];
  return <Grid rows={rows} palette={palette} {...p} />;
}

/** 04 — Nodes network (coral). */
export function PxNetwork(p: PixelArtProps) {
  const palette = paletteFor(4);
  const rows = [
    "..####..........",
    "..#pp#..........",
    "..####..........",
    ".....##.........",
    "......##........",
    ".......##.######",
    "........##.#pp#.",
    "........####pp#.",
    "........#######.",
    "...##...........",
    "..####..........",
    ".######.........",
    "..####..........",
    "...##...........",
    "................",
    "................",
  ];
  return <Grid rows={rows} palette={palette} {...p} />;
}

/** 05 — Film + play (rose). */
export function PxVideo(p: PixelArtProps) {
  const palette = paletteFor(5);
  const rows = [
    "################",
    "#pp#pp#pp#pp#pp#",
    "################",
    "#wwwwwwwwwwwwww#",
    "#wwwww####wwwww#",
    "#wwww#pppp#wwww#",
    "#www#pppppp#www#",
    "#www#pppppp#www#",
    "#www#pppppp#www#",
    "#www#pppppp#www#",
    "#wwww#pppp#wwww#",
    "#wwwww####wwwww#",
    "#wwwwwwwwwwwwww#",
    "################",
    "#pp#pp#pp#pp#pp#",
    "################",
  ];
  return <Grid rows={rows} palette={palette} {...p} />;
}

/** 06 — Shield (emerald). */
export function PxShield(p: PixelArtProps) {
  const palette = paletteFor(6);
  const rows = [
    "....########....",
    "...##pppppp##...",
    "..#pppppppppp#..",
    ".#pppppppppppp#.",
    ".#pppwwwwwwppp#.",
    ".#ppwwwwwwwwpp#.",
    ".#ppwwwwwawwpp#.",
    ".#ppwwwwaawwpp#.",
    ".#ppwawaawwwpp#.",
    ".#pppaaawwwwpp#.",
    ".#pppppppppppp#.",
    "..#pppppppppp#..",
    "...#pppppppp#...",
    "....########....",
    ".....######.....",
    "......####......",
  ];
  return <Grid rows={rows} palette={palette} {...p} />;
}

/** Small pixel sparkle used as inline accent. */
export function PxSpark({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 8 8"
      width={size}
      height={size}
      className={className}
      style={{ shapeRendering: "crispEdges" }}
      aria-hidden="true"
    >
      {[
        [3, 0], [4, 0],
        [3, 1], [4, 1],
        [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3],
        [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4],
        [3, 5], [4, 5],
        [3, 6], [4, 6],
        [3, 7], [4, 7],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill="currentColor" />
      ))}
    </svg>
  );
}

export const pixelByChapter: Record<number, (p: PixelArtProps) => ReactElement> = {
  1: PxFolder,
  2: PxSearch,
  3: PxPrompt,
  4: PxNetwork,
  5: PxVideo,
  6: PxShield,
};

// Keep PIXEL constant referenced so tree-shakers/linters don't whine.
export const _pixelHint = PIXEL;
