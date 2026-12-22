"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import VimeoLoop from "@/components/classic/VimeoLoop";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import VideoPlayer from "@/components/work/VideoPlayer";
import { cx } from "@/lib/cx";
import ART from "./LaunchWallArt";
import s from "./LaunchWall.module.css";

/**
 * Bento wall of everything we make for a launch, on a light band. Each tile is a
 * looping video, a picture or a moving drawing. The filter keeps the layout and
 * spotlights the matching tiles; on phones the wall is a row to swipe through and
 * the other tiles are hidden instead.
 */
export default function LaunchWall({ id, title, accent, lead, filters, items }) {
  const [group, setGroup] = useState(null);
  const [active, setActive] = useState(null);
  const wall = useRef(null);
  const close = useCallback(() => setActive(null), []);

  // The drawings only move while the wall is on screen.
  useEffect(() => {
    const el = wall.current;
    const observer = new IntersectionObserver(([entry]) => el.toggleAttribute("data-live", entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const pick = (name) => {
    setGroup(name);
    wall.current.scrollTo({ left: 0 });
  };

  return (
    <section id={id} className={cx(ui.band, ui.light, s.section)} aria-labelledby="wall-title">
      <div className={ui.wrap}>
        <div className={s.head}>
          <div>
            <h2 id="wall-title" data-reveal>
              {title}{" "}
              <Accent tone="red" block>
                {accent}
              </Accent>
            </h2>
            <p className={s.lead}>{lead}</p>
          </div>
          <div className={s.filters} role="group" aria-label="Highlight a type of work">
            {[null, ...filters].map((name) => (
              <button key={name ?? "all"} type="button" aria-pressed={group === name} onClick={() => pick(name)}>
                {name ?? "All"}
              </button>
            ))}
          </div>
        </div>

        <ul ref={wall} className={s.wall}>
          {items.map((item) => {
            const off = group !== null && item.group !== group;
            const Art = ART[item.art];
            return (
              <li key={item.title} className={cx(s.item, s[item.area], off && s.off)} inert={off} data-reveal>
                <article className={s.tile}>
                  <div className={s.art}>
                    {item.loop ? (
                      <VimeoLoop
                        video={item.loop}
                        title={item.loop.title}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={s.loop}
                      />
                    ) : item.image ? (
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 140vw, (max-width: 1024px) 60vw, 40vw"
                        className={s.picture}
                      />
                    ) : (
                      <Art />
                    )}
                    {item.watch && (
                      <button
                        type="button"
                        className={s.hit}
                        aria-label={`Play ${item.watch.title}`}
                        onClick={() => setActive(item.watch)}
                      >
                        <span className={s.play} aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M8 5.5v13l11-6.5z" />
                          </svg>
                        </span>
                      </button>
                    )}
                  </div>
                  <div className={s.caption}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <div className={s.foot}>
          <p>Need something that isn&rsquo;t on the wall? Ask. We probably make it.</p>
          <Button href="/book-a-meeting" variant="hot">
            Plan my launch
          </Button>
        </div>
      </div>

      <VideoPlayer item={active} label={active?.title ?? ""} onClose={close} />
    </section>
  );
}
