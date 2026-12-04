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

export { gsap, ScrollTrigger, SplitText, useGSAP };
