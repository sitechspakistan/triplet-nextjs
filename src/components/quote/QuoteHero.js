"use client";

import { useRef } from "react";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { STUDIO } from "@/data/services";
import { MEDIA, SplitText, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import QuoteForm from "./QuoteForm";
import s from "./Quote.module.css";

const STAR = "M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7z";

/** Intro and "what happens next" on the left, the quote form on the right. */
export default function QuoteHero({ title, accent, lead, next, types, budgets }) {
  const root = useRef(null);
  const heading = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const split = SplitText.create(heading.current, { type: "words", mask: "words" });
        gsap.from(split.words, { yPercent: 110, duration: 0.9, stagger: 0.04, ease: "power4.out" });
        gsap.from("[data-hero-fade]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.3,
          ease: "power3.out",
        });
        gsap.from("[data-quote-card]", { y: 60, autoAlpha: 0, duration: 1, delay: 0.2, ease: "power3.out" });
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={s.hero} aria-labelledby="quote-title">
      <div className={cx(ui.wrap, s.grid)}>
        <div className={s.intro}>
          <nav className={s.crumbs} aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <span aria-current="page">Get a quote</span>
              </li>
            </ol>
          </nav>

          <h1 id="quote-title" ref={heading}>
            {title}{" "}
            <Accent tone="orange" block>
              {accent}
            </Accent>
          </h1>
          <p className={cx(ui.lead, s.lead)} data-hero-fade>
            {lead}
          </p>
        </div>

        <div className={s.formCol} data-quote-card>
          <QuoteForm types={types} budgets={budgets} />
        </div>

        <div className={s.more}>
          <h2 className={s.nextTitle} data-hero-fade>
            What happens next
          </h2>
          <ol className={s.next}>
            {next.map(({ title, text }) => (
              <li key={title} data-hero-fade>
                <b>{title}</b>
                <span>{text}</span>
              </li>
            ))}
          </ol>

          <div className={s.trust} data-hero-fade>
            <a href={STUDIO.clutch} target="_blank" rel="noopener" className={s.rating}>
              <span className={s.stars} aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <svg key={i} viewBox="0 0 24 24">
                    <path d={STAR} />
                  </svg>
                ))}
              </span>
              <b>5.0</b> on Clutch
            </a>
            {/* Phone hidden for now.
            <span>
              Prefer to talk? <a href={STUDIO.phones[0].href}>{STUDIO.phones[0].label}</a>
            </span>
            */}
          </div>
        </div>
      </div>
    </section>
  );
}
