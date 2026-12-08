"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_CLIENT, ADSENSE_ENABLED } from "./AdSense";

const EXCLUDED_EXACT_PATHS = new Set([
  "/game",
  "/game/player",
  "/news",
  "/news/archive",
  "/privacy",
  "/terms",
  "/disclaimer",
  "/contact",
  "/404",
]);

const EXCLUDED_PREFIXES = ["/game/", "/news/", "/schedule/"];

function isExcludedPath(pathname: string | null): boolean {
  if (!pathname) return true;
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (EXCLUDED_EXACT_PATHS.has(normalized)) return true;
  if (EXCLUDED_PREFIXES.some((prefix) => normalized.startsWith(prefix))) return true;
  return false;
}

/**
 * Loads the Google AdSense Auto ads script only on original, indexable content
 * pages. Non-content, legal, utility, error, and noindex routes are excluded.
 */
export function AdSenseScript() {
  const pathname = usePathname();

  useEffect(() => {
    if (!ADSENSE_ENABLED) return;
    if (isExcludedPath(pathname)) return;

    const robotsContent =
      document.querySelector('meta[name="robots"]')?.getAttribute("content")?.toLowerCase() ?? "";
    if (robotsContent.includes("noindex")) return;

    const existing = document.querySelector(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]',
    );
    if (existing) return;

    const inject = () => {
      const script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
      document.head.appendChild(script);
    };

    // Defer auto-ads until the page has fully loaded so it never competes with
    // the critical content for bandwidth or the load event.
    if (document.readyState === "complete") {
      inject();
    } else {
      window.addEventListener("load", inject, { once: true });
    }
  }, [pathname]);

  return null;
}
