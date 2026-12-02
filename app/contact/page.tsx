import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Report a bug, request a salary or stat correction, ask a privacy question, or suggest a new NBA calculator on NBA Tools.",
  alternates: { canonical: "/contact" },
};

const CONTACT_EMAIL = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim();

export default function Contact() {
  return (
    <LegalPage title="Contact Us" updated="December 2026">
      <p>
        Have a suggestion, spotted an outdated contract figure, found a calculation bug, or have a privacy or
        attribution question? Use the form or direct channels below to reach the maintainer of NBA Tools.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Send a message</h2>
      <ContactForm />

      <h2 className="pt-2 text-xl font-bold text-ink">Direct channels</h2>
      <ul className="list-disc space-y-2 pl-5">
        {CONTACT_EMAIL && (
          <li>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-court hover:underline">
              {CONTACT_EMAIL}
            </a>{" "}
            for privacy requests, copyright/attribution notices, and general inquiries.
          </li>
        )}
        <li>
          <strong>GitHub Issues:</strong>{" "}
          <a
            href="https://github.com/xushoulin/nba-tools/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="text-court hover:underline"
          >
            github.com/xushoulin/nba-tools/issues
          </a>{" "}
          for bug reports, formula audits, salary corrections, and tool requests.
        </li>
      </ul>

      <h2 className="pt-2 text-xl font-bold text-ink">What to include for faster review</h2>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>
          <strong>Data corrections:</strong> Include the page URL, the player or team name, and a public source link.
          See our{" "}
          <Link href="/editorial" className="text-court hover:underline">
            editorial standards
          </Link>{" "}
          for how snapshots are verified.
        </li>
        <li>
          <strong>Copyright or attribution requests:</strong> Include the specific URL and details so we can respond
          promptly.
        </li>
        <li>
          <strong>Privacy inquiries:</strong> Visit our{" "}
          <Link href="/privacy" className="text-court hover:underline">
            Privacy Policy
          </Link>{" "}
          for cookie and opt-out controls.
        </li>
      </ul>
    </LegalPage>
  );
}
