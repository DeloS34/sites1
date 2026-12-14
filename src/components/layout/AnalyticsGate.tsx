"use client";

import { Analytics } from "@vercel/analytics/next";

/**
 * Vercel Analytics injects /_vercel/insights/script.js, which only exists
 * on Vercel deployments. Rendering it on localhost produces a 404 per page.
 */
export function AnalyticsGate() {
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1" || host === "::1") return null;
  }
  return <Analytics />;
}
