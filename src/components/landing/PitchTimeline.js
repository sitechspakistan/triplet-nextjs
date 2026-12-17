"use client";

import { useState } from "react";
import { TONES } from "@/components/service/Icon";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Landing.module.css";

// The timeline plays faster than real time, so each part stays up for a few seconds.
const SPEED = 0.45;

const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/**
 * A 60-second pitch drawn as a video timeline. Each part is as wide as it is
 * long; the bar plays through them, and choosing a part (or Pause) stops it
 * there. With reduced motion nothing plays and the parts are just buttons.
 */
export default function PitchTimeline({ title, accent, lead, beats }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  const parts = beats.map((beat, i) => {
    const start = beats.slice(0, i).reduce((sum, b) => sum + b.seconds, 0);
    return { ...beat, start, end: start + beat.seconds };
  });

  function choose(i) {
    setActive(i);
    setPlaying(false);
  }

  return (
    <section className={ui.band} aria-labelledby="pitch-title">
      <div className={ui.wrap}>
        <div className={cx(ui.headRow, s.heading)}>
          <h2 id="pitch-title" data-reveal>
            {title}{" "}
            <Accent tone="orange" block>
              {accent}
            </Accent>
          </h2>
          <p className={s.headNote}>{lead}</p>
        </div>

        <div className={s.player} data-reveal>
          {/* All parts share one grid cell, so the player never changes height. */}
          <div className={s.screen}>
            {parts.map(({ name, title: headline, text, tone, start, end }, i) => (
              <div
                key={name}
                className={cx(s.beat, i === active && s.beatActive)}
                style={{ "--tone": TONES[tone] }}
                aria-hidden={i !== active}
              >
                <p className={s.time}>
                  {clock(start)} <span>to {clock(end)}</span>
                </p>
                <div>
                  <p className={s.beatName}>{name}</p>
                  <h3>{headline}</h3>
                  <p className={s.beatText}>{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={s.controls}>
            <button
              type="button"
              className={s.toggle}
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause the timeline" : "Play the timeline"}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {playing ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5.5v13l11-6.5z" />}
              </svg>
            </button>
            <div
              className={s.track}
              role="group"
              aria-label="Parts of a 60 second pitch video"
              style={{ gridTemplateColumns: parts.map(({ seconds }) => `${seconds}fr`).join(" ") }}
            >
              {parts.map(({ name, tone, seconds, start, end }, i) => (
                <button
                  key={name}
                  type="button"
                  className={cx(s.segment, i === active && s.segmentActive, i < active && s.segmentDone)}
                  style={{ "--tone": TONES[tone], "--time": `${seconds * SPEED}s` }}
                  aria-pressed={i === active}
                  aria-label={`${name}, ${clock(start)} to ${clock(end)}`}
                  onClick={() => choose(i)}
                >
                  <span className={s.bar}>
                    <span
                      className={cx(s.fill, i === active && playing && s.fillPlaying)}
                      onAnimationEnd={() => setActive((i + 1) % parts.length)}
                    />
                  </span>
                  <span className={s.segmentName}>{name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
