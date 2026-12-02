import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How NBA Tools handles your data: calculator inputs stay in your browser, while Google Analytics and Google AdSense disclosures and cookie choices are detailed here.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        This Privacy Policy explains how NBA Tools (&ldquo;we,&rdquo; &ldquo;us&rdquo;) handles information when you
        use our website. Our calculators run locally in your browser and do not require an account or personal profile
        to use.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Information you enter in calculators</h2>
      <p>
        The contracts, player stats, and scenarios you enter into our calculators and simulators are processed locally
        in your browser and are not transmitted to or stored on our servers.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Cookies and Google AdSense</h2>
      <p>
        To keep our tools free, NBA Tools uses Google AdSense to display advertisements on eligible content pages.
        Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or
        other websites on the internet. Google&rsquo;s use of advertising cookies enables it and its partners to serve
        ads based on your visit to this site and/or other sites.
      </p>
      <p>
        You can review{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          how Google uses information from sites or apps that use our services
        </a>
        , opt out of personalized advertising via{" "}
        <a
          href="https://www.google.com/settings/ads"
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          Google Ads Settings
        </a>
        , or opt out of third-party vendor cookies via the{" "}
        <a
          href="https://www.aboutads.info/choices/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          Digital Advertising Alliance
        </a>
        .
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Analytics</h2>
      <p>
        We use Google Analytics 4 (GA4) to understand aggregate traffic &mdash; for example, which calculators and
        guides are visited most and where readers encounter broken links. GA4 uses cookies or similar identifiers and
        may process technical metadata such as your IP address on our behalf. We do not use GA4 reports to identify
        individual visitors. You can opt out at any time using the{" "}
        <a
          href="https://tools.google.com/dlpage/gaoptout"
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          Google Analytics Opt-out Browser Add-on
        </a>
        .
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Cookie preferences</h2>
      <p>
        On your first visit, our cookie banner lets you accept cookies or choose &ldquo;Essential only&rdquo; (which
        disables Google Analytics measurement in your browser). You can also clear site data or block third-party
        cookies in your browser settings at any time; all calculators and reference pages will continue to work.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">EEA, UK &amp; California privacy rights (GDPR &amp; CCPA)</h2>
      <p>
        If you reside in the European Economic Area, the United Kingdom, or California, you have the right to opt out
        of personalized advertising, withdraw cookie consent, or request information about any personal data handled by
        our service providers. Because NBA Tools does not maintain user accounts or store calculator inputs on a
        backend server, you can clear local preferences directly in your browser or contact us via our{" "}
        <Link href="/contact" className="text-court hover:underline">
          contact page
        </Link>{" "}
        for privacy inquiries.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Live scores and third-party feeds</h2>
      <p>
        Three optional views on this site fetch public basketball feeds directly from your browser rather than through
        a server of ours: the &ldquo;Today&rsquo;s NBA games&rdquo; scoreboard on the homepage, individual game box
        scores, and the &ldquo;Recent form&rdquo; game log on player pages. ESPN therefore receives your standard
        browser request directly when those views load. External news images are also loaded from ESPN&rsquo;s CDN.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Children&rsquo;s privacy</h2>
      <p>
        Our site is not directed at children under 13, and we do not knowingly collect personal information from them.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Contact</h2>
      <p>
        Questions about this Privacy Policy? Reach out through our{" "}
        <Link href="/contact" className="text-court hover:underline">
          contact page
        </Link>
        .
      </p>
    </LegalPage>
  );
}
