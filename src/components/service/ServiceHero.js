"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, gsap, revealWords, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import VideoStack from "@/components/pricing/VideoStack";
import { CLASSIC_HERO } from "@/data/classic-home";
import { BACKERS } from "@/data/home";
import Stars from "./Stars";
import s from "./ServiceHero.module.css";

// Logos are sized to roughly equal area so wide and square marks read as the same weight.
const LOGO_AREA = 1900;
const logoSize = ({ width, height }) => {
  const ratio = width / height;
  const w = Math.round(Math.sqrt(LOGO_AREA * ratio));
  return { width: w, height: Math.round(w / ratio) };
};

/**
 * Hero for /services and each service page. With `videos` the right side is the
 * looping Vimeo reel; without, it is the animated collage from the home page.
 * `showTrust` is the strip below with the backers' logos and Clutch rating.
 */
export default function ServiceHero({
  crumbs,
  tags,
  title,
  accent,
  lead,
  videos,
  primary,
  secondary,
  showTrust = true,
}) {
  if (!videos) preload(CLASSIC_HERO.video.poster, { as: "image", fetchPriority: "high" });

  const root = useRef(null);
  const heading = useRef(null);
  const video = useRef(null);
  const frame = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const split = revealWords(heading.current);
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

  // Only play the collage while it is on screen.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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

          <div ref={frame} className={cx(!videos && s.loop)}>
            {videos ? (
              <VideoStack videos={videos} label="Examples of our work" />
            ) : (
              <video
                ref={video}
                src={CLASSIC_HERO.video.src}
                poster={CLASSIC_HERO.video.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            )}
          </div>
        </div>

        {showTrust && (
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
        )}
      </div>
    </section>
  );
}
