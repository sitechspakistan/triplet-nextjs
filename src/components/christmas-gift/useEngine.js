"use client";

import localFont from "next/font/local";
import useLoaded from "./useLoaded";

// Fonts used inside the video. The canvas needs their real family names.
const headline = localFont({
  src: [{ path: "../../fonts/gloock-400.woff2", weight: "400" }],
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});
const secondary = localFont({
  src: [
    { path: "../../fonts/cormorant.woff2", weight: "500 600", style: "normal" },
    { path: "../../fonts/cormorant-italic.woff2", weight: "500 600", style: "italic" },
  ],
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const family = ({ style }) => style.fontFamily.split(",")[0].replace(/["']/g, "").trim();

export const VIDEO_FONTS = { headline: family(headline), secondary: family(secondary) };

async function loadEngine() {
  const engine = await import("@/lib/christmas-gift/engine");
  await engine.loadFonts(VIDEO_FONTS);
  return engine;
}

/** The video engine. Null until it and its fonts are ready. */
export default function useEngine() {
  return useLoaded(loadEngine);
}
