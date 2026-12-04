"use client";

import { useRef } from "react";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import { TONES } from "./Icon";
import { C_STROKES, SHAPES } from "./shapes";
import s from "./WhatIs.module.css";

const STROKE_TONES = [TONES.teal, TONES.coral, TONES.orange];

/** Definition section. As it scrolls in, the brand C morphs into the service's symbol. */
export default function WhatIs({ shape, title, accent, definition, text }) {
  const root = useRef(null);
  const strokes = useRef([]);
  const extras = useRef(null);
  const target = SHAPES[shape];

  useGSAP(
    () => {
      const [b1, b2, b3] = strokes.current;
      const morphTo = (el, i) => ({ morphSVG: target.paths[i], strokeWidth: target.widths[i] });
      const mm = gsap.matchMedia();

      mm.add(MEDIA.motion, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 70%", end: "center 45%", scrub: 1 } })
          .to(b1, { ...morphTo(b1, 0), ease: "power2.inOut" }, 0)
          .to(b2, { ...morphTo(b2, 1), ease: "power2.inOut" }, 0.1)
          .to(b3, { ...morphTo(b3, 2), ease: "power2.inOut" }, 0.2)
          .set(extras.current, { autoAlpha: 1 }, 0.8)
          .fromTo(
            extras.current.children,
            { drawSVG: "50% 50%" },
            { drawSVG: "0% 100%", stagger: 0.05, duration: 0.3 },
            0.8
          );
      });

      // Without motion, show the finished symbol straight away.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        [b1, b2, b3].forEach((el, i) => gsap.set(el, morphTo(el, i)));
        gsap.set(extras.current, { autoAlpha: 1 });
      });
    },
    { scope: root, dependencies: [shape] }
  );

  return (
    <section ref={root} className={cx(ui.band, s.section)} aria-labelledby="what-title">
      <div className={cx(ui.wrap, s.grid)}>
        <svg className={s.art} viewBox="0 0 400 400" role="img" aria-label={target.label}>
          {C_STROKES.map((d, i) => (
            <path
              key={d}
              ref={(el) => (strokes.current[i] = el)}
              d={d}
              fill="none"
              stroke={STROKE_TONES[i]}
              strokeWidth="58"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          <g ref={extras} className={s.extras} stroke={TONES.orange} strokeWidth="14" strokeLinecap="round">
            {target.extras.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </svg>

        <div>
          <h2 id="what-title" data-reveal>
            {title} <Accent tone="teal">{accent}</Accent>
          </h2>
          <p className={s.definition}>{definition}</p>
          <p className={s.text}>{text}</p>
        </div>
      </div>
    </section>
  );
}
