"use client";

import { useState } from "react";
import Image from "next/image";
import { cx } from "@/lib/cx";
import s from "./CaseStudy.module.css";

function embedSrc({ vimeo, hash, youtube }) {
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0&modestbranding=1`;
  const params = new URLSearchParams({ autoplay: "1", title: "0", byline: "0", portrait: "0", dnt: "1" });
  if (hash) params.set("h", hash);
  return `https://player.vimeo.com/video/${vimeo}?${params}`;
}

/**
 * Poster with a play button; the player (Vimeo or YouTube) only loads when it
 * is clicked, so the page stays fast. Pass `vimeo` (+ `hash`) or `youtube`.
 */
export default function VideoEmbed({ vimeo, hash, youtube, poster, title, priority = false, bar = false, className }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={cx(s.video, className)}>
      {bar && (
        <span className={s.bar} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
      {playing ? (
        <iframe
          src={embedSrc({ vimeo, hash, youtube })}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
        />
      ) : (
        <button type="button" className={s.poster} onClick={() => setPlaying(true)} aria-label={`Play: ${title}`}>
          <Image src={poster} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" priority={priority} />
          <span className={s.playBtn} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
