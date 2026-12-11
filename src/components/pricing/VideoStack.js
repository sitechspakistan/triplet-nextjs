"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import VimeoLoop from "@/components/classic/VimeoLoop";
import { cx } from "@/lib/cx";
import s from "./VideoStack.module.css";

// Size and blur by distance from the middle card (index = |offset|).
const SCALE = [1, 0.9, 0.8, 0.72];
const BLUR = [0, 3, 7, 10];
const DIM = [1, 0.8, 0.62, 0.5];
const STEP_MS = 3500;

/**
 * Vertical reel of looping videos: the middle card is sharp and full size,
 * the ones above and below shrink and blur, and every few seconds the column
 * moves up one card. The list is shown twice so the column is always full
 * (needs at least three videos).
 * Players load two steps before a card reaches the middle, as Vimeo needs a few
 * seconds to start; cards that have moved past show the saved poster again.
 */
export default function VideoStack({ videos, label }) {
  const cards = [...videos, ...videos];
  const n = cards.length;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!document.hidden) setActive((a) => (a + 1) % n);
    }, STEP_MS);
    return () => clearInterval(id);
  }, [n]);

  return (
    <div className={s.stack} role="group" aria-label={label}>
      {cards.map((video, i) => {
        // Offset from the middle: -3 (hidden above the top) … 0 (middle) … 2 (bottom).
        let d = (i - active + n) % n;
        if (d > 2) d = Math.max(d - n, -3);
        const far = Math.abs(d);
        const entering = d === 2;

        return (
          <div
            key={i}
            className={cx(s.card, d === 0 && s.current, entering && s.entering)}
            style={{
              "--d": d,
              "--scale": SCALE[far],
              "--blur": `${BLUR[far]}px`,
              "--dim": DIM[far],
              zIndex: 10 - far,
              opacity: d === -3 ? 0 : 1,
            }}
            aria-hidden={d !== 0}
          >
            {d >= -1 ? (
              <VimeoLoop video={video} title={video.title} sizes="(max-width: 900px) 90vw, 40vw" />
            ) : (
              <div className={s.poster}>
                <Image src={`/images/classic/posters/${video.id}.jpg`} alt="" fill sizes="30vw" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
