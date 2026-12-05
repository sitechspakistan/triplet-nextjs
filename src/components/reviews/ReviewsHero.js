"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { CLUTCH_BADGES } from "@/data/home";
import { STUDIO } from "@/data/services";
import { MEDIA, SplitText, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import { STAR } from "./star";
import s from "./Reviews.module.css";

export default function ReviewsHero({ tags, title, accent, lead }) {
  const root = useRef(null);
  const heading = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const split = SplitText.create(heading.current, { type: "words", mask: "words" });
        gsap.from(split.words, { yPercent: 110, duration: 0.9, stagger: 0.04, ease: "power4.out" });
        gsap.from("[data-hero-fade]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.12,
          delay: 0.35,
          ease: "power3.out",
        });
        gsap
          .timeline({ delay: 0.25 })
          .from("[data-rating]", { y: 40, autoAlpha: 0, duration: 0.9, ease: "power3.out" })
          .from("[data-rating-star]", { scale: 0, rotation: -90, stagger: 0.08, ease: "back.out(2.4)" }, "-=0.4")
          .from("[data-badge]", { y: 20, autoAlpha: 0, stagger: 0.08, ease: "power3.out" }, "-=0.3");
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={s.hero} aria-labelledby="reviews-title">
      <div className={ui.wrap}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Reviews</span>
            </li>
          </ol>
        </nav>

        <div className={s.heroGrid}>
          <div>
            <ul className={s.tags} data-hero-fade>
              {tags.map((tag) => (
                <li key={tag} className={ui.tag}>
                  {tag}
                </li>
              ))}
            </ul>
            <h1 id="reviews-title" ref={heading}>
              {title}{" "}
              <Accent tone="orange" block>
                {accent}
              </Accent>
            </h1>
            <p className={cx(ui.lead, s.lead)} data-hero-fade>
              {lead}
            </p>
            <div className={ui.btnRow} data-hero-fade>
              <Button href="#contact" variant="hot">
                Start your project
              </Button>
              <Button href="#all-reviews">Read every review</Button>
            </div>
          </div>

          <aside className={s.rating} aria-label="Clutch rating" data-rating>
            <p className={s.score}>
              5.0<span>/5</span>
            </p>
            <div className={s.stars} role="img" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, i) => (
                <svg key={i} viewBox="0 0 24 24" aria-hidden="true" data-rating-star>
                  <path d={STAR} fill="#F99E1C" />
                </svg>
              ))}
            </div>
            <p className={s.ratingNote}>
              Average rating on{" "}
              <a href={STUDIO.clutch} target="_blank" rel="noopener">
                Clutch
              </a>
            </p>
            <div className={s.badges}>
              {CLUTCH_BADGES.map(({ alt, src, width, height }) => (
                <Image key={src} src={src} alt={alt} width={Math.round((64 * width) / height)} height={64} data-badge />
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
