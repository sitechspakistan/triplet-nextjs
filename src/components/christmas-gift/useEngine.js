"use client";

import { useEffect, useState } from "react";
import { Cormorant, Gloock } from "next/font/google";

// Fonts used inside the video. The canvas needs their real family names.
const headline = Gloock({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap", preload: false });
const secondary = Cormorant({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const family = ({ style }) => style.fontFamily.split(",")[0].replace(/["']/g, "").trim();

export const VIDEO_FONTS = { headline: family(headline), secondary: family(secondary) };

/** Loads the video engine in the browser. Null until it and its fonts are ready. */
export default function useEngine() {
  const [engine, setEngine] = useState(null);

  useEffect(() => {
    let gone = false;
    import("@/lib/christmas-gift/engine")
      .then(async (loaded) => {
        await loaded.loadFonts(VIDEO_FONTS);
        if (!gone) setEngine(loaded);
      })
      .catch((error) => console.error("The video preview could not be loaded:", error));
    return () => {
      gone = true;
    };
  }, []);

  return engine;
}
