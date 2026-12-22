"use client";

import Button from "@/components/ui/Button";
import { DELIVERY_MINUTES } from "@/data/christmas-gift";
import s from "./ChristmasGift.module.css";

function Links() {
  return (
    <div className={s.links}>
      <Button href="#book" variant="hot">
        Book a free call
      </Button>
      <Button href="/work">See our work</Button>
    </div>
  );
}

/** Shown after sending: the 20-minute countdown. `left` is in seconds. */
export function OnItsWay({ left, email }) {
  const minutes = Math.floor(left / 60);
  const seconds = String(left % 60).padStart(2, "0");
  return (
    <div className={s.outcome}>
      <h2>Thank you! Santa&rsquo;s on it.</h2>
      <p>
        Your video will be sent to {email ? <b>{email}</b> : "your inbox"} within {DELIVERY_MINUTES} minutes.
      </p>
      <p className={s.countdown} role="timer" aria-label="Time left">
        {left > 0 ? `${minutes}:${seconds}` : "Any minute now"}
      </p>
      <p>
        Can&rsquo;t find it by then? Check your spam folder. While you wait, book a call and tell us what you&rsquo;d
        make next.
      </p>
      <Links />
    </div>
  );
}

/** Shown when this browser has already made its one free video. */
export function LimitReached() {
  return (
    <div className={s.outcome}>
      <h2>You&rsquo;ve used your free video.</h2>
      <p>
        It&rsquo;s one per visitor, and yours has already been made. Want something more interesting? Contact us and
        we&rsquo;ll make a custom video with your own story, characters and style.
      </p>
      <Links />
    </div>
  );
}
