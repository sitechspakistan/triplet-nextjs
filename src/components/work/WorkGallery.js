"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import Accent from "@/components/ui/Accent";
import FlipText from "@/components/ui/FlipText";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import VideoPlayer from "./VideoPlayer";
import s from "./Work.module.css";

const PAGE = 12;

/** Most videos have no title yet, so fall back to the industry being browsed. */
const nameOf = (video, filter) => video.title || `${filter === "All" ? video.tags[0] : filter} video`;

/** Filterable video grid with "load more" and a lightbox player. */
export default function WorkGallery({ title, accent, filters, videos }) {
  const [filter, setFilter] = useState("All");
  const [shown, setShown] = useState(PAGE);
  const [active, setActive] = useState(null);

  const list = useMemo(
    () => (filter === "All" ? videos : videos.filter((v) => v.tags.includes(filter))),
    [filter, videos]
  );
  const counts = useMemo(
    () => Object.fromEntries(filters.map((f) => [f, videos.filter((v) => v.tags.includes(f)).length])),
    [filters, videos]
  );

  const step = useCallback((by) => setActive((i) => (i + by + list.length) % list.length), [list.length]);
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);

  function choose(f) {
    setFilter(f);
    setShown(PAGE);
  }

  const current = active === null ? null : list[active];

  return (
    <section id="videos" className={ui.band} aria-labelledby="videos-title">
      <div className={ui.wrap}>
        <h2 id="videos-title" data-reveal>
          {title} <Accent tone="orange">{accent}</Accent>
        </h2>

        <div className={s.filterBar}>
          <div className={s.filters} role="group" aria-label="Filter videos by industry">
            {["All", ...filters].map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => choose(f)}>
                <FlipText>{f}</FlipText>
                <span className={s.count}>{f === "All" ? videos.length : counts[f]}</span>
              </button>
            ))}
          </div>
        </div>

        <p className={s.srOnly} aria-live="polite">
          Showing {Math.min(shown, list.length)} of {list.length} videos
        </p>

        <ul key={filter} className={s.grid}>
          {list.slice(0, shown).map((video, i) => (
            <li key={video.id} style={{ "--i": i % PAGE }}>
              <button type="button" className={s.card} onClick={() => setActive(i)}>
                <Image src={video.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <span className={s.play} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
                <span className={s.cardInfo}>
                  {video.title && <b>{video.title}</b>}
                  <span className={s.cardTags}>
                    {video.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                </span>
                <span className={s.srOnly}>Play {nameOf(video, filter)}</span>
              </button>
            </li>
          ))}
        </ul>

        {shown < list.length && (
          <div className={s.more}>
            <button type="button" className={cx(ui.btn)} onClick={() => setShown((n) => n + PAGE)}>
              <FlipText>Load more videos</FlipText>
              <span className={s.count}>
                {Math.min(shown, list.length)} of {list.length}
              </span>
            </button>
          </div>
        )}
      </div>

      <VideoPlayer
        item={current}
        label={current ? `${nameOf(current, filter)} (${active + 1} of ${list.length})` : ""}
        onClose={() => setActive(null)}
        onPrev={prev}
        onNext={next}
      />
    </section>
  );
}
