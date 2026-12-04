import Link from "next/link";
import { SITE_NAME } from "@/lib/tools";
import { DATA_META } from "@/lib/salary-data";

const dataReviewDate = new Date(`${DATA_META.retrieved}T00:00:00Z`).toLocaleDateString("en-US", {
  timeZone: "UTC",
  month: "long",
  day: "numeric",
  year: "numeric",
});

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row">
          <div>
            <div className="flex items-center gap-2 font-extrabold">
              <span className="text-xl">🏀</span>
              <span>{SITE_NAME}</span>
            </div>
            <p className="mt-2 max-w-sm text-sm text-gray-500">
              Free 2026-27 NBA calculators, trade tools, and CBA guides. No signup required — calculator inputs stay in your browser.
            </p>
          </div>
          <div className="flex gap-12 text-sm">
            <div>
              <h3 className="mb-3 font-semibold text-gray-900">Site</h3>
              <div className="flex flex-col gap-2 text-gray-500">
                <Link href="/" className="hover:text-court">Home</Link>
                <Link href="/tools" className="hover:text-court">All free tools</Link>
                <Link href="/guides" className="hover:text-court">Cap &amp; contract guides</Link>
                <Link href="/glossary" className="hover:text-court">NBA glossary</Link>
                <Link href="/teams" className="hover:text-court">All 30 teams</Link>
                <Link href="/cap-space" className="hover:text-court">2026-27 cap space tracker</Link>
                <Link href="/salaries" className="hover:text-court">2026-27 top salaries</Link>
                <Link href="/expiring-contracts" className="hover:text-court">2027 expiring contracts</Link>
                <Link href="/tax-bills" className="hover:text-court">2026-27 luxury tax bills</Link>
                <Link href="/players" className="hover:text-court">All player profiles</Link>
                <Link href="/team-salary-trade-simulator" className="hover:text-court">Trade simulator</Link>
                <Link href="/schedule" className="hover:text-court">NBA schedule</Link>
                <Link href="/news" className="hover:text-court">NBA news</Link>
                <Link href="/feed.xml" className="hover:text-court">News RSS feed</Link>
              </div>
            </div>
            <div>
              <h3 className="mb-3 font-semibold text-gray-900">Trust &amp; Legal</h3>
              <div className="flex flex-col gap-2 text-gray-500">
                <Link href="/about" className="hover:text-court">About</Link>
                <Link href="/editorial" className="hover:text-court">Editorial standards</Link>
                <Link href="/contact" className="hover:text-court">Contact</Link>
                <Link href="/privacy" className="hover:text-court">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-court">Terms</Link>
                <Link href="/disclaimer" className="hover:text-court">Disclaimer</Link>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs text-gray-400">
          Built and maintained by{" "}
          <a href="https://github.com/xushoulin" target="_blank" rel="noopener noreferrer" className="hover:text-court">
            xushoulin
          </a>{" "}
          · last salary data review {dataReviewDate} · © {new Date().getFullYear()} {SITE_NAME}. Not affiliated with the NBA.
          All trademarks belong to their respective owners.
        </p>
      </div>
    </footer>
  );
}
