"use client";

import { useState, type FormEvent } from "react";

const TOPICS = [
  "Data or salary correction",
  "Bug report",
  "Tool or feature suggestion",
  "Privacy or copyright inquiry",
  "General question",
] as const;

const CONTACT_EMAIL = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim();

export default function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [pageUrl, setPageUrl] = useState("");
  const [message, setMessage] = useState("");
  const [submittedBody, setSubmittedBody] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const lines = [
      `Topic: ${topic}`,
      name.trim() ? `From: ${name.trim()}` : null,
      pageUrl.trim() ? `Page URL: ${pageUrl.trim()}` : null,
      "",
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    setSubmittedBody(lines);
    setCopied(false);

    if (CONTACT_EMAIL) {
      const subject = encodeURIComponent(`[NBA Tools] ${topic}`);
      const body = encodeURIComponent(lines);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    }
  };

  const issueHref = submittedBody
    ? `https://github.com/xushoulin/nba-tools/issues/new?title=${encodeURIComponent(`[${topic}] Feedback`)}&body=${encodeURIComponent(submittedBody)}`
    : "https://github.com/xushoulin/nba-tools/issues/new";

  const copyMessage = async () => {
    if (!submittedBody) return;
    try {
      await navigator.clipboard.writeText(submittedBody);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wide text-gray-500">
              Your name (optional)
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex"
              className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-ink focus:border-court focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="contact-topic" className="block text-xs font-semibold uppercase tracking-wide text-gray-500">
              Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-ink focus:border-court focus:outline-none"
            >
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="contact-url" className="block text-xs font-semibold uppercase tracking-wide text-gray-500">
            Related page URL (optional)
          </label>
          <input
            id="contact-url"
            type="text"
            value={pageUrl}
            onChange={(e) => setPageUrl(e.target.value)}
            placeholder="https://nba.shoulin.shop/teams/bos"
            className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-ink focus:border-court focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wide text-gray-500">
            Message
          </label>
          <textarea
            id="contact-message"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share the player/team name, expected figure, bug details, or inquiry..."
            className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-ink focus:border-court focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-court px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
        >
          {CONTACT_EMAIL ? "Prepare email & message" : "Prepare feedback message"}
        </button>
      </form>

      {submittedBody && (
        <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50/60 p-4 text-sm">
          <p className="font-semibold text-ink">Your message is ready to send</p>
          <p className="mt-1 text-xs text-gray-600">
            Because NBA Tools is a static site with no backend database, submit your prepared text directly via GitHub
            Issues{CONTACT_EMAIL ? ` or your email client (${CONTACT_EMAIL})` : ""}.
          </p>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-gray-200 bg-white p-3 text-xs text-gray-700">
            {submittedBody}
          </pre>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyMessage}
              className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-court"
            >
              {copied ? "Copied!" : "Copy message"}
            </button>
            <a
              href={issueHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-800"
            >
              Open pre-filled GitHub Issue ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
