"use client";

import { useEffect, useRef, useState } from "react";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import { drawOnScroll, reducedMotion } from "@/lib/engraving/animate";
import { drawStrands } from "@/lib/engraving/draw";
import { clamp, ease } from "@/lib/engraving/shapes";
import s from "./Suppliers.module.css";

/** Pinned while you scroll: seven tangled strands comb out into one band, and the text changes with them. */
export default function Suppliers({ before, after, names }) {
  const [tidy, setTidy] = useState(false);
  const section = useRef(null);
  const pin = useRef(null);
  const canvas = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    const calm = reducedMotion();
    const read = () => {
      const { top, height } = section.current.getBoundingClientRect();
      const pinTop = parseFloat(getComputedStyle(pin.current).top);
      const progress = clamp((pinTop - top) / (height - pin.current.offsetHeight));
      const t = ease(clamp((progress - 0.12) / 0.62));
      return calm ? Math.round(t) : t;
    };
    return drawOnScroll(canvas.current, read, (g, width, height, t) => {
      const small = width <= 760;
      const edge = list.current.offsetLeft;
      drawStrands(g, t, {
        width,
        height,
        from: edge + (small ? 84 : 120),
        to: width - edge - (small ? 52 : 110),
      });
      setTidy(t > 0.5);
    });
  }, []);

  return (
    <section ref={section} className={cx(ui.light, s.section, tidy && s.tidy)}>
      <div ref={pin} className={s.pin}>
        <div className={s.say}>
          <div className={s.before}>
            <h2 data-reveal>
              {before.title}{" "}
              <Accent tone="red" block>
                {before.accent}
              </Accent>
            </h2>
            <p>{before.text}</p>
          </div>
          <div className={s.after}>
            <h2 data-reveal>
              {after.title}{" "}
              <Accent tone="red" block>
                {after.accent}
              </Accent>
            </h2>
            <p>{after.text}</p>
          </div>
        </div>
        <div className={s.web}>
          <canvas ref={canvas} aria-hidden="true" />
          <ol ref={list}>
            {names.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ol>
          <span className={s.producer}>Producer</span>
          <b className={s.you}>You</b>
        </div>
      </div>
    </section>
  );
}
