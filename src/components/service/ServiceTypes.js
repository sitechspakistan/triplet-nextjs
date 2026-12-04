"use client";

import { useRef } from "react";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import Icon from "./Icon";
import s from "./ServiceTypes.module.css";

/** Grid of formats. Each card rises in and its icon draws itself. */
export default function ServiceTypes({ title, accent, intro, items }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        gsap.utils.toArray(`.${s.card}`).forEach((card) => {
          gsap
            .timeline({ scrollTrigger: { trigger: card, start: "top 85%" } })
            .from(card, { y: 40, autoAlpha: 0, duration: 0.7, ease: "power3.out" })
            .from(
              card.querySelectorAll("[data-draw]"),
              { drawSVG: 0, duration: 0.8, stagger: 0.15, ease: "power2.out" },
              "-=0.4"
            );
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={cx(ui.band, s.section)} aria-labelledby="types-title">
      <div className={ui.wrap}>
        <div className={ui.headRow}>
          <h2 id="types-title" data-reveal>
            {title} <Accent tone="coral">{accent}</Accent>
          </h2>
          <p>{intro}</p>
        </div>

        <ul className={s.grid}>
          {items.map(({ icon, tone, title, text, link }) => (
            <li key={title} className={s.card}>
              <Icon name={icon} tone={tone} className={s.icon} />
              <h3>{title}</h3>
              <p>{text}</p>
              {link && <Link href={link.href}>{link.label}</Link>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
