"use client";

import { useEffect, useRef, useState } from "react";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import { drawOnScroll, drawOnce, reducedMotion } from "@/lib/engraving/animate";
import { drawService } from "@/lib/engraving/draw";
import { clamp } from "@/lib/engraving/shapes";
import { useQuote } from "./QuoteContext";
import b from "./BrandPartner.module.css";
import s from "./Services.module.css";

const slug = (name) => name.toLowerCase();

/** Phones show each symbol above its own text instead of one that follows the scroll. */
function StepDrawing({ index }) {
  const canvas = useRef(null);

  useEffect(
    () =>
      drawOnce(
        canvas.current,
        (g, w, h, drawn) =>
          drawService(g, index, {
            x: Math.min(w * 0.4, 150),
            y: h / 2,
            size: Math.min(w * 0.32, h * 0.38),
            gap: 3.5,
            lineWidth: 1,
            drawn,
          }),
        { duration: 1400, threshold: 0.35 }
      ),
    [index]
  );

  return <canvas ref={canvas} aria-hidden="true" />;
}

/** Where the reader is, from 0 (first service) to `last`; it holds still while a service is in the middle of the screen. */
function readPosition(steps, calm) {
  const middle = innerHeight / 2 + 35;
  const centres = [...steps].map((step) => {
    const { top, height } = step.getBoundingClientRect();
    return top + height / 2;
  });
  const last = centres.length - 1;
  const current = centres.findLastIndex((y) => y <= middle);
  if (current < 0) return 0;
  if (current === last) return last;
  const between = (middle - centres[current]) / (centres[current + 1] - centres[current]);
  const t = clamp((between - 0.25) / 0.5);
  return current + (calm ? Math.round(t) : t);
}

/** The six services. One drawing stays in view and changes shape with the service being read. */
export default function Services({ title, accent, lead, items, limit }) {
  const { picked, toggle } = useQuote();
  const [active, setActive] = useState(0);
  const canvas = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    const calm = reducedMotion();
    return drawOnScroll(
      canvas.current,
      () => readPosition(list.current.children, calm),
      (g, w, h, position) => {
        drawService(g, position, { x: w * 0.48, y: h * 0.5, size: Math.min(w * 0.37, h * 0.36), gap: 4.4 });
        setActive(Math.round(position));
      }
    );
  }, []);

  return (
    <section id="services" className={cx(ui.band, b.dark)} aria-labelledby="services-title">
      <div className={ui.wrap}>
        <div className={ui.headRow}>
          <h2 id="services-title" data-reveal>
            {title}{" "}
            <Accent tone="orange" block>
              {accent}
            </Accent>
          </h2>
          <p>{lead}</p>
        </div>

        <div className={s.rail}>
          <div className={s.figure}>
            <canvas
              ref={canvas}
              role="img"
              aria-label="The three pieces of the Creative Triplet logo, rearranging into a symbol for each service"
            />
            <ol>
              {items.map(({ name }, i) => (
                <li key={name}>
                  <a
                    href={`#${slug(name)}`}
                    className={cx(i === active && s.on)}
                    aria-current={i === active ? "true" : undefined}
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div ref={list}>
            {items.map(({ name, text, list: points }, i) => {
              const added = picked.includes(name);
              return (
                <article key={name} id={slug(name)} className={s.step}>
                  <StepDrawing index={i} />
                  <h3 data-reveal>{name}</h3>
                  <p data-reveal>{text}</p>
                  <ul data-reveal>
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <Button variant={added ? "hot" : "ghost"} aria-pressed={added} onClick={() => toggle(name)}>
                    {added ? "Added to my quote" : "Add to my quote"}
                  </Button>
                </article>
              );
            })}
          </div>
        </div>

        <p className={s.limit}>
          <b>{limit.label}</b> {limit.text}
        </p>
      </div>
    </section>
  );
}
