"use client";

import { useRef } from "react";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, gsap, revealWords, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import VideoEmbed from "./VideoEmbed";
import s from "./CaseStudy.module.css";

/** Breadcrumbs, title, intro, project facts and the main video. */
export default function CaseHero({ client, tags, title, accent, lead, text, facts, video }) {
  const root = useRef(null);
  const heading = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const split = revealWords(heading.current);
        gsap.from("[data-hero-fade]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.35,
          ease: "power3.out",
        });
        gsap.from("[data-hero-video]", { y: 60, autoAlpha: 0, duration: 1.1, delay: 0.5, ease: "power3.out" });
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={s.hero} aria-labelledby="case-title">
      <div className={ui.wrap}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/work">Work</Link>
            </li>
            <li>
              <span aria-current="page">{client}</span>
            </li>
          </ol>
        </nav>

        <ul className={s.tags} data-hero-fade>
          {tags.map((tag) => (
            <li key={tag} className={ui.tag}>
              {tag}
            </li>
          ))}
        </ul>

        <h1 id="case-title" ref={heading} className={s.title}>
          {title} <Accent tone="coral">{accent}</Accent>
        </h1>

        <div className={s.heroRow}>
          <div className={s.intro} data-hero-fade>
            <p className={cx(ui.lead, s.lead)}>{lead}</p>
            {text && <p className={s.subtext}>{text}</p>}
          </div>
          <dl className={s.facts} data-hero-fade>
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {video && (
        <div className={cx(ui.wrap, s.heroVideo)} data-hero-video>
          <VideoEmbed vimeo={video.id} hash={video.hash} poster={video.poster} title={video.title} priority bar />
        </div>
      )}
    </section>
  );
}
