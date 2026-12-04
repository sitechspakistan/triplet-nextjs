import { Be_Vietnam_Pro, DM_Serif_Text } from "next/font/google";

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

/** Class names that expose --font-sans and --font-serif; put on <html>. */
export const fontVariables = `${sans.variable} ${serif.variable}`;
