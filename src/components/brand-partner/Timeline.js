"use client";

import { useEffect, useRef } from "react";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import { drawOnScroll, reducedMotion } from "@/lib/engraving/animate";
import { COLORS, drawBand } from "@/lib/engraving/draw";
import { clamp, ease, mix } from "@/lib/engraving/shapes";
import b from "./BrandPartner.module.css";
import s from "./Timeline.module.css";

const POINTS = 200;
const COLOR_STOPS = [
  [0, 0],
  [0.3, 0],
  [0.45, 1],
  [0.6, 1],
  [0.8, 2],
  [1, 2],
];

/** The line through the stages: a staircase on wide screens, straight down on smaller ones. */
function route(list, wide, width, height) {
  const steps = [...list.children];
  if (!wide) {
    const start = list.offsetTop + steps[0].offsetTop + 30;
    return Array.from({ length: POINTS + 1 }, (_, i) => [32, -mix(start, height - 70, i / POINTS)]);
  }
  const column = width / steps.length;
  const levels = steps.map((step) => list.offsetTop + step.offsetTop + 44);
  return Array.from({ length: POINTS + 1 }, (_, i) => {
    const x = mix(28, width - 28, i / POINTS);
    const at = Math.min(levels.length - 1, Math.floor(x / column));
    const next = levels[at + 1] ?? levels[at];
    return [x, -mix(levels[at], next, ease(clamp((x / column - at - 0.54) / 0.46)))];
  });
}

/** Five stages joined by one band that climbs as you scroll. */
export default function Timeline({ title, accent, lead, steps }) {
  const stage = useRef(null);
  const canvas = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    const calm = reducedMotion();
    const read = () => {
      if (calm) return 1;
      const { top, height } = stage.current.getBoundingClientRect();
      return clamp((innerHeight * 0.78 - top) / (height * 0.82));
    };
    return drawOnScroll(canvas.current, read, (g, width, height, drawn) => {
      const wide = innerWidth > 1020;
      const color = wide
        ? g.createLinearGradient(0, 0, width, 0)
        : g.createLinearGradient(0, list.current.offsetTop, 0, height);
      COLOR_STOPS.forEach(([at, i]) => color.addColorStop(at, COLORS[i]));
      drawBand(g, route(list.current, wide, width, height), {
        width: wide ? 56 : 44,
        gap: 3.8,
        lineWidth: 1.25,
        color,
        drawn,
      });
    });
  }, []);

  return (
    <section id="plan" className={cx(ui.band, ui.light, b.paper)} aria-labelledby="timeline-title">
      <div className={ui.wrap}>
        <div ref={stage} className={s.stage}>
          <canvas ref={canvas} aria-hidden="true" />
          <div className={s.top}>
            <h2 id="timeline-title" data-reveal>
              {title}{" "}
              <Accent tone="red" block>
                {accent}
              </Accent>
            </h2>
            <p>{lead}</p>
          </div>
          <ol ref={list}>
            {steps.map(({ name, when, get, need }, i) => (
              <li key={name} style={{ "--i": i }} data-reveal>
                <h3>{name}</h3>
                <small>{when}</small>
                <p>
                  <b>You get</b>
                  {get}
                </p>
                <p>
                  <b>We need</b>
                  {need}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
