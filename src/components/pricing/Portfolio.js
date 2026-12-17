"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import VideoPlayer from "@/components/work/VideoPlayer";
import { TONES } from "@/components/service/Icon";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Pricing.module.css";

/**
 * Bento grid of videos on a light band: the first is shown large, the rest
 * around it. Each card carries a type chip, the client and a one-line summary,
 * and plays in a lightbox that can step through the whole set.
 */
export default function Portfolio({ title, accent, lead, videos }) {
  const [active, setActive] = useState(null);
  const step = useCallback((by) => setActive((i) => (i + by + videos.length) % videos.length), [videos.length]);
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);
  const current = active === null ? null : videos[active];

  return (
    <section className={cx(ui.band, ui.light, s.portfolio)} aria-labelledby="portfolio-title">
      <div className={ui.wrap}>
        <div className={s.portfolioHead}>
          <div>
            <h2 id="portfolio-title" data-reveal>
              {title} <Accent tone="red">{accent}</Accent>
            </h2>
            <p className={s.portfolioLead}>{lead}</p>
          </div>
          <Button href="/work">See all our work</Button>
        </div>

        <ul className={s.bento}>
          {videos.map((video, i) => (
            <li key={video.id} className={cx(i === 0 && s.feature)} data-reveal>
              <button
                type="button"
                className={s.tile}
                style={{ "--tone": TONES[video.tone] }}
                onClick={() => setActive(i)}
              >
                <Image
                  src={video.image}
                  alt=""
                  fill
                  sizes={
                    i === 0
                      ? "(max-width: 640px) 100vw, 66vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                  priority={i === 0}
                />
                <span className={s.chip}>{video.kind}</span>
                <span className={s.tileInfo}>
                  <span className={s.tileText}>
                    <b>{video.title}</b>
                    <span>{video.line}</span>
                  </span>
                  <span className={s.tilePlay} aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M8 5.5v13l11-6.5z" />
                    </svg>
                  </span>
                </span>
                <span className={s.srOnly}>Play video</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <VideoPlayer
        item={current}
        label={current ? `${current.title}, ${current.kind.toLowerCase()} (${active + 1} of ${videos.length})` : ""}
        onClose={() => setActive(null)}
        onPrev={prev}
        onNext={next}
      />
    </section>
  );
}
