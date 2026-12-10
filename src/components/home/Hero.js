"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import QuoteButton from "@/components/site/QuoteButton";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import { SHOWREEL } from "@/data/home";
import BackersMarquee from "./BackersMarquee";
import s from "./Hero.module.css";

/**
 * Home hero. `overlay` is drawn over the showreel frame without being clipped
 * by it; `backers` swaps in another logo list (e.g. one with brand colours).
 */
export default function Hero({ overlay = null, backers }) {
  preload(SHOWREEL.poster, { as: "image", fetchPriority: "high" });

  const video = useRef(null);
  const [muted, setMuted] = useState(true);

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

  // Restart the showreel from the top with sound on.
  const watchShowreel = () => {
    const el = video.current;
    el.muted = false;
    el.currentTime = 0;
    el.play().catch(() => {});
    setMuted(false);
  };

  return (
    <section id="hero" className={cx(ui.scene, s.hero)}>
      <div className={cx(ui.wrap, s.inner)}>
        <div className={s.copy}>
          <h1>
            Videos that helped raise $850M+ for VC-backed startups{" "}
            <Accent tone="orange" block>
              through animation.
            </Accent>
          </h1>
          <p>
            From seed to Series D, we help high-growth teams simplify their story, accelerate go-to-market and drive
            adoption with videos built to convert, not just impress.
          </p>
          <div className={ui.btnRow}>
            <QuoteButton variant="hot">Get a quote</QuoteButton>
            <Button onClick={watchShowreel}>Watch the showreel</Button>
          </div>
        </div>
      </div>

      <div className={s.video}>
        <video
          ref={video}
          src={SHOWREEL.src}
          poster={SHOWREEL.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className={s.videoBar}>
          <span>{SHOWREEL.label}</span>
          <Button variant="hot" size="sm" onClick={toggleSound} aria-pressed={!muted}>
            {muted ? "Play with sound" : "Mute"}
          </Button>
        </div>
      </div>

      {overlay && <div className={s.overlay}>{overlay}</div>}

      <div className={s.backers}>
        <BackersMarquee logos={backers} />
      </div>
    </section>
  );
}
