"use client";

import { useRef } from "react";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, SplitText, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import { PROCESS_STEPS } from "@/data/home";
import s from "./Process.module.css";

// Shapes the three strokes of the C morph into: a magnifying glass, a speech
// bubble and a play button.
const SHAPES = [
  "M300,330 L238,268 A75,75 0 1 1 132,162 A75,75 0 1 1 238,268",
  "M500,150 Q500,125 525,125 L675,125 Q700,125 700,150 L700,262 Q700,287 675,287 L605,287 L552,335 L560,287 L525,287 Q500,287 500,262 Z",
  "M958,140 L1082,215 L958,290 Z",
];

const C_STROKES = [
  { d: "M730.2,150.7 A170,170 0 0 0 452.8,175", color: "#00B5BC" },
  { d: "M452.8,175 A170,170 0 0 0 452.8,345", color: "#F15B42" },
  { d: "M452.8,345 A170,170 0 0 0 730.2,369.3", color: "#F99E1C" },
];

const SPEECH_LINES = ["M545,178 L655,178", "M545,208 L640,208", "M545,238 L615,238"];

export default function Process() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const [teal, coral, orange] = q('[data-anim="stroke"]');
      const caps = q(`.${s.cap}`);
      const morph = (shape) => ({ morphSVG: shape, strokeWidth: 30 });

      const mm = gsap.matchMedia();
      mm.add(MEDIA, ({ conditions }) => {
        if (!conditions.motion) {
          // Calm, static version: show the finished shapes.
          gsap.set(teal, morph(SHAPES[0]));
          gsap.set(coral, morph(SHAPES[1]));
          gsap.set(orange, morph(SHAPES[2]));
          gsap.set(q('[data-anim="dot"]'), { autoAlpha: 0 });
          return;
        }

        const split = SplitText.create(q(`.${s.title}`), { type: "words" });
        gsap.set(caps, { autoAlpha: 0, y: 24 });
        gsap.set(q(`.${s.tagline}`), { autoAlpha: 0 });
        gsap.set(q('[data-anim="speech-line"], [data-anim="play-ring"]'), { drawSVG: "0%" });

        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top top", end: "+=360%", scrub: 1, pin: true },
          })
          .from(split.words, { yPercent: 120, autoAlpha: 0, stagger: 0.08, duration: 0.4 }, 0)
          .from(
            q('[data-anim="mark"]'),
            { rotation: -120, scale: 0.5, svgOrigin: "600 260", autoAlpha: 0, duration: 0.8, ease: "back.out(1.4)" },
            0
          )
          .to([coral, orange], { opacity: 0.18, duration: 0.3 }, 1)
          .to(q('[data-anim="dot"]'), { scale: 0, transformOrigin: "center", autoAlpha: 0, duration: 0.3 }, 1)
          .to(teal, { ...morph(SHAPES[0]), duration: 1, ease: "power2.inOut" }, 1.1)
          .to(caps[0], { autoAlpha: 1, y: 0, duration: 0.4 }, 1.8)
          .to(coral, { opacity: 1, ...morph(SHAPES[1]), duration: 1, ease: "power2.inOut" }, 2.4)
          .to(caps[1], { autoAlpha: 1, y: 0, duration: 0.4 }, 3.1)
          .to(q('[data-anim="speech-line"]'), { drawSVG: "100%", stagger: 0.12, duration: 0.35 }, 3.2)
          .to(orange, { opacity: 1, ...morph(SHAPES[2]), duration: 1, ease: "power2.inOut" }, 3.8)
          .to(q('[data-anim="play-ring"]'), { drawSVG: "100%", duration: 0.6 }, 4.5)
          .to(caps[2], { autoAlpha: 1, y: 0, duration: 0.4 }, 4.5)
          .to(q(`.${s.tagline}`), { autoAlpha: 1, duration: 0.4 }, 5.1)
          .to({}, { duration: 0.4 });

        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section id="process" ref={root} className={cx(ui.scene, s.process)}>
      <div className={cx(ui.wrap, s.inner)}>
        <h2 className={s.title}>
          One C. Three strokes. <Accent tone="teal">Our whole process.</Accent>
        </h2>

        <div className={s.stage}>
          <svg
            viewBox="0 0 1200 470"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="The three strokes of the Creative Triplet C turn into a magnifying glass, a speech bubble and a play button"
          >
            <g data-anim="mark">
              <circle
                data-anim="play-ring"
                cx="1000"
                cy="215"
                r="128"
                fill="none"
                stroke="#F99E1C"
                strokeWidth="10"
                opacity=".45"
              />
              {SPEECH_LINES.map((d) => (
                <path
                  key={d}
                  data-anim="speech-line"
                  d={d}
                  fill="none"
                  stroke="#F15B42"
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity=".6"
                />
              ))}
              {C_STROKES.map(({ d, color }) => (
                <path
                  key={d}
                  data-anim="stroke"
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth="64"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
              <circle data-anim="dot" cx="452.8" cy="175" r="23" fill="#28245F" />
              <circle data-anim="dot" cx="452.8" cy="345" r="23" fill="#C0483A" />
            </g>
          </svg>
        </div>

        <ol className={s.caps}>
          {PROCESS_STEPS.map(({ tone, stroke, title, text }) => (
            <li key={title} className={s.cap}>
              <Accent tone={tone}>{stroke}</Accent>
              <b>{title}</b>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className={s.tagline}>One in-house team. No freelancers.</p>
      </div>
    </section>
  );
}
