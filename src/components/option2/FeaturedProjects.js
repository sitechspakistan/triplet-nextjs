"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import VideoPlayer from "@/components/work/VideoPlayer";
import { cx } from "@/lib/cx";
import SectionHead from "./SectionHead";
import s from "./Sections.module.css";

/** Silent, looping, chrome-free Vimeo embed used as a hover preview. */
function previewSrc({ id, hash }) {
  const params = new URLSearchParams({ background: "1", muted: "1", loop: "1", autoplay: "1", dnt: "1" });
  if (hash) params.set("h", hash);
  return `https://player.vimeo.com/video/${id}?${params}`;
}

/**
 * Selected projects: one large card and five smaller ones. Hovering a card
 * plays a silent preview; clicking opens the full video with sound.
 */
export default function FeaturedProjects({ eyebrow, title, accent, lead, items }) {
  const [hovered, setHovered] = useState(null);
  const [active, setActive] = useState(null);

  const current = active === null ? null : items[active];
  const step = (by) => setActive((i) => (i + by + items.length) % items.length);

  return (
    <section className={cx(ui.band, s.projectsBand)} aria-labelledby="projects-title">
      <div className={ui.wrap}>
        <SectionHead id="projects-title" eyebrow={eyebrow} title={title} accent={accent} lead={lead}>
          <Button href="/work">
            See all our work <span aria-hidden="true">→</span>
          </Button>
        </SectionHead>

        <ul className={s.projects}>
          {items.map((item, i) => (
            <li key={item.id} className={cx(i === 0 && s.projectBig)} data-reveal>
              <button
                type="button"
                className={s.project}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
                onPointerLeave={() => setHovered(null)}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes={i === 0 ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 100vw, 25vw"}
                />
                {hovered === i && (
                  <iframe src={previewSrc(item)} title="" aria-hidden="true" tabIndex={-1} allow="autoplay" />
                )}
                {i === 0 && <span className={s.featured}>Featured</span>}
                <span className={s.projectPlay} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
                <span className={s.projectInfo}>
                  <b>{item.title}</b>
                  <span>
                    {item.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                </span>
                <span className={s.srOnly}>Play the {item.title} video</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <VideoPlayer
        item={current}
        label={current ? `${current.title} (${active + 1} of ${items.length})` : ""}
        onClose={() => setActive(null)}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
      />
    </section>
  );
}
