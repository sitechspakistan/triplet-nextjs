"use client";

import s from "./ChristmasGift.module.css";

export { EMAIL_PATTERN, Honeypot } from "@/components/campaign/Honeypot";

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
