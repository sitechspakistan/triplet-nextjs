"use client";

import { useEffect, useRef } from "react";
import { TEMPLATES } from "@/data/christmas-gift";
import s from "./ChristmasGift.module.css";

const EMPTY = { company: "", website: "", brief: "" };

/** One still from the template, at the moment its greeting shows. */
function Still({ engine, template }) {
  const canvas = useRef(null);

  useEffect(() => {
    engine?.draw(canvas.current.getContext("2d"), 7.9, { ...EMPTY, template });
  }, [engine, template]);

  return <canvas ref={canvas} width={270} height={480} aria-hidden="true" />;
}

/** The four videos as picture cards; radio buttons underneath, so arrow keys work. */
export default function TemplatePicker({ engine, value, onChange }) {
  return (
    <fieldset className={s.templates}>
      <legend className={s.srOnly}>Pick your video</legend>
      {TEMPLATES.map(({ id, name, look }) => (
        <label key={id} className={s.template}>
          <input type="radio" name="template" value={id} checked={value === id} onChange={() => onChange(id)} />
          <Still engine={engine} template={id} />
          <b>{name}</b>
          <span>{look}</span>
        </label>
      ))}
    </fieldset>
  );
}
