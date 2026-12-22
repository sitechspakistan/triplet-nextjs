"use client";

import s from "./ChristmasGift.module.css";

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const HIDDEN = { position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 };

/** Off-screen field that only bots fill in; the API ignores those submissions. */
export const Honeypot = () => (
  <input name="nickname" tabIndex={-1} autoComplete="off" aria-hidden="true" style={HIDDEN} />
);

const BUSY_TEXT = {
  making: "Making your video. Please keep this page open.",
  uploading: "Sending your video to Santa. Please keep this page open.",
  sending: "Almost done…",
};

/** Progress while the video is made and sent, and any problem with the form as a whole. */
export function FormStatus({ delivery, problem }) {
  const { status, progress, busy } = delivery;
  return (
    <>
      {busy && (
        <div className={s.making} role="status">
          <progress max="1" value={status === "sending" ? undefined : progress} aria-label="Video progress" />
          <p>{BUSY_TEXT[status]}</p>
        </div>
      )}
      {problem && (
        <p className={s.error} role="alert">
          {problem}
        </p>
      )}
      {status === "failed" && (
        <p className={s.error} role="alert">
          We couldn&rsquo;t send your video. Please check your connection and try again.
        </p>
      )}
    </>
  );
}
