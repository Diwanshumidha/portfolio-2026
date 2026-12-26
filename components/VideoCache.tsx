"use client";

import { useEffect } from "react";

/**
 * Registers public/sw.js, which keeps each project video on the device after its
 * first play. Production builds only, so development always sees fresh files.
 */
export function VideoCache() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      // no service worker (private window, blocked): videos simply stream as before
    });
  }, []);
  return null;
}
