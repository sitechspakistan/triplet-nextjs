"use client";

import { useRef } from "react";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import Icon from "./Icon";
import s from "./ProcessPath.module.css";

const PATH = "M30,140 C220,20 380,180 600,100 S980,20 1170,90";

/** Four steps joined by a path. On wide screens a dot travels the path and lights each step it passes. */
export default function ProcessPath({ turnaround, text, steps }) {
  const root = useRef(null);
  const path = useRef(null);
  const guide = useRef(null);
  const line = useRef(null);
  const dot = useRef(null);
  const items = useRef([]);

  useGSAP(
    () => {
      const cards = items.current.filter(Boolean);
      const light = (progress) =>
        cards.forEach((card, i) => card.classList.toggle(s.on, progress >= i / cards.length + 0.02));

      const mm = gsap.matchMedia();
      mm.add({ ...MEDIA, path: "(min-width: 961px)" }, ({ conditions }) => {
        if (!conditions.motion) {
          light(1);
          return;
        }

        if (conditions.path) {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: path.current,
                start: "top 75%",
                end: "+=700",
                scrub: 1,
                onUpdate: (self) => light(self.progress),
              },
            })
            .fromTo(line.current, { drawSVG: 0 }, { drawSVG: "100%", ease: "none" }, 0)
            .to(
              dot.current,
              { motionPath: { path: guide.current, align: guide.current, alignOrigin: [0.5, 0.5] }, ease: "none" },
              0
            );
        } else {
          cards.forEach((card) =>
            ScrollTrigger.create({ trigger: card, start: "top 70%", onEnter: () => card.classList.add(s.on) })
          );
        }

        gsap.from(cards, {
          y: 40,
          autoAlpha: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: cards[0], start: "top 85%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="process" className={ui.band} aria-labelledby="process-title">
      <div className={ui.wrap}>
        <div className={ui.headRow}>
          <div>
            <h2 id="process-title" data-reveal>
              Stress-free video creation, <Accent tone="orange">from idea to final frame.</Accent>
            </h2>
            <span className={s.weeks}>
              <i />
              Typical turnaround: {turnaround}
            </span>
          </div>
          <p>{text}</p>
        </div>

        <div ref={path} className={s.path} aria-hidden="true">
          <svg viewBox="0 0 1200 200" preserveAspectRatio="none">
            <path ref={guide} d={PATH} className={s.guide} />
            <path ref={line} d={PATH} className={s.line} />
            <circle ref={dot} r="14" fill="var(--orange)" />
          </svg>
        </div>

        <ol className={s.steps}>
          {steps.map(({ icon, tone, title, text }, i) => (
            <li key={title} ref={(el) => (items.current[i] = el)} className={s.step}>
              <div className={s.frame}>
                <Icon name={icon} tone={tone} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
