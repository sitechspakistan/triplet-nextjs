"use client";

import { useSyncExternalStore } from "react";
import ChristmasGift from "./ChristmasGift";

const onHashChange = (update) => {
  addEventListener("hashchange", update);
  return () => removeEventListener("hashchange", update);
};

/** Reads the details that the lead email's link carries after the #. */
function decode(hash) {
  try {
    const binary = atob(hash.slice(1).replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0))));
  } catch {
    return undefined;
  }
}

export default function Workshop() {
  const hash = useSyncExternalStore(
    onHashChange,
    () => location.hash,
    () => ""
  );
  // Keyed, so opening another lead's link starts afresh.
  return <ChristmasGift key={hash} workshop initial={decode(hash)} />;
}
