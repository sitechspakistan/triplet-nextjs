"use client";

import { useRef } from "react";
import Image from "next/image";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import { SERVICES } from "@/data/home";
import s from "./Services.module.css";

/** Service cards scroll like a film strip under a "Now playing" playhead. */
export default function Services() {
  const root = useRef(null);
  const track = useRef(null);
  const clips = useRef([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA, ({ conditions }) => {
        if (!conditions.motion) return;

        const cards = clips.current.filter(Boolean);
        // Scroll until the last card is centred under the playhead.
        const distance = () => {
          const last = cards[cards.length - 1];
          return last.offsetLeft + last.offsetWidth / 2 - innerWidth / 2;
        };
        const highlightCentred = () => {
          const mid = innerWidth / 2;
          cards.forEach((card) => {
            const { left, right } = card.getBoundingClientRect();
            card.classList.toggle(s.active, left < mid && right > mid);
          });
        };

        gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            pin: true,
            invalidateOnRefresh: true,
            onUpdate: highlightCentred,
            onRefresh: highlightCentred,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="services" ref={root} className={cx(ui.scene, s.services)}>
      <div className={cx(ui.wrap, s.heading)}>
        <h2>
          Videos that help you raise, sell and scale, <Accent tone="orange">timed to the second.</Accent>
        </h2>
      </div>

      <div className={s.timeline}>
        <div className={s.ruler} aria-hidden="true" />
        <div className={s.playhead} aria-hidden="true">
          <span>Now playing</span>
        </div>

        <ul ref={track} className={s.track}>
          {SERVICES.map(({ tag, title, text, color, image, fit }, i) => (
            <li key={title} ref={(el) => (clips.current[i] = el)} className={s.clip}>
              <small>{tag}</small>
              <div className={s.thumb} style={{ background: color }}>
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(max-width: 820px) 70vw, 440px"
                  className={fit === "contain" ? s.contain : undefined}
                />
              </div>
              <b>{title}</b>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
