"use client";

import { useEffect, useState } from "react";
import { PRESENTS } from "@/data/free-christmas-present";
import s from "./ChristmasGift.module.css";

/** The video in four colors, as picture cards showing the visitor's company name. */
export default function ColorPicker({ engine, company, value, onChange }) {
  const [stills, setStills] = useState({});

  useEffect(() => {
    if (!engine) return;
    // One at a time, so typing stays smooth.
    let next = 0;
    let timer = setTimeout(function draw() {
      const { id } = PRESENTS[next];
      const src = engine.stillImage({ template: id, company });
      setStills((all) => ({ ...all, [id]: src }));
      next += 1;
      if (next < PRESENTS.length) timer = setTimeout(draw, 30);
    }, 0);
    return () => clearTimeout(timer);
  }, [engine, company]);

  return (
    <fieldset className={s.templates}>
      <legend className={s.srOnly}>Pick your colors</legend>
      {PRESENTS.map(({ id, name, colors }) => (
        <label key={id} className={s.template}>
          <input type="radio" name="template" value={id} checked={value === id} onChange={() => onChange(id)} />
          <span className={s.still} style={{ background: colors.bg }}>
            {/* Drawn in the browser, so next/image has nothing to optimise. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {stills[id] && <img src={stills[id]} alt="" />}
          </span>
          <b>{name}</b>
        </label>
      ))}
    </fieldset>
  );
}
