"use client";

import { useState } from "react";
import Image from "next/image";
import VideoPlayer from "@/components/work/VideoPlayer";
import { cx } from "@/lib/cx";
import s from "./Classic.module.css";

/** "The Best of the Best": six project thumbnails that open in the video lightbox. */
export default function ClassicProjects({ eyebrow, title, items }) {
  const [active, setActive] = useState(null);
  const current = active === null ? null : items[active];
  const step = (by) => setActive((i) => (i + by + items.length) % items.length);

  return (
    <section className={cx(s.band, s.projects)} aria-labelledby="projects-title">
      <div className={s.wrap}>
        <div className={s.center}>
          <p className={s.eyebrow}>{eyebrow}</p>
          <h2 id="projects-title" className={s.h2} data-reveal>
            {title}
          </h2>
        </div>

        <ul className={s.projectGrid}>
          {items.map((item, i) => (
            <li key={item.id} data-reveal>
              <button type="button" className={s.project} onClick={() => setActive(i)}>
                <span className={s.projectThumb}>
                  <Image src={item.image} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" />
                  <span className={s.play} aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M8 5.5v13l11-6.5z" />
                    </svg>
                  </span>
                </span>
                <b>{item.title}</b>
                <span className={s.projectTags}>{item.tags.join("  ")}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <VideoPlayer
        item={current}
        label={current ? current.title : ""}
        onClose={() => setActive(null)}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
      />
    </section>
  );
}
