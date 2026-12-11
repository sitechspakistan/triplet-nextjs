"use client";

// Single place where GSAP and its plugins are registered. Client components
// import everything GSAP-related from here so plugins are always registered
// before use and tree-shaking keeps only what the site needs.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, MorphSVGPlugin, DrawSVGPlugin, MotionPathPlugin, SplitText);
// Stops mobile address-bar show/hide from re-measuring every pinned scene.
ScrollTrigger.config({ ignoreMobileResize: true });

/** Shared gsap.matchMedia() conditions. 820px matches the CSS mobile breakpoint. */
export const MEDIA = {
  wide: "(min-width: 821px)",
  narrow: "(max-width: 820px)",
  motion: "(prefers-reduced-motion: no-preference)",
};

/**
 * Hero headline entrance: each word rises into place from behind a mask.
 * SplitText's masks fit the line height exactly, which cuts off "g", "y" and the
 * slant of italic letters, so each one is padded out (negative margins keep the
 * layout the same). Returns the split so the caller can revert it.
 */
export function revealWords(heading) {
  const split = SplitText.create(heading, { type: "words", mask: "words" });
  gsap.set(split.masks, { padding: "0.15em 0.2em 0.3em", margin: "-0.15em -0.2em -0.3em" });
  gsap.from(split.words, { yPercent: 150, duration: 0.9, stagger: 0.04, ease: "power4.out" });
  return split;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
