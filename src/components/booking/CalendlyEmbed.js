"use client";

import { useRef } from "react";
import Script from "next/script";
import s from "./Booking.module.css";

// Dark theme: black background, white text, brand orange for buttons and dates.
const THEME = "hide_gdpr_banner=1&background_color=000000&text_color=ffffff&primary_color=f99e1c";

/**
 * Calendly inline scheduler. Started from the script's onReady, which also runs
 * when the visitor comes back to this page without a full reload.
 */
export default function CalendlyEmbed({ url }) {
  const box = useRef(null);

  const init = () => {
    const el = box.current;
    if (!el || !window.Calendly || el.childElementCount) return;
    window.Calendly.initInlineWidget({ url: `${url}?${THEME}`, parentElement: el });
  };

  return (
    <>
      <div ref={box} className={s.calendly} />
      <Script src="https://assets.calendly.com/assets/external/widget.js" onReady={init} />
    </>
  );
}
