// The site's fonts. The files are in src/fonts (Google Fonts, latin letters) instead of coming
// from next/font/google: that asks Google during every build, and builds failed at random when
// Google answered with a new kind of address that Next.js can't read.
import localFont from "next/font/local";

const sans = localFont({
  src: [
    { path: "../fonts/be-vietnam-pro-400.woff2", weight: "400" },
    { path: "../fonts/be-vietnam-pro-500.woff2", weight: "500" },
    { path: "../fonts/be-vietnam-pro-600.woff2", weight: "600" },
    { path: "../fonts/be-vietnam-pro-700.woff2", weight: "700" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const serif = localFont({
  src: [{ path: "../fonts/dm-serif-text-italic-400.woff2", weight: "400", style: "italic" }],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

// Headings on the classic home page, as on the original site. Not preloaded,
// since most pages never use it.
const display = localFont({
  src: [{ path: "../fonts/space-grotesk.woff2", weight: "400 700" }],
  variable: "--font-display",
  display: "swap",
  preload: false,
});

/** Class names that expose the font variables; put on <html>. */
export const fontVariables = `${sans.variable} ${serif.variable} ${display.variable}`;
