"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cx } from "@/lib/cx";
import s from "./Classic.module.css";

const ORIGIN = "https://player.vimeo.com";

function loopSrc({ id, hash }) {
  const params = new URLSearchParams({ background: "1", autoplay: "1", loop: "1", muted: "1", dnt: "1" });
  if (hash) params.set("h", hash);
  return `${ORIGIN}/video/${id}?${params}`;
}

/**
 * Silent looping Vimeo video that stays light on the page:
 *  - the saved poster shows straight away,
 *  - the player only loads when the card comes near the screen,
 *  - it fades in once the video is actually playing (no black flash),
 *  - it pauses whenever it scrolls out of view.
 */
export default function VimeoLoop({ video, title, sizes = "(max-width: 900px) 100vw, 33vw", className }) {
  const box = useRef(null);
  const frame = useRef(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Load the player when the card is within ~one screen of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLoad(true);
        observer.disconnect();
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  // Listen for the player's events and reveal it once it plays.
  useEffect(() => {
    if (!load) return;
    const send = (method, value) =>
      frame.current?.contentWindow?.postMessage(JSON.stringify(value ? { method, value } : { method }), ORIGIN);

    const onMessage = (e) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow) return;
      let data = e.data;
      try {
        if (typeof data === "string") data = JSON.parse(data);
      } catch {
        return;
      }
      if (data?.event === "ready") send("addEventListener", "play");
      if (data?.event === "play") setPlaying(true);
    };
    addEventListener("message", onMessage);

    // Play only while on screen.
    const observer = new IntersectionObserver(([entry]) => send(entry.isIntersecting ? "play" : "pause"));
    observer.observe(box.current);

    return () => {
      removeEventListener("message", onMessage);
      observer.disconnect();
    };
  }, [load]);

  return (
    <div ref={box} className={cx(s.loop, playing && s.loopPlaying, className)}>
      <Image src={`/images/classic/posters/${video.id}.jpg`} alt="" fill sizes={sizes} />
      {load && (
        <iframe
          ref={frame}
          src={loopSrc(video)}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          tabIndex={-1}
          // Fallback: show the player a moment after it loads even if no event arrives.
          onLoad={() => setTimeout(() => setPlaying(true), 2500)}
        />
      )}
    </div>
  );
}
