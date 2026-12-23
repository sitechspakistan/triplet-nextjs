"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import VideoPlayer from "@/components/work/VideoPlayer";
import { cx } from "@/lib/cx";
import b from "./BrandPartner.module.css";
import s from "./Films.module.css";

/**
 * List of film names; the one you point at shows its picture, a click plays it.
 * A swipeable row on phones. `children` goes underneath, on the same band.
 */
export default function Films({ title, accent, lead, items, children }) {
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(null);
  const close = useCallback(() => setPlaying(null), []);

  return (
    <section id="work" className={cx(ui.band, b.dark)} aria-labelledby="films-title">
      <div className={ui.wrap}>
        <div className={cx(ui.headRow, b.heading)}>
          <div>
            <h2 id="films-title" data-reveal>
              {title} <Accent tone="orange">{accent}</Accent>
            </h2>
            <p className={b.note}>{lead}</p>
          </div>
          <Button href="/work">See all our work</Button>
        </div>

        <div className={s.reel} data-reveal>
          {items.map((film, i) => (
            <button
              key={film.id}
              type="button"
              className={cx(i === shown && s.on)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setShown(i)}
              onFocus={() => setShown(i)}
              onClick={() => setPlaying(film)}
            >
              <span className={s.picture}>
                <Image src={film.image} alt="" fill sizes="(max-width: 760px) 82vw, 50vw" />
                <span className={s.play} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
              </span>
              <b>{film.title}</b>
              <span className={s.kind}>{film.kind}</span>
            </button>
          ))}
        </div>

        {children}
      </div>

      <VideoPlayer item={playing} label={playing?.title ?? ""} onClose={close} />
    </section>
  );
}
