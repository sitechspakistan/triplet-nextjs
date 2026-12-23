"use client";

import { useEffect, useRef } from "react";
import { drawOnce } from "@/lib/engraving/animate";
import { drawService, fade } from "@/lib/engraving/draw";

const PAINT = {
  // Beside the headline, filling its box.
  hero(g, w, h, drawn) {
    const small = w <= 420;
    const size = Math.min(w, h) * 0.39;
    drawService(g, 0, {
      x: w / 2,
      y: h / 2,
      size,
      width: 0.5,
      gap: small ? 3.6 : 4.4,
      lineWidth: small ? 1 : 1.15,
      drawn,
    });
  },
  // Behind the contact form.
  contact(g, w, h, drawn) {
    if (w <= 1020) {
      drawService(g, 0, { x: w * 0.72, y: w * 0.42, size: w * 0.5, width: 0.5, gap: 3.8, lineWidth: 1, drawn });
      fade(g, w, h, "rgba(0,0,0,.62)");
      return;
    }
    drawService(g, 0, { x: w * 0.17, y: h * 0.5, size: Math.min(h * 0.385, w * 0.3), width: 0.5, gap: 4.7, drawn });
    fade(g, w, h, "rgba(0,0,0,.45)");
  },
};

/** The three-piece logo as a large drawing; its size comes from CSS. `place` is "hero" or "contact". */
export default function LogoDrawing({ place, className }) {
  const canvas = useRef(null);

  useEffect(() => drawOnce(canvas.current, PAINT[place], { duration: place === "hero" ? 2400 : 1700 }), [place]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
