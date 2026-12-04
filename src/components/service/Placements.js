"use client";

import { Fragment, useRef } from "react";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import s from "./Placements.module.css";

/** Two rows of outlined words that slide in opposite directions as the section scrolls past. */
export default function Placements({ title, accent, text, rows }) {
  const root = useRef(null);
  const rowRefs = useRef([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        rowRefs.current.forEach((row, i) => {
          const travel = () => -(row.scrollWidth - innerWidth) * 0.6;
          const [from, to] = i % 2 ? [travel, 0] : [0, travel];
          gsap.fromTo(
            row,
            { x: from },
            {
              x: to,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={s.section} aria-labelledby="live-title">
      <div className={cx(ui.wrap, s.head)}>
        <h2 id="live-title" data-reveal>
          {title} <Accent tone="teal">{accent}</Accent>
        </h2>
        <p>{text}</p>
      </div>
      <div className={s.rows} aria-hidden="true">
        {rows.map((words, r) => (
          <div key={r} ref={(el) => (rowRefs.current[r] = el)} className={s.row}>
            {/* Repeat the list so the row is always wider than the screen. */}
            {[...words, ...words].map((word, i) => (
              <Fragment key={i}>
                {i > 0 && <b>·</b>}
                <span className={(i + r) % 2 ? undefined : s.filled}>{word}</span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
