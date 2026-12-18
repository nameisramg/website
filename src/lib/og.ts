// Share images (Open Graph cards): 1200×630 PNGs in the design system's light style,
// drawn with Satori (layout to SVG) and resvg (SVG to PNG) at build time.
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";

const WIDTH = 1200;
const HEIGHT = 630;
const RULE = 8;
const MARGIN_X = 80;
const MARGIN_TOP = 72;
const MARGIN_BOTTOM = 64;

// Light palette from src/styles/global.css.
const BACKGROUND = "#FAF9FE";
const INK = "#1A1C1F";
const MUTED = "#43474F";
const PRIMARY = "#0E3566";
const HAIRLINE = "#C3C6D0";

// The self-hosted Fontsource files; read once per build, not once per image.
const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) =>
  readFile(require.resolve(`@fontsource/${pkg}/files/${file}`));
let fonts: Promise<Parameters<typeof satori>[1]["fonts"]> | undefined;
function loadFonts() {
  fonts ??= Promise.all([
    font("jetbrains-mono", "jetbrains-mono-latin-500-normal.woff"),
    font("jetbrains-mono", "jetbrains-mono-latin-600-normal.woff"),
    font("instrument-sans", "instrument-sans-latin-400-normal.woff"),
  ]).then(([mono500, mono600, sans400]) => [
    { name: "JetBrains Mono", data: mono500, weight: 500, style: "normal" },
    { name: "JetBrains Mono", data: mono600, weight: 600, style: "normal" },
    { name: "Instrument Sans", data: sans400, weight: 400, style: "normal" },
  ]);
  return fonts;
}

// Satori takes a React-like element tree; plain objects avoid a JSX setup for one file.
type Node = { type: string; props: Record<string, unknown> };
const el = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
): Node => ({
  type,
  props: { style, children },
});

/** Text clamped to a number of lines with an ellipsis. */
const clamped = (lines: number) => ({
  display: "block",
  lineClamp: lines,
  overflow: "hidden",
});

export async function renderOgImage({
  title,
  description,
  footer,
}: {
  title: string;
  description?: string;
  footer: string;
}): Promise<Uint8Array> {
  // Satori adds padding and borders on top of a box's size, so the margins and the top
  // rule are separate boxes and the content area gets an explicit size inside them.
  const card = el(
    "div",
    {
      width: WIDTH,
      height: HEIGHT,
      display: "flex",
      flexDirection: "column",
      backgroundColor: BACKGROUND,
    },
    [
      el("div", { width: WIDTH, height: RULE, backgroundColor: PRIMARY }),
      el(
        "div",
        {
          display: "flex",
          flexDirection: "column",
          width: WIDTH - 2 * MARGIN_X,
          height: HEIGHT - RULE - MARGIN_TOP - MARGIN_BOTTOM,
          marginTop: MARGIN_TOP,
          marginLeft: MARGIN_X,
        },
        [
          el(
            "div",
            { display: "flex", flexDirection: "column", gap: 28, flexGrow: 1 },
            [
              el(
                "div",
                {
                  ...clamped(3),
                  fontFamily: "JetBrains Mono",
                  fontWeight: 600,
                  fontSize: 64,
                  lineHeight: 1.15,
                  letterSpacing: -1,
                  color: INK,
                },
                title,
              ),
              description &&
                el(
                  "div",
                  {
                    ...clamped(3),
                    fontFamily: "Instrument Sans",
                    fontSize: 32,
                    lineHeight: 1.4,
                    color: MUTED,
                  },
                  description,
                ),
            ].filter(Boolean),
          ),
          el("div", { height: 1, backgroundColor: HAIRLINE, marginBottom: 28 }),
          el(
            "div",
            {
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontWeight: 500,
              fontSize: 28,
              color: INK,
            },
            footer,
          ),
        ],
      ),
    ],
  );

  const svg = await satori(card as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts: await loadFonts(),
  });
  return new Resvg(svg).render().asPng();
}
