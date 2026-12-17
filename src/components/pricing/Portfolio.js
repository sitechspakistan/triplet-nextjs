"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import VimeoLoop from "@/components/classic/VimeoLoop";
import VideoPlayer from "@/components/work/VideoPlayer";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Pricing.module.css";

/**
 * Bento grid of videos on a light band: the first is shown large (a silent
 * looping showreel when it has `loop`), the rest around it. Pictures show a play
 * button on hover, as on /work. Every tile plays with sound in a lightbox that
 * steps through the set.
 */
export default function Portfolio({ id, title, accent, lead, videos }) {
  const [active, setActive] = useState(null);
  const step = useCallback((by) => setActive((i) => (i + by + videos.length) % videos.length), [videos.length]);
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);
  const current = active === null ? null : videos[active];

  return (
    <section id={id} className={cx(ui.band, ui.light)} aria-labelledby="portfolio-title">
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
              <div className={s.tile}>
                {video.loop ? (
                  <VimeoLoop
                    video={video}
                    title={video.title}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className={s.showreel}
                  />
                ) : (
                  <Image
                    src={video.image}
                    alt=""
                    fill
                    sizes={
                      i === 0
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                  />
                )}
                <button
                  type="button"
                  className={s.tileHit}
                  aria-label={`Play ${video.title}, ${video.kind.toLowerCase()}`}
                  onClick={() => setActive(i)}
                >
                  {!video.loop && (
                    <span className={s.tilePlay} aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M8 5.5v13l11-6.5z" />
                      </svg>
                    </span>
                  )}
                </button>
              </div>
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
