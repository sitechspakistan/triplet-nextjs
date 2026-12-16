"use client";

import { useEffect, useRef, useState } from "react";
import s from "./Booking.module.css";

const EMBED_SCRIPT = "https://app.cal.com/embed/embed.js";

/**
 * Cal.com's loader, as in their embed code: defines window.Cal, queues calls
 * until embed.js has loaded, and adds that script to the page once.
 */
function loadCal() {
  (function (C, A, L) {
    const p = (a, ar) => a.q.push(ar);
    const d = C.document;
    C.Cal =
      C.Cal ||
      function () {
        const cal = C.Cal;
        const ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement("script")).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () {
            p(api, arguments);
          };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === "string") {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ["initNamespace", namespace]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
  })(window, EMBED_SCRIPT, "init");
  return window.Cal;
}

/**
 * Cal.com booking calendar shown inline on the page, in the site's dark theme
 * with our coral as the accent. `link` is the Cal.com event, e.g. "creativetriplet/30min".
 */
export default function CalEmbed({ link, namespace = "30min" }) {
  const box = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const Cal = loadCal();
    if (!Cal.ns?.[namespace]) Cal("init", namespace, { origin: "https://app.cal.com" });
    Cal.config = Cal.config || {};
    // Pass ?name=, ?email= and UTM parameters on this page's URL through to the booking.
    Cal.config.forwardQueryParams = true;

    const el = box.current;
    el.replaceChildren();
    Cal.ns[namespace]("inline", {
      elementOrSelector: el,
      calLink: link,
      config: { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark" },
    });
    Cal.ns[namespace]("on", { action: "linkReady", callback: () => setReady(true) });
    Cal.ns[namespace]("ui", {
      theme: "dark",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: { dark: { "cal-brand": "#F15B42" } },
    });
  }, [link, namespace]);

  return (
    <div className={s.calendar}>
      {/* Shown until Cal.com draws the calendar on top of it. */}
      {!ready && (
        <p className={s.loading} aria-hidden="true">
          <span className={s.spinner} />
          Loading available times…
        </p>
      )}
      <div ref={box} className={s.embed} />
    </div>
  );
}
