"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DURATION, STILL, drawLogo } from "@/lib/new-year/engine";
import s from "./Create.module.css";

/** A frame of small party lights in the colors of the look. Drawn as one picture, so it scales with the video. */
const Lights = () => (
  <svg className={s.lights} viewBox="0 0 1000 1678" aria-hidden="true">
    <rect className={s.lightsShadow} x="-20" y="24" width="1000" height="1678" rx="72" />
    <rect className={s.lightsBoard} x="5" y="5" width="990" height="1668" rx="68" />
    {/* Zero-length dashes with round ends make evenly spaced dots; the two sets alternate. */}
    <rect className={s.bulbs} x="34" y="34" width="932" height="1610" rx="42" pathLength="76" />
    <rect className={s.bulbs} x="34" y="34" width="932" height="1610" rx="42" pathLength="76" />
  </svg>
);

/**
 * The visitor's video: our animation with their logo drawn on top. It rests on
 * the last scene, where the logo is, and goes back there when something changes. `paused`
 * stops it while the real video is being made. A new look plays on from the same moment.
 */
export default function Preview({ look, art, options, paused, muted, onMute }) {
  const video = useRef(null);
  const canvas = useRef(null);
  const slider = useRef(null);
  const resting = useRef(true);
  const position = useRef(null); // seconds while playing, otherwise null
  const shownLook = useRef(look.id);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);

  const show = useCallback(
    (t) => {
      const context = canvas.current.getContext("2d");
      context.clearRect(0, 0, canvas.current.width, canvas.current.height);
      if (art) drawLogo(context, art, options, t);
      slider.current.value = t;
    },
    [art, options]
  );

  const rest = useCallback(() => {
    // Loading the video again brings back its poster, which is the last scene.
    if (!resting.current) video.current.load();
    resting.current = true;
    show(STILL);
  }, [show]);

  useEffect(() => {
    const player = video.current;
    const changed = shownLook.current !== look.id;
    shownLook.current = look.id;
    if (changed && position.current !== null) {
      // The new file starts out paused at the beginning.
      player.currentTime = position.current;
      player.play().catch(() => {});
    } else if (player.paused) {
      rest();
    }
  }, [rest, look.id]);

  useEffect(() => {
    if (paused) video.current.pause();
  }, [paused]);

  useEffect(() => {
    if (!playing) return;
    let request = requestAnimationFrame(function tick() {
      position.current = video.current.currentTime;
      show(position.current);
      request = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(request);
  }, [playing, show]);

  function toggle() {
    const player = video.current;
    if (!player.paused) {
      player.pause();
      return;
    }
    if (resting.current || player.currentTime > DURATION - 0.1) player.currentTime = 0;
    resting.current = false;
    setLoading(player.readyState < 3);
    player.play().catch(() => setLoading(false));
  }

  function seek(event) {
    const player = video.current;
    player.pause();
    resting.current = false;
    if (player.preload === "none") {
      player.preload = "auto";
      player.load();
    }
    player.currentTime = Math.min(DURATION - 0.02, Number(event.target.value));
  }

  return (
    <div className={s.stage}>
      <div className={s.board}>
        <Lights />
        <div className={s.frame}>
          <video
            ref={video}
            src={`/new-year/${look.id}.mp4`}
            poster={`/new-year/${look.id}.jpg`}
            preload="none"
            playsInline
            muted={muted}
            onPlay={() => setPlaying(true)}
            onPause={() => {
              position.current = null;
              setPlaying(false);
            }}
            onPlaying={() => setLoading(false)}
            onWaiting={() => setLoading(true)}
            onSeeked={() => !resting.current && show(video.current.currentTime)}
            onEnded={rest}
          />
          <canvas ref={canvas} width={1080} height={1920} role="img" aria-label="Your logo in the New Year video" />
          <button
            type="button"
            className={s.big}
            onClick={toggle}
            disabled={paused}
            aria-label={playing ? "Pause the video" : "Play the video with sound"}
          >
            {!playing && !paused && (
              <span>
                <svg viewBox="0 0 20 24" aria-hidden="true">
                  <path d="M0 0l20 12L0 24z" />
                </svg>
              </span>
            )}
          </button>
          {loading && playing && <p className={s.loading}>Loading the video…</p>}
        </div>
      </div>
      <div className={s.bar}>
        <button type="button" onClick={toggle} disabled={paused}>
          {playing ? "Pause" : "Play"}
        </button>
        <input
          ref={slider}
          type="range"
          min="0"
          max={DURATION}
          step="0.01"
          defaultValue={STILL}
          onChange={seek}
          disabled={paused}
          aria-label="Position in the video"
        />
        <button type="button" onClick={onMute}>
          {muted ? "Unmute" : "Mute"}
        </button>
      </div>
    </div>
  );
}
