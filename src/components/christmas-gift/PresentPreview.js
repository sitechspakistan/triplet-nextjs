"use client";

import { useEffect, useRef, useState } from "react";
import s from "./ChristmasGift.module.css";

/**
 * The visitor's video in a phone. It rests on the greeting with their company name, and
 * plays with music when pressed. `paused` stops it while the real video is being made.
 */
export default function PresentPreview({ engine, template, company, paused }) {
  const screen = useRef(null);
  const stage = useRef(null);
  const time = useRef(null); // null = resting on the greeting
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  if (paused && playing) setPlaying(false);

  useEffect(() => {
    if (!engine) return;
    stage.current = engine.createStage({ template, company });
    stage.current.draw(time.current ?? engine.STILL);
    screen.current.replaceChildren(stage.current.svg);
  }, [engine, template, company]);

  useEffect(() => {
    if (!playing) return;
    const context = audio.current;
    let request;
    let source;
    let stopped = false;

    engine.music().then((track) => {
      if (stopped) return;
      const from = time.current ?? 0;
      const start = context.currentTime + 0.05;
      if (track) {
        source = context.createBufferSource();
        source.buffer = track;
        source.connect(context.destination);
        source.start(start, from);
      }
      const tick = () => {
        const t = Math.max(0, context.currentTime - start) + from;
        if (t >= engine.DURATION) {
          time.current = null;
          stage.current.draw(engine.STILL);
          setPlaying(false);
          return;
        }
        time.current = t;
        stage.current.draw(t);
        request = requestAnimationFrame(tick);
      };
      tick();
    });

    return () => {
      stopped = true;
      cancelAnimationFrame(request);
      source?.stop();
    };
  }, [engine, playing]);

  useEffect(() => () => audio.current?.close(), []);

  function toggle() {
    // Phones only allow sound that starts from a tap, so it is set up here.
    if (!audio.current || audio.current.state === "closed") audio.current = new AudioContext();
    audio.current.resume();
    setPlaying(!playing);
  }

  return (
    <div className={s.phone}>
      <div ref={screen} className={s.screen} />
      {engine ? (
        <button
          type="button"
          className={s.play}
          onClick={toggle}
          disabled={paused}
          aria-label={playing ? "Pause the video" : "Play the video with sound"}
        >
          {!playing && !paused && (
            <span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 3.5v17l14-8.500z" />
              </svg>
            </span>
          )}
        </button>
      ) : (
        <p className={s.loading}>Lighting the lanterns…</p>
      )}
    </div>
  );
}
