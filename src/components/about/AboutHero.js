"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { MEDIA, SplitText, gsap, useGSAP } from "@/lib/gsap";
import { cx } from "@/lib/cx";
import s from "./About.module.css";

export default function AboutHero({ tags, title, accent, lead, image, stats }) {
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
        gsap.from("[data-hero-art]", {
          scale: 0.92,
          rotation: 2,
          autoAlpha: 0,
          duration: 1.1,
          delay: 0.2,
          ease: "power3.out",
        });
        gsap.from("[data-stat]", {
          y: 30,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-stat]", start: "top 92%" },
        });
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={s.hero} aria-labelledby="about-title">
      <div className={ui.wrap}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">About us</span>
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
            <h1 id="about-title" ref={heading}>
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
                Partner with us
              </Button>
              <Button href="/portfolio">See our work</Button>
            </div>
          </div>

          <div className={s.art} data-hero-art>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              priority
              sizes="(max-width: 820px) 100vw, 46vw"
            />
          </div>
        </div>

        <ul className={s.stats}>
          {stats.map(({ value, label }) => (
            <li key={label} data-stat>
              <strong>{value}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
