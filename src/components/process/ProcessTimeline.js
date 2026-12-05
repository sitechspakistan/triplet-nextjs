"use client";

import { useRef } from "react";
import Image from "next/image";
import { TONES } from "@/components/service/Icon";
import { MEDIA, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import s from "./Process.module.css";

/**
 * The seven steps on a vertical line. As you scroll, the line fills with the
 * brand colours, a ball travels down it, and each step's node lights up as
 * the ball reaches it.
 */
export default function ProcessTimeline({ steps }) {
  const root = useRef(null);
  const fill = useRef(null);
  const ball = useRef(null);
  const items = useRef([]);

  useGSAP(
    () => {
      const rows = items.current.filter(Boolean);
      const mm = gsap.matchMedia();

      mm.add(MEDIA, ({ conditions }) => {
        if (!conditions.motion) {
          rows.forEach((row) => row.classList.add(s.on));
          gsap.set(fill.current, { scaleY: 1 });
          return;
        }

        // The line fills and the ball travels from the first node to the last.
        const progress = { trigger: root.current, start: "top 55%", end: "bottom 55%", scrub: 0.6 };
        gsap.fromTo(fill.current, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: progress });
        gsap.fromTo(
          ball.current,
          { y: 0 },
          {
            y: () => fill.current.parentElement.offsetHeight,
            ease: "none",
            scrollTrigger: { ...progress, invalidateOnRefresh: true },
          }
        );

        rows.forEach((row) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top 55%",
            onEnter: () => row.classList.add(s.on),
            onLeaveBack: () => row.classList.remove(s.on),
          });

          const fromSide = conditions.wide && row.dataset.flip ? -1 : 1;
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 80%" } })
            .from(row.querySelector("[data-copy]"), { y: 40, autoAlpha: 0, duration: 0.7, ease: "power3.out" })
            .from(
              row.querySelector("[data-art]"),
              {
                x: conditions.wide ? 60 * fromSide : 0,
                y: conditions.wide ? 0 : 30,
                rotation: 2 * fromSide,
                autoAlpha: 0,
                duration: 0.8,
                ease: "power3.out",
              },
              "-=0.5"
            );
        });
      });
    },
    { scope: root }
  );

  return (
    <section className={s.timelineBand} aria-label="Our seven-step process">
      <div className={s.timelineWrap}>
        <div ref={root} className={s.timeline}>
          <span className={s.rail} aria-hidden="true">
            <span ref={fill} className={s.railFill} />
          </span>
          <span ref={ball} className={s.ball} aria-hidden="true" />

          <ol className={s.steps}>
            {steps.map(({ id, title, tone, you, text, languages, image }, i) => (
              <li
                key={id}
                id={`step-${id}`}
                ref={(el) => (items.current[i] = el)}
                className={s.step}
                data-flip={i % 2 ? "" : undefined}
                style={{ "--tone": TONES[tone] }}
              >
                <span className={s.node} aria-hidden="true">
                  {i + 1}
                </span>

                <div className={s.copy} data-copy>
                  <span className={s.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                  <h2>{title}</h2>
                  {text.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {languages && (
                    <ul className={s.languages} aria-label="Voice-over languages and accents">
                      {languages.map(({ label, flag }) => (
                        <li key={label}>
                          <Image src={`/images/process/flags/${flag}.png`} alt="" width={20} height={12} />
                          {label}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className={s.you}>
                    <b>Your part:</b> {you}
                  </p>
                </div>

                <div className={s.art} data-art>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1024}
                    height={600}
                    sizes="(max-width: 820px) 100vw, 42vw"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
