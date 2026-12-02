import type { Metadata } from "next";
import Link from "next/link";
import TeamLogo from "@/components/teams/TeamLogo";
import {
  DATA_META,
  INITIAL_TEAMS,
  LEAGUE,
  SOURCE_URLS,
  STATUS_COLOR,
  STATUS_LABEL,
  type ApronStatus,
} from "@/lib/salary-data";
import { teamSummary } from "@/lib/team-view";
import { OG_IMAGE, SITE_NAME, SITE_URL, trimDescription } from "@/lib/tools";

const PAGE_DESCRIPTION = trimDescription(
  `Compare all 30 NBA teams by ${LEAGUE.season} payroll, cap space, luxury tax exposure, and first/second apron status against the $${LEAGUE.salaryCap}M cap.`,
  155,
);

export const metadata: Metadata = {
  title: "2026-27 NBA Cap Space, Luxury Tax & Apron Tracker — All 30 Teams",
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/cap-space" },
  openGraph: {
    title: "2026-27 NBA Cap Space, Luxury Tax & Apron Tracker — All 30 Teams",
    description: PAGE_DESCRIPTION,
    url: "/cap-space",
    images: OG_IMAGE,
  },
};

function signedMoney(delta: number): string {
  if (Math.abs(delta) < 0.05) return "$0.0M";
  return `${delta > 0 ? "+" : "−"}$${Math.abs(delta).toFixed(1)}M`;
}

