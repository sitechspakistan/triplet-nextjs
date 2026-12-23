"use client";

import { useEffect, useRef } from "react";
import { drawOnce } from "@/lib/engraving/animate";
import { drawFigure } from "@/lib/engraving/draw";
import { figureShape } from "@/lib/engraving/shapes";

/**
 * A number, short text or symbol in fine lines; it draws itself when it comes
 * into view. Its size comes from CSS. Pass `label` when it says something the
 * text around it doesn't; otherwise screen readers skip it.
 */
export default function Engraving({ figure, align, label }) {
  const canvas = useRef(null);

  useEffect(() => {
    const shape = figureShape(figure);
    return drawOnce(canvas.current, (g, width, height, drawn) => drawFigure(g, shape, { width, height, align, drawn }));
  }, [figure, align]);

  return <canvas ref={canvas} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} />;
}
