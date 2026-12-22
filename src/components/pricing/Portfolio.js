"use client";

import { useState } from "react";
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
 *
 * Pass `groups` ([{ name, items }]) instead of `videos` for tabs; groups without
 * items are left out, and one group alone shows no tabs. Items can also be
 * pictures (`still`), which open enlarged, or websites (`href`), which open in a
 * new tab.
 */
export default function Portfolio({ id, title, accent, lead, videos: single, groups }) {
  const [active, setActive] = useState(null);
  const [tab, setTab] = useState(0);
  const sets = groups?.filter(({ items }) => items.length > 0) ?? [{ name: "Videos", items: single }];
  const videos = sets[tab].items;
  const step = (by) => setActive((i) => (i + by + videos.length) % videos.length);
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

        {sets.length > 1 && (
          <div className={s.workTabs} role="group" aria-label="Type of work">
            {sets.map(({ name }, i) => (
              <button key={name} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}>
                {name}
              </button>
            ))}
          </div>
        )}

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
                {video.href ? (
                  <a
                    className={s.tileHit}
                    href={video.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Visit the ${video.title} website (opens in a new tab)`}
                  >
                    <span className={cx(s.tilePlay, s.tileOpen)} aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className={s.tileHit}
                    aria-label={`${video.still ? "Enlarge" : "Play"} ${video.title}, ${video.kind.toLowerCase()}`}
                    onClick={() => setActive(i)}
                  >
                    {!video.loop && (
                      <span className={cx(s.tilePlay, video.still && s.tileOpen)} aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d={video.still ? "M12 5v14M5 12h14" : "M8 5.5v13l11-6.5z"} />
                        </svg>
                      </span>
                    )}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <VideoPlayer
        item={current}
        label={current ? `${current.title}, ${current.kind.toLowerCase()} (${active + 1} of ${videos.length})` : ""}
        onClose={() => setActive(null)}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
      />
    </section>
  );
}
