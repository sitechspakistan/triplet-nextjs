"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import { CASES } from "@/data/home";
import s from "./CaseStudies.module.css";

/** Case cards ride a curved rail as the section scrolls sideways. */
export default function CaseStudies() {
  const root = useRef(null);
  const rail = useRef(null);
  const cards = useRef([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA, ({ conditions }) => {
        if (!conditions.motion) return;

        const items = cards.current.filter(Boolean);
        const distance = () => Math.max(0, rail.current.scrollWidth - innerWidth);
        // Cards dip and tilt the further they are from the centre of the screen.
        const bendAlongArc = () => {
          const mid = innerWidth / 2;
          const span = Math.max(innerWidth, 900);
          const depth = conditions.wide ? Math.min(260, innerHeight * 0.25) : 90;
          const railX = gsap.getProperty(rail.current, "x");
          items.forEach((card) => {
            const centre = card.offsetLeft + railX + card.offsetWidth / 2;
            const d = gsap.utils.clamp(-1.2, 1.2, (centre - mid) / span);
            gsap.set(card, { y: d * d * depth, rotation: d * 8 });
          });
        };

        gsap.to(rail.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            pin: true,
            invalidateOnRefresh: true,
            onUpdate: bendAlongArc,
            onRefresh: bendAlongArc,
          },
        });
      });
    },
    { scope: root }
  );

  const addCard = (i) => (el) => (cards.current[i] = el);

  return (
    <section id="cases" ref={root} className={cx(ui.scene, s.cases)}>
      <div className={cx(ui.wrap, s.heading)}>
        <h2>
          Nothing moves in a straight line. <Accent tone="orange">Especially growth.</Accent>
        </h2>
      </div>

      <div className={s.stage}>
        <div ref={rail} className={s.rail}>
          {CASES.map(({ client, tags, stat, text, accent, image, alt, href = "/portfolio" }, i) => (
            <Link key={client} ref={addCard(i)} href={href} className={s.card}>
              <div className={s.image}>
                <Image
                  src={image}
                  alt={alt ?? `${client} explainer video frame`}
                  fill
                  sizes="(max-width: 820px) 82vw, 520px"
                />
              </div>
              <div className={s.body}>
                <ul className={s.tags}>
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <h3>{client}</h3>
                <div className={s.result}>
                  <strong style={{ color: accent }}>{stat}</strong>
                  <p>{text}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
