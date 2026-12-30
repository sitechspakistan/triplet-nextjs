"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cx } from "@/lib/cx";
import s from "./NewYear.module.css";

const ICONS = {
  play: "M7 4.5v15l12.5-7.5z",
  pause: "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z",
  sound: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15 8.5a5 5 0 0 1 0 7M17.5 6a8.5 8.5 0 0 1 0 12",
  silent: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9.5l5 5M20.5 9.5l-5 5",
};
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={ICONS[name]} className={cx(name !== "play" && name !== "pause" && s.lineIcon)} />
  </svg>
);

let loudest = null; // the sample playing with sound; only one at a time

/**
 * One look of the New Year video with our own logo, as a small clip. Plays with sound when
 * pressed; with `auto` it plays silently while on screen and has a sound button.
 */
export default function SampleVideo({ look, auto = false, sizes }) {
  const video = useRef(null);
  const stopped = useRef(false); // paused by the visitor, so don't start again by itself
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(auto);

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const player = video.current;
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) player.pause();
      else if (!stopped.current) player.play().catch(() => {});
    });
    observer.observe(player);
    return () => observer.disconnect();
  }, [auto]);

  function takeTheSound() {
    if (loudest && loudest !== video.current) loudest.pause();
    loudest = video.current;
  }

  function toggle() {
    stopped.current = playing;
    if (playing) {
      video.current.pause();
      return;
    }
    if (!muted) takeTheSound();
    video.current.play().catch(() => {});
  }

  function toggleSound() {
    if (muted) takeTheSound();
    setMuted(!muted);
  }

  return (
    <div className={s.sample}>
      <Image src={`/new-year/${look.id}-sample.jpg`} alt="" fill sizes={sizes} priority={auto} />
      <video
        ref={video}
        className={cx(started && s.shown)}
        src={`/new-year/${look.id}-sample.mp4`}
        preload="none"
        playsInline
        loop={auto}
        muted={muted}
        onPlaying={() => setStarted(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setStarted(false)}
        aria-label={`New Year video, ${look.name} look`}
      />
      {auto ? (
        <div className={s.sampleBar}>
          <button type="button" onClick={toggleSound} aria-label={muted ? "Turn the sound on" : "Turn the sound off"}>
            <Icon name={muted ? "silent" : "sound"} />
          </button>
          <button type="button" onClick={toggle} aria-label={playing ? "Pause the video" : "Play the video"}>
            <Icon name={playing ? "pause" : "play"} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          className={cx(s.sampleHit, playing && s.isPlaying)}
          onClick={toggle}
          aria-label={`${playing ? "Pause" : "Play"} ${look.name} with sound`}
        >
          <span>
            <Icon name={playing ? "pause" : "play"} />
          </span>
        </button>
      )}
    </div>
  );
}
