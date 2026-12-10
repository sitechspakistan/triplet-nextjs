"use client";

import { useRef, useState } from "react";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import QuoteButton from "@/components/site/QuoteButton";
import Icon, { TONES } from "@/components/service/Icon";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import s from "./HowWeWork.module.css";

/**
 * The three steps, told as you scroll. On wide screens the left panel stays
 * put while a big number rolls from 01 to 03, the step names light up and a
 * line fills; the background glow takes on the active step's colour. Each
 * step card lights up in turn, draws its icon and ticks off its checklist.
 */
export default function HowWeWork({ title, accent, lead, steps }) {
  const root = useRef(null);
  const fill = useRef(null);
  const cards = useRef([]);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const items = cards.current.filter(Boolean);
      const mm = gsap.matchMedia();

      mm.add(MEDIA.motion, () => {
        // Progress line follows the cards through the middle of the screen.
        gsap.fromTo(
          fill.current,
          { scaleY: 0, scaleX: 0 },
          {
            scaleY: 1,
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-cards]",
              start: "top center",
              end: "bottom center",
              scrub: 0.5,
            },
          }
        );

        // The step whose card is crossing the middle of the screen is active.
        // Reading it from overall progress stays right even after a jump.
        ScrollTrigger.create({
          trigger: "[data-cards]",
          start: "top center",
          end: "bottom center",
          onUpdate: (self) => setActive(Math.min(items.length - 1, Math.floor(self.progress * items.length))),
        });

        items.forEach((card) => {
          // The card's own opacity and scale are CSS (they follow the active
          // step), so only its contents are animated here.
          gsap
            .timeline({ scrollTrigger: { trigger: card, start: "top 75%" } })
            .from(card.children, { y: 40, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" })
            .from(card.querySelectorAll("[data-draw]"), { drawSVG: "0%", duration: 0.9, ease: "power2.inOut" }, "-=0.4")
            .from(
              card.querySelectorAll("li"),
              { x: -16, autoAlpha: 0, duration: 0.45, stagger: 0.1, ease: "power2.out" },
              "-=0.5"
            );
        });
      });

      // Without motion every step is simply shown.
      mm.add("(prefers-reduced-motion: reduce)", () => gsap.set(fill.current, { scale: 1 }));
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className={cx(ui.band, s.band)}
      style={{ "--tone": TONES[steps[active].tone] }}
      aria-labelledby="how-title"
    >
      {steps.map(({ tone }, i) => (
        <span
          key={tone + i}
          className={cx(s.glow, i === active && s.glowOn)}
          style={{ "--glow": TONES[tone] }}
          aria-hidden="true"
        />
      ))}

      <div className={cx(ui.wrap, s.grid)}>
        <div className={s.panel}>
          <p className={s.eyebrow}>How we work</p>
          <h2 id="how-title">
            {title} <Accent tone="orange">{accent}</Accent>
          </h2>
          <p className={s.lead}>{lead}</p>

          <div className={s.counter} aria-hidden="true">
            <span className={s.digits} style={{ "--at": active }}>
              {steps.map((_, i) => (
                <span key={i}>{String(i + 1).padStart(2, "0")}</span>
              ))}
            </span>
            <span className={s.of}>/ 0{steps.length}</span>
          </div>

          <div className={s.track}>
            <span className={s.trackFill} ref={fill} aria-hidden="true" />
            <ol className={s.trackList}>
              {steps.map(({ kicker, tone }, i) => (
                <li
                  key={kicker}
                  className={cx(i === active && s.trackOn, i < active && s.trackDone)}
                  style={{ "--step": TONES[tone] }}
                >
                  <span className={s.trackDot} aria-hidden="true" />
                  {kicker}
                </li>
              ))}
            </ol>
          </div>

          <div className={ui.btnRow}>
            <QuoteButton variant="hot">Start step one</QuoteButton>
            <Button href="/process">See the full process</Button>
          </div>
        </div>

        <ol className={s.cards} data-cards>
          {steps.map(({ tone, icon, title, text, points }, i) => (
            <li
              key={title}
              ref={(el) => (cards.current[i] = el)}
              className={cx(s.card, i === active && s.cardOn)}
              style={{ "--step": TONES[tone] }}
            >
              <div className={s.cardHead}>
                <span className={s.cardIcon}>
                  <Icon name={icon} tone={tone} />
                </span>
                <span className={s.cardNum} aria-hidden="true">
                  {i + 1}
                </span>
              </div>
              <p className={s.kicker}>Step {i + 1}</p>
              <h3>{title}</h3>
              <p className={s.text}>{text}</p>
              <ul className={s.points}>
                {points.map((p) => (
                  <li key={p}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
