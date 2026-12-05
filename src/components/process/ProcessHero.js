"use client";

import { useRef } from "react";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { TONES } from "@/components/service/Icon";
import { MEDIA, SplitText, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import s from "./Process.module.css";

/** Intro plus an "at a glance" card that links to each step below. */
export default function ProcessHero({ tags, title, accent, lead, steps }) {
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
          stagger: 0.12,
          delay: 0.35,
          ease: "power3.out",
        });
        gsap.from("[data-glance] li", {
          x: 30,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.07,
          delay: 0.4,
          ease: "power3.out",
        });
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={s.hero} aria-labelledby="process-page-title">
      <div className={ui.wrap}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Process</span>
            </li>
          </ol>
        </nav>

        <div className={s.heroGrid}>
          <div>
            <ul className={s.tags} data-hero-fade>
              {tags.map((tag) => (
                <li key={tag} className={ui.tag}>
                  {tag}
                </li>
              ))}
            </ul>
            <h1 id="process-page-title" ref={heading}>
              {title}{" "}
              <Accent tone="orange" block>
                {accent}
              </Accent>
            </h1>
            <p className={cx(ui.lead, s.lead)} data-hero-fade>
              {lead}
            </p>
            <div className={ui.btnRow} data-hero-fade>
              <Button href="#contact" variant="hot">
                Start step one
              </Button>
              <Button href={`#step-${steps[0].id}`}>See how it works</Button>
            </div>
          </div>

          <nav className={s.glance} aria-label="Process steps">
            <p>At a glance</p>
            <ol data-glance>
              {steps.map(({ id, short, tone }, i) => (
                <li key={id}>
                  <a href={`#step-${id}`}>
                    <span className={s.glanceNum} style={{ color: TONES[tone] }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {short}
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
