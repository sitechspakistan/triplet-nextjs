"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { SHOWREEL } from "@/data/home";
import { MEDIA, SplitText, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import VideoPlayer from "./VideoPlayer";
import s from "./Work.module.css";

/** Title, stats and the showreel, which plays in the lightbox. */
export default function WorkHero({ tags, title, accent, lead, stats }) {
  const root = useRef(null);
  const heading = useRef(null);
  const [playing, setPlaying] = useState(false);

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
              <Button href="/get-a-quote">Get a quote</Button>
            </div>
          </div>

          <button type="button" className={s.reel} onClick={() => setPlaying(true)} data-reel>
            <Image src={SHOWREEL.poster} alt="" fill priority sizes="(max-width: 900px) 100vw, 46vw" />
            <span className={s.reelPlay} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className={s.reelLabel}>Watch our showreel</span>
          </button>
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

      <VideoPlayer
        item={playing ? { src: SHOWREEL.src, poster: SHOWREEL.poster } : null}
        label="Creative Triplet showreel"
        onClose={() => setPlaying(false)}
      />
    </section>
  );
}
