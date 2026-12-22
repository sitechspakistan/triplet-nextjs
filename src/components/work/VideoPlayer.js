"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import s from "./Work.module.css";

/** Embed URL for a portfolio item: YouTube when `youtube` is set, otherwise Vimeo (unlisted videos need their `h` hash). */
function embedSrc({ id, hash, youtube }) {
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0&modestbranding=1`;
  const params = new URLSearchParams({ autoplay: "1", title: "0", byline: "0", portrait: "0", dnt: "1" });
  if (hash) params.set("h", hash);
  return `https://player.vimeo.com/video/${id}?${params}`;
}

/**
 * Lightbox player on a native <dialog>: Escape closes it and focus is kept
 * inside. `item` is a Vimeo video ({ id, hash }), a YouTube video ({ youtube })
 * a local file ({ src, poster }) or a picture ({ still, image }).
 * Arrow keys and the side buttons step through the list when onPrev/onNext are given.
 */
export default function VideoPlayer({ item, label, onClose, onPrev, onNext }) {
  const dialog = useRef(null);

  useEffect(() => {
    const el = dialog.current;
    if (item && !el.open) el.showModal();
    if (!item && el.open) el.close();
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [item, onPrev, onNext]);

  return (
    <dialog
      ref={dialog}
      className={s.player}
      aria-label={label}
      onClose={onClose}
      // A click on the dimmed backdrop (the dialog itself, outside the frame) closes it.
      onClick={(e) => e.target === dialog.current && onClose()}
    >
      {item && (
        <div className={s.playerInner}>
          <div className={s.playerTop}>
            <p>{label}</p>
            <button type="button" onClick={onClose} className={s.close} aria-label="Close">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className={s.frame}>
            {item.still ? (
              <Image src={item.image} alt={label} fill sizes="(max-width: 1200px) 92vw, 1100px" className={s.still} />
            ) : item.src ? (
              <video key={item.src} src={item.src} poster={item.poster} controls autoPlay playsInline />
            ) : (
              <iframe
                key={item.id}
                src={embedSrc(item)}
                title={label}
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
              />
            )}
          </div>

          {onPrev && (
            <div className={s.playerNav}>
              <button type="button" onClick={onPrev} aria-label="Previous">
                ←
              </button>
              <button type="button" onClick={onNext} aria-label="Next">
                →
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
