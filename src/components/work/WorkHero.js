"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import QuoteButton from "@/components/site/QuoteButton";
import ui from "@/components/ui/ui.module.css";
import { CLASSIC_HERO } from "@/data/classic-home";
import { MEDIA, SplitText, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import s from "./Work.module.css";

/** Title, stats and the home page hero animation, looping silently. */
export default function WorkHero({ tags, title, accent, lead, stats }) {
  const root = useRef(null);
  const heading = useRef(null);
  const reel = useRef(null);

  // Only play the animation while it is on screen.
  useEffect(() => {
    const el = reel.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
          delay: 0.35,
          ease: "power3.out",
        });
        gsap.from("[data-reel]", {
          scale: 0.92,
          rotation: -2,
          autoAlpha: 0,
          duration: 1.1,
          delay: 0.2,
          ease: "power3.out",
        });
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={s.hero} aria-labelledby="work-title">
      <div className={ui.wrap}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Work</span>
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
            <h1 id="work-title" ref={heading}>
              {title}{" "}
              <Accent tone="orange" block>
                {accent}
              </Accent>
            </h1>
            <p className={cx(ui.lead, s.lead)} data-hero-fade>
              {lead}
            </p>
            <div className={ui.btnRow} data-hero-fade>
              <Button href="#videos" variant="hot">
                Browse the work
              </Button>
              <QuoteButton>Get a quote</QuoteButton>
            </div>
          </div>

          <div className={s.reelLoop} data-reel>
            <video
              ref={reel}
              src={CLASSIC_HERO.video.src}
              poster={CLASSIC_HERO.video.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          </div>
        </div>

        <ul className={s.stats}>
          {stats.map(({ value, label }) => (
            <li key={label} data-hero-fade>
              <strong>{value}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
