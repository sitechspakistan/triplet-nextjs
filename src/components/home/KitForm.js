"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { KIT_TOPICS } from "@/data/home";
import s from "./LeadKit.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Off-screen "website" field that only bots fill in; the API ignores those submissions.
const HONEYPOT = { position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 };

export default function KitForm() {
  // idle | invalid | sending | sent | failed
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));

    if (!EMAIL_PATTERN.test(data.email)) {
      setStatus("invalid");
      event.currentTarget.elements.email.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/kit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, page: location.pathname }),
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
          Thanks. The Demo Script Kit is on its way to your inbox.
        </p>
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={handleSubmit} noValidate>
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={HONEYPOT} />
      <label className={s.field}>
        First name
        <input name="name" autoComplete="given-name" required />
      </label>
      <label className={s.field}>
        Work email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={status === "invalid"}
          aria-describedby={status === "invalid" ? "kit-email-error" : undefined}
        />
      </label>
      {status === "invalid" && (
        <p id="kit-email-error" className={s.note} role="alert">
          Please enter a valid email address.
        </p>
      )}
      <label className={s.field}>
        What are you working on?
        <select name="topic" defaultValue={KIT_TOPICS[0]}>
          {KIT_TOPICS.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <Button type="submit" variant="hot" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send me the kit"}
      </Button>
      <p className={s.note}>One email with the PDF. Unsubscribe any time.</p>
      {status === "failed" && (
        <p className={cx(s.status, s.error)} role="alert">
          Something went wrong. Please try again, or email us at info@creativetriplet.com.
        </p>
      )}
    </form>
  );
}
