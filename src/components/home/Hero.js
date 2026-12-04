"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import { SHOWREEL } from "@/data/home";
import BackersMarquee from "./BackersMarquee";
import s from "./Hero.module.css";

export default function Hero() {
  preload(SHOWREEL.poster, { as: "image", fetchPriority: "high" });

  const track = useRef(null);
  const root = useRef(null);
  const copy = useRef(null);
  const frame = useRef(null);
  const video = useRef(null);
  const backers = useRef(null);
  const pin = useRef(null);
  const [muted, setMuted] = useState(true);

  // Scroll: the copy lifts away while the showreel grows to fill the screen.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA, ({ conditions }) => {
        if (!conditions.motion) return;
        const { wide } = conditions;

        const fullScreen = wide
          ? { right: 0, width: () => innerWidth, height: () => innerHeight, borderRadius: 0 }
          : { left: 0, right: 0, bottom: 0, height: () => innerHeight, borderRadius: 0 };

        // The hero is held in place by CSS `position: sticky` inside a taller
        // track rather than a ScrollTrigger pin: pinning wraps and moves the
        // section in the DOM, which restarts its CSS entrance animation.
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: track.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        tl.to(copy.current, { y: -60, autoAlpha: 0, duration: 0.4 }, 0)
          .to(backers.current, { autoAlpha: 0, duration: 0.3 }, 0)
          .to(frame.current, { ...fullScreen, duration: 1, ease: "power2.inOut" }, 0)
          .to({}, { duration: 0.5 });
        pin.current = tl.scrollTrigger;

        // Before each re-measure (e.g. window resize) drop the inline sizes so
        // the tween re-reads its start state from the current CSS.
        const resetFrame = () => gsap.set(frame.current, { clearProps: "left,right,bottom,width,height,borderRadius" });
        ScrollTrigger.addEventListener("refreshInit", resetFrame);

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", resetFrame);
          pin.current = null;
        };
      });
    },
    { scope: track }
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

  // Scroll to the point where the showreel fills the screen. A window scroll
  // tween has nothing to clean up on unmount, so it needs no contextSafe().
  const watchShowreel = () => {
    const y = pin.current ? pin.current.end : frame.current;
    gsap.to(window, {
      scrollTo: { y, autoKill: true },
      duration: pin.current ? 1.2 : 0,
      ease: "power2.inOut",
    });
  };

  return (
    <div ref={track} className={s.track}>
      <section id="hero" ref={root} className={cx(ui.scene, s.hero)}>
        <div className={cx(ui.wrap, s.inner)}>
          <div ref={copy} className={s.copy}>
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
              <Button href="/get-a-quote" variant="hot">
                Get a quote
              </Button>
              <Button onClick={watchShowreel}>Watch the showreel</Button>
            </div>
          </div>
        </div>

        <div ref={frame} className={s.video}>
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

        <div ref={backers} className={s.backers}>
          <BackersMarquee />
        </div>
      </section>
    </div>
  );
}
