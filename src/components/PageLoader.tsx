"use client";

import { useEffect, useState } from "react";

/** Never keep a visitor waiting longer than this, even if an asset stalls. */
const MAX_WAIT_MS = 10_000;
const FADE_MS = 400;

/**
 * Full-screen loader. It is part of the server-rendered HTML, so it covers the page from
 * the first paint, before JavaScript has hydrated. It lifts once the document, the fonts
 * and every image on the page have finished loading, so the site appears all at once.
 */
export default function PageLoader() {
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const windowLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    const fontsReady = document.fonts?.ready.then(() => undefined) ?? Promise.resolve();
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, MAX_WAIT_MS));

    // `load` waits for every non-lazy image; decoding the big ones avoids a paint pop-in.
    const imagesDecoded = windowLoaded.then(() =>
      Promise.all(
        Array.from(document.images)
          .filter((img) => img.loading !== "lazy")
          .map((img) => img.decode().catch(() => undefined)),
      ),
    );

    Promise.race([Promise.all([imagesDecoded, fontsReady]), timeout]).then(() => {
      if (cancelled) return;
      setFading(true);
      setTimeout(() => !cancelled && setGone(true), FADE_MS);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className="page-loader"
      data-fading={fading || undefined}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="page-loader-spinner" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