export default function CapSpaceTrackerPage() {
  const rows = [...INITIAL_TEAMS]
    .map((team) => {
      const summary = teamSummary(team);
      const topPlayer = [...team.players].sort((a, b) => b.salary - a.salary)[0] ?? null;
      return {
        team,
        summary,
        topPlayer,
        secondApronDelta: summary.official - LEAGUE.secondApron,
      };
    })
    .sort((a, b) => b.summary.official - a.summary.official);

  const countByStatus = (status: ApronStatus) =>
    rows.filter((r) => r.summary.status === status).length;

  const secondApronCount = countByStatus("second_apron");
  const firstApronCount = countByStatus("first_apron");
  const taxpayerCount = countByStatus("taxpayer");
  const overCapCount = countByStatus("over_cap");
  const underCapCount = countByStatus("under_cap");

  const totalLeagueCapHit = rows.reduce((sum, r) => sum + r.summary.official, 0);
  const avgCapHit = totalLeagueCapHit / rows.length;
  const highest = rows[0];
  const lowest = rows[rows.length - 1];
  const underCapTeams = rows.filter((r) => r.summary.status === "under_cap");
  const restrictedTeams = secondApronCount + firstApronCount;

  const faqs = [
    {
      q: "Which NBA teams have cap space in 2026-27?",
      a: `Based on the November 19, 2026 payroll snapshot against the $${LEAGUE.salaryCap}M salary cap, ${underCapCount} ${
        underCapCount === 1 ? "franchise sits" : "franchises sit"
      } below the cap line${
        underCapTeams.length > 0
          ? `, led by the ${lowest.team.city} ${lowest.team.name} ($${lowest.summary.official.toFixed(1)}M cap hit, $${Math.abs(
              lowest.summary.capDelta,
            ).toFixed(1)}M under the cap)`
          : ""
      }. Remember that cap holds and incomplete roster charges reduce usable free-agency room.`,
    },
    {
      q: "How many teams are above the 2026-27 second apron?",
      a: `${secondApronCount} NBA ${
        secondApronCount === 1 ? "team exceeds" : "teams exceed"
      } the $${LEAGUE.secondApron}M second apron in this snapshot, while ${firstApronCount} more sit between the $${LEAGUE.firstApron}M first apron and the second apron — meaning ${restrictedTeams} teams face apron trade and buyout restrictions.`,
    },
    {
      q: "What is the difference between the luxury tax line and the aprons?",
      a: `The $${LEAGUE.luxuryTax}M luxury tax line triggers progressive financial penalties paid to non-taxpaying teams and the league. The $${LEAGUE.firstApron}M first apron and $${LEAGUE.secondApron}M second apron trigger basketball restrictions: 100% salary matching, buyout signing bans, and no salary aggregation or cash in trades above the second apron.`,
    },
    {
      q: "Where do these payroll figures come from?",
      a: `Official ${LEAGUE.season} cap, tax, and apron lines come from the NBA's July 1, 2026 announcement. Team cap hits and player salaries are point-in-time snapshots retrieved from HoopsHype on November 19, 2026.`,
    },
  ];

  const pageUrl = `${SITE_URL}/cap-space`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "2026-27 NBA Cap Space, Luxury Tax & Apron Tracker",
        url: pageUrl,
        description: PAGE_DESCRIPTION,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: rows.length,
          itemListElement: rows.map((row, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: `${row.team.city} ${row.team.name} ($${row.summary.official.toFixed(1)}M)`,
            url: `${SITE_URL}/teams/${row.team.id}`,
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Teams", item: `${SITE_URL}/teams` },
          { "@type": "ListItem", position: 3, name: "Cap Space Tracker", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-court">Home</Link>
        <span aria-hidden>/</span>
        <Link href="/teams" className="hover:text-court">Teams</Link>
        <span aria-hidden>/</span>
        <span className="text-gray-700">Cap Space Tracker</span>
      </nav>

      {/* Header */}
      <header className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          💰 {LEAGUE.season} League Payroll Comparison · 30 Franchises
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          2026-27 NBA cap space, luxury tax &amp; apron tracker
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          Every NBA franchise ranked by official {LEAGUE.season} team cap hit against the ${LEAGUE.salaryCap}M salary cap,
          ${LEAGUE.luxuryTax}M luxury tax line, ${LEAGUE.firstApron}M first apron, and ${LEAGUE.secondApron}M second
          apron. Click any team to inspect its full contract sheet or open a trade simulator.
        </p>
      </header>

      {/* Tier summary */}
      <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          ["2nd Apron", `${secondApronCount} teams`, `>= $${LEAGUE.secondApron}M`, "bg-red-50 text-red-700"],
          ["1st Apron", `${firstApronCount} teams`, `>= $${LEAGUE.firstApron}M`, "bg-orange-50 text-orange-700"],
          ["Taxpayer", `${taxpayerCount} teams`, `>= $${LEAGUE.luxuryTax}M`, "bg-amber-50 text-amber-700"],
          ["Over Cap", `${overCapCount} teams`, `>= $${LEAGUE.salaryCap}M`, "bg-blue-50 text-blue-700"],
          ["Under Cap", `${underCapCount} teams`, `< $${LEAGUE.salaryCap}M`, "bg-emerald-50 text-emerald-700"],
          ["League Avg", `$${avgCapHit.toFixed(1)}M`, "Across 30 teams", "bg-gray-50 text-ink"],
        ].map(([label, value, note, tone]) => (
          <div key={label} className={`rounded-xl border border-gray-200/60 px-4 py-3 ${tone}`}>
            <div className="text-[11px] font-bold uppercase tracking-wide opacity-80">{label}</div>
            <div className="mt-0.5 text-xl font-extrabold tabular-nums">{value}</div>
            <div className="mt-0.5 text-[11px] opacity-75">{note}</div>
          </div>
        ))}
      </section>

      {/* Ranked table */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-ink">All 30 NBA teams ranked by payroll</h2>
            <p className="mt-1 text-sm text-gray-500">
              Negative numbers under &ldquo;vs Cap&rdquo; indicate room below the ${LEAGUE.salaryCap}M salary cap.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/team-salary-trade-simulator" className="btn-primary text-xs">
              Simulate a trade →
            </Link>
            <Link href="/luxury-tax-calculator" className="btn-ghost text-xs">
              Luxury tax calculator
            </Link>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-3 py-3 font-semibold">Team</th>
                  <th className="px-3 py-3 font-semibold">CBA Tier</th>
                  <th className="px-3 py-3 text-right font-semibold">Cap Hit</th>
                  <th className="px-3 py-3 text-right font-semibold">vs Cap</th>
                  <th className="px-3 py-3 text-right font-semibold">vs Tax</th>
                  <th className="px-3 py-3 text-right font-semibold">vs 2nd Apron</th>
                  <th className="px-4 py-3 font-semibold">Top Contract</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map(({ team, summary, topPlayer, secondApronDelta }, index) => (
                  <tr key={team.id} className="transition hover:bg-orange-50/40">
                    <td className="px-4 py-3 font-semibold tabular-nums text-gray-400">{index + 1}</td>
                    <td className="px-3 py-3">
                      <Link
                        href={`/teams/${team.id}`}
                        className="flex items-center gap-2.5 font-semibold text-ink hover:text-court"
                      >
                        <TeamLogo abbr={team.abbr} size={26} />
                        <span>
                          {team.city} {team.name}
                        </span>
                      </Link>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold ${STATUS_COLOR[summary.status]}`}
                      >
                        {STATUS_LABEL[summary.status]}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right font-bold tabular-nums text-ink">
                      ${summary.official.toFixed(1)}M
                    </td>
                    <td
                      className={`px-3 py-3 text-right font-semibold tabular-nums ${
                        summary.capDelta <= 0 ? "text-emerald-600" : "text-gray-700"
                      }`}
                    >
                      {signedMoney(summary.capDelta)}
                    </td>
                    <td
                      className={`px-3 py-3 text-right font-semibold tabular-nums ${
                        summary.taxDelta > 0 ? "text-amber-700" : "text-emerald-600"
                      }`}
                    >
                      {signedMoney(summary.taxDelta)}
                    </td>
                    <td
                      className={`px-3 py-3 text-right font-semibold tabular-nums ${
                        secondApronDelta > 0 ? "text-rose-600" : "text-gray-500"
                      }`}
                    >
                      {signedMoney(secondApronDelta)}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">
                      {topPlayer ? `${topPlayer.name} ($${topPlayer.salary.toFixed(1)}M)` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Analytical breakdown */}
      <section className="mt-10 card p-6">
        <h2 className="text-xl font-bold text-ink">Reading the {LEAGUE.season} NBA spending landscape</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-600">
          <p>
            Across all 30 franchises, combined {LEAGUE.season} team cap hits total{" "}
            <strong className="text-ink">${totalLeagueCapHit.toFixed(1)}M</strong>, averaging{" "}
            <strong className="text-ink">${avgCapHit.toFixed(1)}M</strong> per roster — roughly $
            {(avgCapHit - LEAGUE.salaryCap).toFixed(1)}M above the soft ${LEAGUE.salaryCap}M salary cap. The{" "}
            <Link href={`/teams/${highest.team.id}`} className="font-semibold text-court hover:underline">
              {highest.team.city} {highest.team.name}
            </Link>{" "}
            lead the league at ${highest.summary.official.toFixed(1)}M, while the{" "}
            <Link href={`/teams/${lowest.team.id}`} className="font-semibold text-court hover:underline">
              {lowest.team.city} {lowest.team.name}
            </Link>{" "}
            carry the lowest payroll at ${lowest.summary.official.toFixed(1)}M.
          </p>
          <p>
            Only {underCapCount} {underCapCount === 1 ? "team sits" : "teams sit"} under the ${LEAGUE.salaryCap}M cap,
            making pure cap-space absorption scarce around the league. Meanwhile, {restrictedTeams} teams operate above
            the ${LEAGUE.firstApron}M first apron (including {secondApronCount} above the ${LEAGUE.secondApron}M second
            apron), locking them out of standard 125% trade cushions, buyout signings for high-paid waived veterans,
            and multi-contract salary aggregation.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
            <Link href="/salaries" className="text-court hover:underline">
              Top 100 highest-paid players →
            </Link>
            <Link href="/expiring-contracts" className="text-court hover:underline">
              2027 expiring contracts →
            </Link>
            <Link href="/trade-proposal-generator" className="text-court hover:underline">
              Find legal trade packages →
            </Link>
            <Link href="/guides/nba-apron-rules-explained" className="text-court hover:underline">
              Read 1st &amp; 2nd apron rules →
            </Link>
            <Link href="/guides/nba-trade-deadline-2027-guide" className="text-court hover:underline">
              2027 trade deadline guide →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-ink">Frequently asked questions</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="card group p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-ink">
                {faq.q}
                <span className="text-gray-400 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="mt-8 text-xs leading-relaxed text-gray-500">
        Sources: official {LEAGUE.season} cap, tax and apron lines from the{" "}
        <a
          href={SOURCE_URLS.nbaCapRelease}
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          NBA release
        </a>{" "}
        (July 1, 2026); team cap hits and contracts from{" "}
        <a
          href={DATA_META.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          HoopsHype
        </a>{" "}
        (retrieved {DATA_META.retrieved}). Figures are snapshots for analysis and estimation.
      </p>
    </main>
  );
}
