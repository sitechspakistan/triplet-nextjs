"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { STUDIO } from "@/data/services";
import s from "./Contact.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Quote request form. Posts to /api/contact, which emails the studio. */
export default function ContactForm({ service, brief }) {
  // idle | invalid | sending | sent | failed
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    if (!data.name.trim() || !EMAIL_PATTERN.test(data.email)) {
      setStatus("invalid");
      (data.name.trim() ? form.elements.email : form.elements.name).focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service, message: data.message || "No brief provided." }),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className={s.form}>
        <p className={cx(s.status, s.success)} role="status">
          Thanks, your brief is with our team. We&apos;ll be in touch within one business day.
        </p>
      </div>
    );
  }

  const invalid = status === "invalid";

  return (
    <form className={s.form} onSubmit={handleSubmit} noValidate aria-label="Request a quote">
      <label>
        Name
        <input name="name" autoComplete="name" required aria-invalid={invalid} />
      </label>
      <label>
        Work email
        <input name="email" type="email" autoComplete="email" required aria-invalid={invalid} />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Budget (optional)
        <input name="budget" placeholder="Your rough budget" />
      </label>
      <label className={s.full}>
        Brief
        <textarea name="message" placeholder={brief} />
      </label>

      {invalid && (
        <p className={cx(s.full, s.note)} role="alert">
          Please add your name and a valid work email.
        </p>
      )}

      <div className={cx(s.full, s.actions)}>
        <Button type="submit" variant="hot" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        <Button href="/book-a-metting">Book a meeting</Button>
      </div>

      {status === "failed" && (
        <p className={cx(s.full, s.status, s.error)} role="alert">
          Something went wrong. Please try again, or email us at {STUDIO.email}.
        </p>
      )}
    </form>
  );
}
