"use client";

import { useEffect } from "react";
import Script from "next/script";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { STUDIO } from "@/data/services";
import { cx } from "@/lib/cx";
import s from "./Reviews.module.css";

const init = () => window.CLUTCHCO?.Init?.();

/** The live Clutch reviews widget, framed in a light band. */
export default function ClutchReviews({ title, accent, text }) {
  // The script only runs once per session, so re-initialise when navigating back to the page.
  useEffect(init, []);

  return (
    <section id="all-reviews" className={cx(ui.band, ui.light)} aria-labelledby="clutch-title">
      <div className={ui.wrap}>
        <div className={ui.headRow}>
          <div>
            <h2 id="clutch-title" data-reveal>
              {title} <Accent tone="red">{accent}</Accent>
            </h2>
            <p className={s.clutchText}>{text}</p>
          </div>
          <Button href={STUDIO.clutch} target="_blank" rel="noopener">
            View our Clutch profile
          </Button>
        </div>

        <div className={s.widget}>
          <Script src="https://widget.clutch.co/static/js/widget.js" strategy="afterInteractive" onLoad={init} />
          <div
            className="clutch-widget"
            data-url="https://widget.clutch.co"
            data-widget-type="5"
            data-expandifr="true"
            data-height="auto"
            data-clutchcompany-id="1672818"
          />
        </div>
      </div>
    </section>
  );
}
