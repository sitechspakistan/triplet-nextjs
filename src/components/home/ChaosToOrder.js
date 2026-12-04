"use client";

import { useRef } from "react";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import { ORDER_CAPTIONS } from "@/data/home";
import { createParticleField } from "./particleField";
import s from "./ChaosToOrder.module.css";

/** Particles go from chaos to a grid, to the C, to a play button as you scroll. */
export default function ChaosToOrder() {
  const root = useRef(null);
  const canvas = useRef(null);

  useGSAP(
    () => {
      const field = createParticleField(canvas.current, { count: innerWidth > 820 ? 1100 : 700 });
      const state = { progress: 0 };
      let frame = 0;
      let running = false;

      const tick = (time) => {
        field.render(state.progress, time);
        if (running) frame = requestAnimationFrame(tick);
      };
      const setRunning = (on) => {
        running = on;
        cancelAnimationFrame(frame);
        if (on) frame = requestAnimationFrame(tick);
      };

      const resize = new ResizeObserver(() => {
        field.layout();
        field.render(state.progress);
      });
      resize.observe(canvas.current);

      const caps = gsap.utils.toArray(`.${s.cap}`, root.current);
      const mm = gsap.matchMedia();
      mm.add(MEDIA, ({ conditions }) => {
        if (!conditions.motion) {
          // Static frame: the finished C with its caption.
          state.progress = 2;
          field.render(2);
          gsap.set(caps, { autoAlpha: (i) => (i === 2 ? 1 : 0) });
          return;
        }

        state.progress = 0;
        gsap.set(caps, { autoAlpha: (i) => (i === 0 ? 1 : 0) });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=320%",
            scrub: 1,
            pin: true,
            onToggle: ({ isActive }) => setRunning(isActive),
          },
        });
        tl.to(state, { progress: 3, duration: 3, ease: "none" }, 0);
        // Swap captions just before each formation completes.
        [0.75, 1.75, 2.75].forEach((at, i) => {
          tl.to(caps[i], { autoAlpha: 0, y: -20, duration: 0.2 }, at).fromTo(
            caps[i + 1],
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: 0.2 },
            at + 0.15
          );
        });
        field.render(0);
      });

      return () => {
        setRunning(false);
        resize.disconnect();
      };
    },
    { scope: root }
  );

  return (
    <section id="order" ref={root} className={ui.scene}>
      <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
      <div className={s.caps}>
        {ORDER_CAPTIONS.map(({ lead, accent, tone, text }) => (
          <div key={accent} className={s.cap}>
            <h2>
              {lead} <Accent tone={tone}>{accent}</Accent>
            </h2>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
