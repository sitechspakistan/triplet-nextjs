"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { uploadPresigned } from "@vercel/blob/client";
import { DELIVERY_MINUTES } from "@/data/christmas-gift";

// With video storage connected, the video is made in full quality and uploaded there.
// Without it, the video travels through our host, which takes about 4.5 MB per request, so
// that copy is 720p and is made again at a lower bitrate if it still comes out too large.
const STORAGE_BITRATE = 9e6;
const EMAIL_MAX_BYTES = 3.6e6;

const everySecond = (update) => {
  const timer = setInterval(update, 1000);
  return () => clearInterval(timer);
};
/** Current time in seconds; 0 until the page has loaded in the browser. */
const useNow = () =>
  useSyncExternalStore(
    everySecond,
    () => Math.floor(Date.now() / 1000),
    () => 0
  );

/** When this browser sent its video (whole seconds), or null if it hasn't. */
function sentBefore(cookieName) {
  const cookie = document.cookie.split("; ").find((c) => c.startsWith(`${cookieName}=`));
  return cookie ? Math.floor(Number(cookie.split("=")[1]) / 1000) || 0 : null;
}

async function videoForEmail(engine, details, bitrates, onProgress) {
  try {
    for (const bitrate of bitrates) {
      const video = await engine.makeVideo(details, { width: 720, bitrate, onProgress });
      if (!video || video.blob.size <= EMAIL_MAX_BYTES) return video;
    }
  } catch (error) {
    console.error("The video could not be made here:", error);
  }
  // We still get the details and make it ourselves.
  return null;
}

/** Name for a video file: the company, when we know it, and what it is. */
const fileName = ({ company = "" }, { file }) =>
  [
    company
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
    file,
  ]
    .filter(Boolean)
    .join("-") + ".mp4";

/** Makes the full-quality video and uploads it to our storage. Null when any part fails. */
async function videoInStorage(campaign, engine, details, onProgress, onUpload) {
  try {
    const video = await engine.makeVideo(details, { bitrate: STORAGE_BITRATE, onProgress });
    if (!video) return null;
    onUpload();
    const { url } = await uploadPresigned(`${campaign.id}/${fileName(details, campaign)}`, video.blob, {
      access: "public",
      contentType: "video/mp4",
      handleUploadUrl: `/api/${campaign.id}/upload`,
      onUploadProgress: ({ percentage }) => onProgress(percentage / 100),
    });
    return { url, silent: video.silent };
  } catch (error) {
    console.error("The video could not be uploaded:", error);
    return null;
  }
}

/**
 * Makes the video, sends it to us and keeps the one-per-visitor limit, for every free
 * video campaign (`campaign`, from its data file). `storage` says whether Vercel Blob is
 * connected. `emailBitrates` are tried in turn for a small copy to attach to the email when the
 * upload isn't possible; leave them out to never attach one. `workshop` turns the limit off.
 */
export default function useDelivery({ campaign, engine, storage, workshop, emailBitrates = [] }) {
  const now = useNow();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | making | uploading | sending | sent | failed | limit
  const [sentAt, setSentAt] = useState(null);
  const made = useRef(null); // the last video, so a failed send doesn't make it twice

  const begin = (next) => {
    setProgress(0);
    setStatus(next);
  };

  /** `extra` holds the other form fields; `logoFile` makes a PNG of the logo, when there is one. */
  async function send(details, extra, logoFile) {
    const key = JSON.stringify(details);
    if (made.current?.key !== key) {
      begin("making");
      let video = storage && (await videoInStorage(campaign, engine, details, setProgress, () => begin("uploading")));
      if (!video && emailBitrates.length) {
        begin("making");
        video = await videoForEmail(engine, details, emailBitrates, setProgress);
      }
      made.current = { key, video };
    }
    const { video } = made.current;

    setStatus("sending");
    try {
      const body = new FormData();
      for (const [name, value] of Object.entries({ ...details, ...extra })) body.append(name, value);
      body.append("page", location.pathname + location.search);
      const logo = await logoFile?.();
      if (logo) body.append("logo", logo, "logo.png");
      if (video) {
        if (video.url) body.append("videoUrl", video.url);
        else body.append("video", video.blob, "video.mp4");
        body.append("silent", video.silent ? "yes" : "no");
      }

      const res = await fetch(`/api/${campaign.id}`, { method: "POST", body });
      if (res.ok) {
        window.dataLayer?.push({ event: campaign.event, template: details.template });
        setSentAt(Math.floor(Date.now() / 1000));
        setStatus("sent");
      } else {
        setStatus(res.status === 429 ? "limit" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  /** Workshop only: saves the full-quality video. Resolves to a problem to show, or "". */
  async function download(details) {
    begin("making");
    try {
      const video = await engine.makeVideo(details, { onProgress: setProgress });
      if (!video) throw new Error("No H.264 encoder");
      const url = URL.createObjectURL(video.blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName(details, campaign);
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      return video.silent ? "This browser couldn't add the music. Use Chrome on a computer." : "";
    } catch (error) {
      console.error(error);
      return "The video couldn't be made here. Use Chrome on a computer.";
    } finally {
      setStatus("idle");
    }
  }

  // After sending: the countdown first, then the limit message on later visits.
  const busy = ["making", "uploading", "sending"].includes(status);
  const previous = !workshop && now ? sentBefore(campaign.cookie) : null;
  const since = sentAt ?? previous;
  const left = since === null ? 0 : Math.max(0, since + DELIVERY_MINUTES * 60 - now);
  const waiting = sentAt !== null || (previous !== null && left > 0);

  return {
    status,
    progress,
    busy,
    /** Shows the progress bar already, for work that comes before `send` or `download`. */
    start: () => begin("making"),
    send,
    download,
    /** Call when something outside the details changed, such as the logo. */
    remake: () => (made.current = null),
    waiting,
    left: Math.min(left, DELIVERY_MINUTES * 60),
    limited: !waiting && !busy && (status === "limit" || previous !== null),
  };
}
