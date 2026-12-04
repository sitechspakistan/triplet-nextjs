"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, SplitText, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import { BACKERS, SHOWREEL } from "@/data/home";
import Stars from "./Stars";
import s from "./ServiceHero.module.css";

// Logos are sized to roughly equal area so wide and square marks read as the same weight.
const LOGO_AREA = 1900;
const logoSize = ({ width, height }) => {
  const ratio = width / height;
  const w = Math.round(Math.sqrt(LOGO_AREA * ratio));
  return { width: w, height: Math.round(w / ratio) };
};

export default function ServiceHero({ crumbs, tags, title, accent, lead, reelLabel, primary, secondary }) {
  preload(SHOWREEL.poster, { as: "image", fetchPriority: "high" });

  const root = useRef(null);
  const heading = useRef(null);
  const video = useRef(null);
  const frame = useRef(null);
  const [muted, setMuted] = useState(true);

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
        gsap.from(frame.current, {
          scale: 0.92,
          rotation: 2,
          autoAlpha: 0,
          duration: 1.1,
          delay: 0.2,
          ease: "power3.out",
        });
        // Parallax: the reel drifts up and grows slightly as the hero scrolls away.
        gsap.to(frame.current, {
          yPercent: -8,
          scale: 1.04,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        return () => split.revert();
      });
    },
    { scope: root }
  );

  // Only spend CPU on the showreel while it is on screen.
  useEffect(() => {
    const el = video.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const el = video.current;
    el.muted = !el.muted;
    if (!el.muted) {
      el.currentTime = 0;
      el.play().catch(() => {});
    }
    setMuted(el.muted);
  };

  return (
    <section ref={root} className={s.hero} aria-labelledby="hero-title">
      <div className={ui.wrap}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <ol>
            {crumbs.map(({ label, href }) => (
              <li key={label}>{href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
            ))}
          </ol>
        </nav>

        <div className={s.grid}>
          <div>
            {tags?.length > 0 && (
              <ul className={s.tags} data-hero-fade>
                {tags.map((tag) => (
                  <li key={tag} className={ui.tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            )}
            <h1 id="hero-title" ref={heading}>
              {title}{" "}
              <Accent tone="orange" block>
                {accent}
              </Accent>
            </h1>
            <p className={cx(ui.lead, s.lead)} data-hero-fade>
              {lead}
            </p>
            <div className={ui.btnRow} data-hero-fade>
              <Button href={primary.href} variant="hot">
                {primary.label}
              </Button>
              <Button href={secondary.href}>{secondary.label}</Button>
            </div>
          </div>

          <div ref={frame} className={s.video}>
            <video
              ref={video}
              src={SHOWREEL.src}
              poster={SHOWREEL.poster}
              aria-label={`Creative Triplet ${reelLabel.toLowerCase()}`}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <div className={s.videoBar}>
              <span>{reelLabel}</span>
              <Button variant="hot" size="sm" onClick={toggleSound} aria-pressed={!muted}>
                {muted ? "Play with sound" : "Mute"}
              </Button>
            </div>
          </div>
        </div>

        <div className={s.trust}>
          <p>Our clients are backed by</p>
          <ul className={s.logos}>
            {BACKERS.map((logo) => (
              <li key={logo.name}>
                <Image src={logo.src} alt={logo.name} {...logoSize(logo)} />
              </li>
            ))}
          </ul>
          <p className={s.rating}>
            <Stars size={16} />
            Rated 5.0 on Clutch
          </p>
        </div>
      </div>
    </section>
  );
}
