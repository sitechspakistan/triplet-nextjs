"use client";

import { useRef } from "react";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import { BOUNCE_STATS } from "@/data/home";
import s from "./BouncingBall.module.css";

// Horizontal landing spot of each stat, as a fraction of the stage width.
const STOPS = [0.14, 0.38, 0.62, 0.86];
const FLOOR = 0.68; // floor line, as a fraction of the stage height
const HOP = 1.4; // timeline time per hop

/**
 * "Squash and stretch": while the section is pinned, scrolling bounces the ball
 * from stat to stat. It stretches as it falls, squashes on impact, and each
 * stat pops in (and counts up) as the ball lands on it.
 */
export default function BouncingBall() {
  const root = useRef(null);
  const stage = useRef(null);
  const ball = useRef(null);
  const shadow = useRef(null);
  const stats = useRef([]);
  const numbers = useRef([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const el = stage.current;
        const x = (f) => () => el.clientWidth * f;
        const y = (above) => () => el.clientHeight * (FLOOR - above);

        gsap.set(stats.current, { autoAlpha: 0, y: 24 });
        gsap.set(ball.current, { x: x(0.02), y: y(0.45) });
        gsap.set(shadow.current, { x: x(0.02), scale: 0.3 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=260%",
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });

        STOPS.forEach((stop, i) => {
          const t = i * HOP;
          tl.to([ball.current, shadow.current], { x: x(stop), duration: 1, ease: "none" }, t)
            // Rise, then stretch as it falls.
            .to(
              ball.current,
              {
                keyframes: [
                  { y: y(0.34), scaleY: 1.15, scaleX: 0.88, duration: 0.45, ease: "power2.out" },
                  { y: y(0), scaleY: 1.2, scaleX: 0.85, duration: 0.55, ease: "power2.in" },
                ],
              },
              t
            )
            .to(
              shadow.current,
              {
                keyframes: [
                  { scale: 0.45, opacity: 0.3, duration: 0.45 },
                  { scale: 1, opacity: 0.7, duration: 0.55 },
                ],
              },
              t
            )
            // Squash on impact, then spring back.
            .to(ball.current, { scaleY: 0.55, scaleX: 1.45, duration: 0.12, ease: "power1.out" }, t + 1)
            .to(ball.current, { scaleY: 1, scaleX: 1, duration: 0.28, ease: "back.out(3)" }, t + 1.12)
            .to(stats.current[i], { autoAlpha: 1, y: 0, duration: 0.4, ease: "back.out(2)" }, t + 1);

          const { count } = BOUNCE_STATS[i];
          const number = numbers.current[i];
          if (count) {
            const counter = { v: 0 };
            tl.to(
              counter,
              {
                v: count.to,
                duration: 0.4,
                onUpdate: () => {
                  number.textContent = `${count.prefix ?? ""}${Math.round(counter.v)}${count.suffix ?? ""}`;
                },
              },
              t + 1
            );
          }
        });

        // Hold on the final landing before the section unpins.
        tl.to({}, { duration: 0.5 });
      });
    },
    { scope: root }
  );

  return (
    <section id="bounce" ref={root} className={cx(ui.scene, s.bounce)} aria-labelledby="bounce-title">
      <h2 id="bounce-title" className={s.title}>
        Every animator starts with a bouncing ball. <Accent tone="orange">Ours landed here.</Accent>
      </h2>

      <div ref={stage} className={s.stage}>
        <div className={s.floor} aria-hidden="true" />
        <div ref={shadow} className={s.shadow} aria-hidden="true" />
        <div ref={ball} className={s.ball} aria-hidden="true" />

        <ul className={s.stats}>
          {BOUNCE_STATS.map(({ value, label }, i) => (
            <li
              key={label}
              ref={(el) => (stats.current[i] = el)}
              className={s.stat}
              style={{ left: `${STOPS[i] * 100}%` }}
            >
              <strong ref={(el) => (numbers.current[i] = el)}>{value}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
