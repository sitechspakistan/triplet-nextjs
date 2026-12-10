import { Be_Vietnam_Pro, DM_Serif_Text, Space_Grotesk } from "next/font/google";

const sans = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const serif = DM_Serif_Text({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
  display: "swap",
});

// Headings on the classic home page, as on the original site. Not preloaded,
// since most pages never use it.
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
  preload: false,
});

/** Class names that expose the font variables; put on <html>. */
export const fontVariables = `${sans.variable} ${serif.variable} ${display.variable}`;
