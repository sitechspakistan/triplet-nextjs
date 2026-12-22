"use client";

import { useEffect, useState } from "react";

/** Runs `load` once in the browser and returns what it resolves to; null until then. */
export default function useLoaded(load) {
  const [loaded, setLoaded] = useState(null);

  useEffect(() => {
    let gone = false;
    load()
      .then((result) => !gone && setLoaded(result))
      .catch((error) => console.error("The video preview could not be loaded:", error));
    return () => {
      gone = true;
    };
  }, [load]);

  return loaded;
}
