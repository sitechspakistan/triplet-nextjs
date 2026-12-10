"use client";

import { useRef } from "react";
import Image from "next/image";
import QuoteButton from "@/components/site/QuoteButton";
import { TONES } from "@/components/service/Icon";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import SectionHead from "./SectionHead";
import s from "./ClientWall.module.css";

const logoSrc = (i) => `/images/option-2/clients/${String(i + 1).padStart(2, "0")}.png`;

/** Splits "$850M+" into prefix, number and suffix so the number can count up. */
function parse(value) {
  const [, pre, num, post] = value.match(/^([^\d]*)([\d,.]+)(.*)$/) || [];
  return num ? { pre, num: parseFloat(num.replace(/,/g, "")), decimals: num.split(".")[1]?.length || 0, post } : null;
}

/** One marquee row; the set is drawn twice so the loop is seamless. */
function LogoRow({ logos, reverse = false }) {
  const tiles = (hidden) =>
    logos.map(({ name, index }) => (
      <li key={name + hidden} className={s.tile} aria-hidden={hidden || undefined}>
        <Image src={logoSrc(index)} alt={hidden ? "" : name} width={160} height={56} />
      </li>
    ));
  return (
    <div className={s.row}>
      <ul className={cx(s.track, reverse && s.reverse)}>
        {tiles(false)}
        {tiles(true)}
      </ul>
    </div>
  );
}

/**
 * Client wall: heading with the sectors we work in, two rows of colour logos
 * drifting in opposite directions, and the headline numbers counting up.
 */
export default function ClientWall({ eyebrow, title, accent, lead, sectors, logos, numbers }) {
  const root = useRef(null);
  const indexed = logos.map((name, index) => ({ name, index }));
  const half = Math.ceil(indexed.length / 2);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const counters = gsap.utils.toArray("[data-count]", root.current);
        counters.forEach((el) => {
          const target = parse(el.dataset.count);
          if (!target) return;
          const state = { n: 0 };
          const show = () => {
            el.textContent = `${target.pre}${state.n.toFixed(target.decimals)}${target.post}`;
          };
          show();
          gsap.to(state, {
            n: target.num,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
            onUpdate: show,
          });
        });
        // Put the real figures back if motion is switched off mid-visit.
        return () =>
          counters.forEach((el) => {
            el.textContent = el.dataset.count;
          });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={cx(ui.band, s.band)} aria-labelledby="clients-title">
      <div className={ui.wrap}>
        <SectionHead id="clients-title" eyebrow={eyebrow} title={title} accent={accent} tone="red" lead={lead}>
          <ul className={s.sectors} aria-label="Industries we work in">
            {sectors.map((sector) => (
              <li key={sector}>{sector}</li>
            ))}
          </ul>
        </SectionHead>
      </div>

      <div className={s.rows}>
        <LogoRow logos={indexed.slice(0, half)} />
        <LogoRow logos={indexed.slice(half)} reverse />
      </div>

      <div className={ui.wrap}>
        <div className={s.stats}>
          <ul className={s.numbers}>
            {numbers.map(({ value, label, tone }) => (
              <li key={label} style={{ "--tone": TONES[tone] }}>
                <strong aria-label={value}>
                  <span data-count={value} aria-hidden="true">
                    {value}
                  </span>
                </strong>
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <div className={s.join}>
            <p>
              Your logo <b>next?</b>
            </p>
            <QuoteButton variant="hot">
              Start a project <span aria-hidden="true">→</span>
            </QuoteButton>
          </div>
        </div>
      </div>
    </section>
  );
}
