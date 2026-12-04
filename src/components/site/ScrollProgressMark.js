"use client";

import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import s from "./SiteHeader.module.css";

// The Creative Triplet "C" split into its three strokes. Each stroke draws in
// over one third of the page scroll.
const STROKES = [
  { d: "M307,110A140,140 0 0 0 79,130", color: "#00B5BC" },
  { d: "M79,130A140,140 0 0 0 79,270", color: "#F15B42" },
  { d: "M79,270A140,140 0 0 0 307,290", color: "#F99E1C" },
];

export default function ScrollProgressMark() {
  const svg = useRef(null);

  useGSAP(() => {
    const paths = [...svg.current.querySelectorAll("path")];
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: ({ progress }) => {
        const p = progress * STROKES.length;
        paths.forEach((path, i) => {
          path.style.strokeDashoffset = 1 - Math.min(1, Math.max(0, p - i));
        });
      },
    });
  });

  return (
    <svg ref={svg} className={s.ring} viewBox="0 0 400 400" aria-hidden="true">
      {STROKES.map(({ d, color }) => (
        <path
          key={d}
          d={d}
          pathLength="1"
          fill="none"
          stroke={color}
          strokeWidth="60"
          strokeLinecap="round"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
      ))}
    </svg>
  );
}
