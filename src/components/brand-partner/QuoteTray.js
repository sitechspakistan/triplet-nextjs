"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { useQuote } from "./QuoteContext";
import s from "./Contact.module.css";

/** Bar at the bottom of the screen once a service is picked; it leaves when the form is on screen. */
export default function QuoteTray() {
  const { picked, clear } = useQuote();
  const [atForm, setAtForm] = useState(false);
  const up = picked.length > 0 && !atForm;

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setAtForm(entries.at(-1).isIntersecting));
    observer.observe(document.getElementById("contact"));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={cx(s.tray, up && s.up)} role="region" aria-label="Your list">
      <p aria-live="polite">
        {picked.length} <span>{picked.length === 1 ? "service" : "services"}</span> added
      </p>
      <button type="button" onClick={clear}>
        Clear
      </button>
      <Button href="#contact" variant="hot">
        Get a quote
      </Button>
    </div>
  );
}
