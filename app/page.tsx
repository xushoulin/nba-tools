import type { Metadata } from "next";
import Link from "next/link";
import TeamLogo from "@/components/teams/TeamLogo";
import TodaysGames from "@/components/home/TodaysGames";
import LatestNews from "@/components/home/LatestNews";
import { OG_IMAGE, SITE_NAME, SITE_URL, TOOLS } from "@/lib/tools";
import { INITIAL_TEAMS, LEAGUE, SOURCE_URLS } from "@/lib/salary-data";
import { allPlayerSlugs } from "@/lib/player-profiles";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", images: OG_IMAGE },
};

const FEATURED_GUIDE_SLUGS = [
  "how-nba-salary-cap-works",
  "nba-trade-deadline-2027-guide",
  "nba-apron-rules-explained",
  "nba-max-contract-supermax-rules",
  "nba-buyout-market-waivers-explained",
  "nba-luxury-tax-explained",
];

const FEATURED_GUIDES = FEATURED_GUIDE_SLUGS.map((slug) => GUIDES.find((g) => g.slug === slug)).filter(
  (g): g is (typeof GUIDES)[number] => Boolean(g),
);

const PLAYER_COUNT = allPlayerSlugs().length;

const FAQS = [
  {
    q: "Is NBA Tools free to use?",
    a: `Yes. All ${TOOLS.length} calculators, simulators, team payroll pages, and CBA guides are completely free with no paywall, trial, or account required. The site is supported by display advertising and operates independently of the NBA.`,
  },
  {
    q: "Do I need an account, and are my calculator inputs saved?",
    a: `No account is required. Every calculation runs locally inside your browser, so the contracts, trades, and box scores you enter never leave your device. To keep the site running, we use Google Analytics and Google AdSense as described in our Privacy Policy.`,
  },
  {
    q: "Where do the 2026-27 salary cap and contract figures come from?",
    a: `League thresholds come from the NBA's official ${LEAGUE.season} release (July 1, 2026): a $${LEAGUE.salaryCap}M salary cap, $${LEAGUE.luxuryTax}M luxury tax line, $${LEAGUE.firstApron}M first apron, and $${LEAGUE.secondApron}M second apron. Player salaries are point-in-time snapshots retrieved from HoopsHype on November 19, 2026.`,
  },
  {
    q: "Where do player profiles, career stats, and honours come from?",
    a: `Player biographies, jersey numbers, season-by-season stats, and honours across ${PLAYER_COUNT} player pages come from ESPN's public athlete records, matched against ${LEAGUE.season} team payrolls.`,
  },
  {
    q: "How does the live scoreboard work?",
    a: "The scoreboard on this page fetches ESPN's public NBA feed directly from your browser and groups games by your local timezone. It refreshes every 20 seconds while games are live and every 60 seconds otherwise.",
  },
  {
    q: "Can I rely on these numbers for official league transactions?",
    a: "No. NBA Tools is an independent fan and analytics project. Salaries and cap room change with every waiver, 10-day contract, and trade, so always treat results as estimates for fan and fantasy analysis.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "en",
      description: `Free ${LEAGUE.season} NBA salary cap, luxury tax, trade and fantasy calculators, plus ${GUIDES.length} CBA guides, 30 team payroll pages and ${PLAYER_COUNT} player profiles.`,
      publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      "@type": "WebApplication",
      name: "NBA Tools",
      url: `${SITE_URL}/`,
      description: `Free browser-based NBA salary cap, luxury tax, trade, fantasy and player comparison tools for the ${LEAGUE.season} season. No account required; inputs stay in your browser.`,
      applicationCategory: "SportsApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: `${SITE_URL}/` },
      sameAs: ["https://github.com/xushoulin/nba-tools"],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/logo-512.png`,
        width: 512,
        height: 512,
      },
      image: `${SITE_URL}/logo-512.png`,
      description:
        "An independent fan-run set of free NBA salary cap, trade and fantasy tools. Not affiliated with the NBA or ESPN.",
      sameAs: ["https://github.com/xushoulin/nba-tools"],
    },
    {
      "@type": "FAQPage",
      citation: [
        {
          "@type": "CreativeWork",
          name: "NBA sets salary cap for 2026-27 season at $164.961 million",
          url: SOURCE_URLS.nbaCapRelease,
          datePublished: "2026-07-01",
        },
        {
          "@type": "CreativeWork",
          name: "NBA Team Payroll — HoopsHype",
          url: SOURCE_URLS.hoopshypeTeams,
        },
        {
          "@type": "CreativeWork",
          name: "NBA — ESPN",
          url: SOURCE_URLS.espnNba,
        },
      ],
      mainEntity: FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-1.5 text-sm font-semibold text-orange-700">
            🏀 Built for NBA fans &amp; fantasy managers
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
            Free NBA salary cap, trade &amp; fantasy tools.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">
            Model {LEAGUE.season} payrolls against the ${LEAGUE.salaryCap}M cap, simulate legal CBA trades across all 30
            franchises, analyze fantasy deals, and read plain-English guides on luxury tax and apron rules — all
            directly in your browser with no signup required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/tools"
              className="rounded-xl bg-court px-7 py-3 font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600"
            >
              Explore all {TOOLS.length} tools →
            </Link>
            <Link
              href="/team-salary-trade-simulator"
              className="rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-ink transition hover:border-court hover:text-court"
            >
              Open trade simulator
            </Link>
          </div>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-3 text-left text-sm sm:grid-cols-2 lg:grid-cols-4">
            {[
              [`${TOOLS.length} interactive tools`, "Cap, tax, trade, fantasy and season calculators"],
              ["30 team payrolls", `Real ${LEAGUE.season} contracts and apron status`],
              [`${PLAYER_COUNT} player pages`, "Career stats, honours and contract context"],
              [`${GUIDES.length} CBA guides`, "Plain-English explainers on cap & trade rules"],
            ].map(([title, detail]) => (
              <li key={title} className="card px-4 py-3">
                <strong className="block text-ink">{title}</strong>
                <span className="mt-1 block text-gray-600">{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Key 2026-27 facts */}
      <section id="tldr" className="border-b border-gray-200 bg-orange-50/50">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h2 className="text-lg font-bold text-ink">{LEAGUE.season} season snapshot</h2>
          <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-gray-700 sm:grid-cols-2 lg:grid-cols-4">
            <li>
              <strong className="text-ink">Cap &amp; tax:</strong> ${LEAGUE.salaryCap}M salary cap and $
              {LEAGUE.luxuryTax}M luxury tax line.
            </li>
            <li>
              <strong className="text-ink">Aprons:</strong> ${LEAGUE.firstApron}M first apron and ${LEAGUE.secondApron}M
              second apron hard-cap triggers.
            </li>
            <li>
              <strong className="text-ink">Full league index:</strong>{" "}
              <Link href="/teams" className="font-medium text-court hover:underline">
                30 teams
              </Link>{" "}
              and{" "}
              <Link href="/players" className="font-medium text-court hover:underline">
                {PLAYER_COUNT} player profiles
              </Link>
              .
            </li>
            <li>
              <strong className="text-ink">Browser-first:</strong> Calculations run locally with no login or stored
              inputs.
            </li>
          </ul>
        </div>
      </section>

      {/* Interactive tools */}
      <section id="tools" className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-ink">NBA calculators &amp; simulators</h2>
            <p className="mt-2 max-w-2xl text-gray-600">
              Every calculator is calibrated to official {LEAGUE.season} CBA thresholds and runs instantly in your
              browser.
            </p>
          </div>
          <Link href="/tools" className="text-sm font-semibold text-court hover:underline">
            View tools directory →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={`/${tool.slug}`}
              className="card group flex flex-col p-6 transition hover:-translate-y-0.5 hover:border-court hover:shadow-lg"
            >
              <div className="mb-3 text-3xl">{tool.icon}</div>
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-orange-600">{tool.category}</div>
              <h3 className="text-lg font-bold text-ink group-hover:text-court">{tool.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{tool.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Guides */}
      <section id="guides" className="border-y border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-ink">CBA, salary cap &amp; analytics guides</h2>
              <p className="mt-2 max-w-2xl text-gray-600">
                Understand the rules behind the numbers — from soft-cap exceptions and progressive luxury tax brackets to
                first/second apron penalties and fantasy scoring formats.
              </p>
            </div>
            <Link
              href="/guides"
              className="rounded-xl bg-ink px-5 py-2.5 font-semibold text-white transition hover:bg-gray-800"
            >
              Read all {GUIDES.length} guides →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="card group flex items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:border-court hover:shadow-lg"
              >
                <span className="text-3xl">{guide.icon}</span>
                <div>
                  <h3 className="font-bold leading-snug text-ink group-hover:text-court">{guide.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{guide.description}</p>
                  <span className="mt-2 inline-block text-xs font-medium text-gray-400">
                    {guide.readingMinutes} min read
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Teams & Thresholds */}
      <section id="teams" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-ink">All 30 NBA team payrolls</h2>
            <p className="mt-2 max-w-2xl text-gray-600">
              Inspect every franchise&apos;s {LEAGUE.season} cap hit, top contracts, remaining contract years, and apron
              status, or jump into the trade simulator to test moves.
            </p>
            <table className="mt-5 w-full max-w-xl border-collapse text-left text-sm">
              <caption className="mb-1 text-xs text-gray-500">
                Official {LEAGUE.season} thresholds, announced July 1, 2026 (NBA).
              </caption>
              <tbody>
                <tr className="border-b border-gray-200">
                  <th scope="row" className="py-1.5 pr-4 font-semibold text-ink">Salary cap</th>
                  <td className="py-1.5 tabular-nums text-gray-700">${LEAGUE.salaryCap}M</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th scope="row" className="py-1.5 pr-4 font-semibold text-ink">Luxury tax</th>
                  <td className="py-1.5 tabular-nums text-gray-700">${LEAGUE.luxuryTax}M</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th scope="row" className="py-1.5 pr-4 font-semibold text-ink">First apron</th>
                  <td className="py-1.5 tabular-nums text-gray-700">${LEAGUE.firstApron}M</td>
                </tr>
                <tr>
                  <th scope="row" className="py-1.5 pr-4 font-semibold text-ink">Second apron</th>
                  <td className="py-1.5 tabular-nums text-gray-700">${LEAGUE.secondApron}M</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/cap-space"
              className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-court hover:text-court"
            >
              Cap space tracker →
            </Link>
            <Link
              href="/salaries"
              className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-court hover:text-court"
            >
              Top 100 salaries →
            </Link>
            <Link
              href="/expiring-contracts"
              className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-court hover:text-court"
            >
              2027 expiring contracts →
            </Link>
            <Link
              href="/teams"
              className="rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Browse all 30 teams →
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-5 gap-3 sm:grid-cols-10">
          {INITIAL_TEAMS.map((team) => (
            <Link
              key={team.id}
              href={`/teams/${team.id}`}
              aria-label={`${team.city} ${team.name} salary cap and roster`}
              title={`${team.city} ${team.name}`}
              className="group flex aspect-square items-center justify-center rounded-xl border border-gray-100 bg-white p-2 transition hover:-translate-y-0.5 hover:border-court hover:shadow"
            >
              <TeamLogo
                abbr={team.abbr}
                size={40}
                label={`${team.city} ${team.name} logo`}
                className="transition duration-200 group-hover:scale-110"
              />
            </Link>
          ))}
        </div>
      </section>

      <TodaysGames />

      <LatestNews />

      {/* Why NBA Tools */}
      <section id="why" className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold text-ink">Why use NBA Tools?</h2>
          <p className="mt-2 max-w-2xl text-gray-600">
            Designed as a fast, transparent alternative to building cap spreadsheets by hand, with cited public
            sources on every page.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {[
              ["⚡", "Instant calculations", "Every tool recalculates live in your browser without page reloads."],
              [
                "🔒",
                "Local inputs",
                "No account required and calculator inputs stay in your browser. See our Privacy Policy for analytics and ads.",
              ],
              ["🆓", "Free & open source", "No paywalls or subscriptions, with verifiable formulas on GitHub."],
            ].map(([icon, title, body]) => (
              <div key={title} className="card p-6">
                <div className="text-3xl">{icon}</div>
                <h3 className="mt-3 font-bold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-gray-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <h2 className="text-2xl font-bold text-ink">Frequently asked questions</h2>
          <div className="mt-6 divide-y divide-gray-200">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="py-5">
                <h3 className="text-base font-bold text-ink">{q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{a}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm leading-relaxed text-gray-600">
            Data sources: player bios, honours, statistics and live scores from{" "}
            <a href="https://www.espn.com/nba/" target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
              ESPN
            </a>
            ; salary snapshots from{" "}
            <a href="https://www.hoopshype.com/salaries/" target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
              HoopsHype
            </a>
            ; cap, tax and apron thresholds from the{" "}
            <a
              href={SOURCE_URLS.nbaCapRelease}
              target="_blank"
              rel="noopener noreferrer"
              className="text-court hover:underline"
            >
              NBA&apos;s official {LEAGUE.season} salary cap release
            </a>{" "}
            ({SOURCE_URLS.nbaCapReleaseDate}). Salary snapshots retrieved November 19, 2026; league figures published
            July 1, 2026.
          </p>
        </div>
      </section>
    </main>
  );
}
