"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "nba_tools_cookie_consent";
const GA_MEASUREMENT_ID = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "").trim();

type ConsentChoice = "accepted" | "essential";

function applyConsentPreference(choice: ConsentChoice) {
  if (!/^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID)) return;
  const win = window as unknown as Record<string, boolean>;
  win[`ga-disable-${GA_MEASUREMENT_ID}`] = choice === "essential";
}

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (saved === "accepted" || saved === "essential") {
        applyConsentPreference(saved);
        return;
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }
    setVisible(true);
  }, []);

  const choose = (choice: ConsentChoice) => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage errors.
    }
    applyConsentPreference(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie notice"
      className="fixed bottom-4 right-4 z-50 max-w-md rounded-2xl border border-gray-200 bg-white p-4 shadow-xl sm:bottom-6 sm:right-6"
    >
      <p className="text-xs leading-relaxed text-gray-600">
        NBA Tools runs calculator math locally in your browser. We use cookies through Google Analytics and Google
        AdSense to measure aggregate traffic and keep these tools free. See our{" "}
        <Link href="/privacy" className="font-semibold text-court hover:underline">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-court hover:underline"
        >
          how Google uses partner site data
        </a>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => choose("essential")}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="rounded-lg bg-court px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-orange-600"
        >
          Accept
        </button>
      </div>
    </aside>
  );
}
