"use client";

import { useEffect, useRef } from "react";
import s from "./ChristmasGift.module.css";

const DURATION = 12;
const HOLD = 2800;

/**
 * The visitor's video, playing live in a phone. `cue` ({ t }) jumps to a moment
 * and holds it, so people see the words they are typing. `paused` stops it while
 * the real video is being made.
 */
export default function Preview({ engine, details, cue, paused }) {
  const canvas = useRef(null);
  const latest = useRef(details);
  const clock = useRef({ t: 2, holdUntil: 0 });

  useEffect(() => {
    latest.current = details;
  }, [details]);

  useEffect(() => {
    if (cue) clock.current = { t: cue.t, holdUntil: performance.now() + HOLD };
  }, [cue]);

  useEffect(() => {
    if (!engine || paused) return;
    const context = canvas.current.getContext("2d");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let request;
    let last = 0;
    let seen = true;
    const observer = new IntersectionObserver(([entry]) => (seen = entry.isIntersecting));
    observer.observe(canvas.current);

    const tick = (now) => {
      request = requestAnimationFrame(tick);
      const passed = now - last;
      if (passed < 38 || !seen) return;
      last = now;
      const { current } = clock;
      if (now > current.holdUntil && !calm.matches) current.t = (current.t + Math.min(passed, 120) / 1000) % DURATION;
      engine.draw(context, current.t, latest.current);
    };
    request = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
    };
  }, [engine, paused]);

  return (
    <div className={s.phone}>
      <canvas ref={canvas} width={540} height={960} role="img" aria-label="Live preview of your Christmas video" />
      {!engine && <p className={s.loading}>Lighting the lanterns…</p>}
    </div>
  );
}
