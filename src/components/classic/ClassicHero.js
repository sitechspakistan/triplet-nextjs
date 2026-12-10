"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import BackersMarquee from "@/components/home/BackersMarquee";
import ClutchWidget from "@/components/site/ClutchWidget";
import s from "./Classic.module.css";

const STAR = "M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7z";

function Stars({ className }) {
  return (
    <span className={className} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i}>
          <svg viewBox="0 0 24 24">
            <path d={STAR} />
          </svg>
        </span>
      ))}
    </span>
  );
}

/** The original home hero: headline, two buttons, ratings, the animated collage and backer logos. */
export default function ClassicHero({ before, highlight, after, lead, video }) {
  const ref = useRef(null);

  // Only play the animation while it is on screen.
  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={s.wrap}>
        <div className={s.heroGrid}>
          <div>
            <h1 id="hero-title">
              {before} <span className={s.orange}>{highlight}</span> {after}
            </h1>
            <p className={s.heroLead}>{lead}</p>
            <div className={s.heroButtons}>
              <Button href="/get-a-quote" variant="hot">
                Get a quote
              </Button>
              <Button href="/book-a-meeting">Free consultation</Button>
            </div>
            <div className={s.ratings}>
              <p className={`${s.badge} ${s.trustpilot}`}>
                <span className={s.tpLogo}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={STAR} />
                  </svg>
                  Trustpilot
                </span>
                <Stars className={s.tpStars} />
                <span className={s.srOnly}>Rated 5 out of 5 on Trustpilot</span>
              </p>
              <div className={s.badge}>
                <ClutchWidget />
              </div>
            </div>
          </div>

          <div className={s.heroMedia}>
            <video ref={ref} src={video.src} poster={video.poster} autoPlay muted loop playsInline preload="auto" />
          </div>
        </div>

        <div className={s.backers}>
          <BackersMarquee />
        </div>
      </div>
    </section>
  );
}
