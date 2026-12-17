"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { cx } from "@/lib/cx";
import s from "./ThemeScope.module.css";

const STORAGE_KEY = "ct-theme";
const EVENT = "ct-theme-change";

// The saved choice lives in localStorage; this store lets React read it and
// re-render when it changes (here or in another tab).
function subscribe(onChange) {
  addEventListener("storage", onChange);
  addEventListener(EVENT, onChange);
  return () => {
    removeEventListener("storage", onChange);
    removeEventListener(EVENT, onChange);
  };
}

const noop = () => () => {};
const getSlot = () => document.getElementById("theme-slot");

function readSaved() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "light" || saved === "dark" ? saved : null;
}

/**
 * Wraps a page that can switch between light and dark. It marks itself with
 * data-theme; the light styles (in each component's CSS, under
 * html:has([data-theme="light"])) then apply to the whole page, header and
 * footer included. The switch is placed in the header's #theme-slot. The
 * server renders `initial`, so the default shows with no
 * flash; a visitor's saved choice is applied once the page loads.
 */
export default function ThemeScope({ initial = "light", children }) {
  const theme = useSyncExternalStore(
    subscribe,
    () => readSaved() ?? initial,
    () => initial
  );
  // The header (SiteHeader.js) leaves an empty slot for the switch.
  const slot = useSyncExternalStore(noop, getSlot, () => null);

  function choose(next) {
    localStorage.setItem(STORAGE_KEY, next);
    dispatchEvent(new Event(EVENT));
  }

  const switchEl = (
    <div className={s.switch} role="group" aria-label="Colour theme">
      <span className={cx(s.thumb, theme === "dark" && s.thumbDark)} aria-hidden="true" />
      <button type="button" aria-pressed={theme === "light"} title="Light mode" onClick={() => choose("light")}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <span className={s.label}>Light</span>
      </button>
      <button type="button" aria-pressed={theme === "dark"} title="Dark mode" onClick={() => choose("dark")}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </svg>
        <span className={s.label}>Dark</span>
      </button>
    </div>
  );

  return (
    <div data-theme={theme}>
      {children}

      {slot && createPortal(switchEl, slot)}
    </div>
  );
}
