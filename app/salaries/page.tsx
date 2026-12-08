import type { Metadata } from "next";
import Link from "next/link";
import PlayerAvatar from "@/components/teams/PlayerAvatar";
import TeamLogo from "@/components/teams/TeamLogo";
import { INITIAL_TEAMS, LEAGUE, SOURCE_URLS } from "@/lib/salary-data";
import { PLAYER_COUNT, PLAYER_META, PLAYER_PROFILES } from "@/lib/player-profiles";
import { OG_IMAGE, SITE_NAME, SITE_URL, trimDescription } from "@/lib/tools";

const DESCRIPTION = trimDescription(
  `NBA player salaries for ${LEAGUE.season}: top 100 highest-paid players, share of the $${LEAGUE.salaryCap}M salary cap, years remaining, max contracts and team payroll context.`,
  155,
);

export const metadata: Metadata = {
  title: `NBA Player Salaries ${LEAGUE.season} — Top 100 Highest Paid`,
  description: DESCRIPTION,
  alternates: { canonical: "/salaries" },
  openGraph: {
    title: `NBA Player Salaries ${LEAGUE.season} — Top 100 Highest Paid`,
    description: DESCRIPTION,
    url: "/salaries",
    images: OG_IMAGE,
  },
};

const TEAM_MAP = new Map(INITIAL_TEAMS.map((t) => [t.id, t]));

export default function SalariesPage() {
  const allSorted = Object.values(PLAYER_PROFILES).sort(
    (a, b) => b.salary - a.salary || a.name.localeCompare(b.name),
  );
  const top100 = allSorted.slice(0, 100);
  const over50M = allSorted.filter((p) => p.salary >= 50).length;
  const over40M = allSorted.filter((p) => p.salary >= 40).length;
  const mid = Math.floor(allSorted.length / 2);
  const medianSalary =
    allSorted.length % 2 === 1
      ? allSorted[mid].salary
      : (allSorted[mid - 1].salary + allSorted[mid].salary) / 2;

  const topGuard = allSorted.find((p) => p.pos.includes("G"));
  const topForward = allSorted.find((p) => p.pos.includes("F") && !p.pos.includes("G"));
  const topCenter = allSorted.find((p) => p.pos.startsWith("C"));

  const faqs = [
    {
      q: "Who is the highest-paid NBA player in 2026-27?",
      a: `${allSorted[0].name} leads the ${LEAGUE.season} salary table at $${allSorted[0].salary.toFixed(2)}M (${(
        (allSorted[0].salary / LEAGUE.salaryCap) *
        100
      ).toFixed(1)}% of the $${LEAGUE.salaryCap}M salary cap), followed by ${allSorted[1].name} ($${allSorted[1].salary.toFixed(
        2,
      )}M) and ${allSorted[2].name} ($${allSorted[2].salary.toFixed(2)}M).`,
    },
    {
      q: "How many NBA players earn $50M or more in 2026-27?",
      a: `In this ${LEAGUE.season} snapshot of ${PLAYER_COUNT} listed contracts, ${over50M} players earn at least $50.0M and ${over40M} earn $40.0M or more.`,
    },
    {
      q: "Why can some veterans earn more than 35% of the current salary cap?",
      a: "Because a max contract's cap percentage (25%, 30%, or 35%) only sets Year 1 when the deal begins, while subsequent seasons grow by 8% annual Bird-rights raises — or a player previously signed a supermax before a slower cap-growth year.",
    },
    {
      q: "Where do these 2026-27 NBA player salaries come from?",
      a: `Player salary figures come from HoopsHype (retrieved ${PLAYER_META.retrieved}), paired with the NBA's official ${LEAGUE.season} $${LEAGUE.salaryCap}M cap release of July 1, 2026.`,
    },
  ];

  const pageUrl = `${SITE_URL}/salaries`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "2026-27 Highest-Paid NBA Players",
        url: pageUrl,
        description: DESCRIPTION,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: top100.length,
          itemListElement: top100.slice(0, 25).map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: `${p.name} ($${p.salary.toFixed(2)}M)`,
            url: `${SITE_URL}/players/${p.slug}`,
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
          { "@type": "ListItem", position: 2, name: "Players", item: `${SITE_URL}/players` },
          { "@type": "ListItem", position: 3, name: "Top Salaries", item: pageUrl },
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
        <Link href="/players" className="hover:text-court">Players</Link>
        <span aria-hidden>/</span>
        <span className="text-gray-700">2026-27 Top Salaries</span>
      </nav>

      <header className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          💵 {LEAGUE.season} Salary Rankings · Top 100 Contracts
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          2026-27 highest-paid NBA players
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          The Top 100 NBA salaries for {LEAGUE.season}, measured against the ${LEAGUE.salaryCap}M salary cap and $
          {LEAGUE.secondApron}M second apron. Click any player for full career stats and contract comparables, or jump
          to{" "}
          <Link href="/cap-space" className="font-semibold text-court hover:underline">
            team cap space rankings
          </Link>{" "}
          and{" "}
          <Link href="/expiring-contracts" className="font-semibold text-court hover:underline">
            2027 expiring contracts
          </Link>
          .
        </p>
      </header>

      {/* Summary tiles */}
      <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["$50M+ club", `${over50M} players`, `>= 30.3% of cap`],
          ["$40M+ club", `${over40M} players`, `>= 24.2% of cap`],
          ["Dataset median", `$${medianSalary.toFixed(2)}M`, `Across ${PLAYER_COUNT} contracts`],
          [
            "Top earner",
            `$${allSorted[0].salary.toFixed(2)}M`,
            allSorted[0].name,
          ],
        ].map(([label, value, sub]) => (
          <div key={label} className="card p-4">
            <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400">{label}</div>
            <div className="mt-1 text-xl font-extrabold tabular-nums text-ink">{value}</div>
            <div className="mt-0.5 truncate text-xs text-gray-500">{sub}</div>
          </div>
        ))}
      </section>

      {/* Top 100 table */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-ink">Top 100 contracts ({LEAGUE.season})</h2>
            <p className="mt-1 text-sm text-gray-500">
              Positional leaders: Guard {topGuard?.name} (${topGuard?.salary.toFixed(2)}M), Forward{" "}
              {topForward?.name} (${topForward?.salary.toFixed(2)}M), Center {topCenter?.name} ($
              {topCenter?.salary.toFixed(2)}M).
            </p>
          </div>
          <Link href="/salary-cap-calculator" className="btn-ghost text-xs">
            Open salary cap calculator →
          </Link>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-3 py-3 font-semibold">Player</th>
                  <th className="px-3 py-3 font-semibold">Team</th>
                  <th className="px-3 py-3 font-semibold">Pos</th>
                  <th className="px-3 py-3 text-right font-semibold">{LEAGUE.season} Salary</th>
                  <th className="px-3 py-3 text-right font-semibold">% of Cap</th>
                  <th className="px-3 py-3 text-right font-semibold">Years</th>
                  <th className="px-4 py-3 text-right font-semibold">Est. Remaining</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {top100.map((player, idx) => {
                  const team = TEAM_MAP.get(player.team);
                  const capPct = (player.salary / LEAGUE.salaryCap) * 100;
                  return (
                    <tr key={player.slug} className="transition hover:bg-orange-50/40">
                      <td className="px-4 py-2.5 font-semibold tabular-nums text-gray-400">{idx + 1}</td>
                      <td className="px-3 py-2.5">
                        <Link
                          href={`/players/${player.slug}`}
                          className="flex items-center gap-2.5 font-semibold text-ink hover:text-court"
                        >
                          <PlayerAvatar
                            name={player.name}
                            teamAbbr={team?.abbr ?? player.team.toUpperCase()}
                            size={28}
                            espnId={player.id}
                          />
                          <span>{player.name}</span>
                        </Link>
                      </td>
                      <td className="px-3 py-2.5">
                        {team ? (
                          <Link
                            href={`/teams/${team.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-court"
                          >
                            <TeamLogo abbr={team.abbr} size={20} />
                            <span>{team.abbr}</span>
                          </Link>
                        ) : (
                          player.team.toUpperCase()
                        )}
                      </td>
                      <td className="px-3 py-2.5">
                        <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-600">
                          {player.pos}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-right font-bold tabular-nums text-ink">
                        ${player.salary.toFixed(2)}M
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">
                        {capPct.toFixed(1)}%
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{player.years}</td>
                      <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">
                        ${(player.salary * player.years).toFixed(1)}M
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Editorial analysis */}
      <section className="mt-10 card p-6">
        <h2 className="text-xl font-bold text-ink">Why max tiers drive {LEAGUE.season} roster construction</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-600">
          <p>
            With the {LEAGUE.season} salary cap at ${LEAGUE.salaryCap}M and the second apron at ${LEAGUE.secondApron}M,
            carrying two contracts in the $50M+ range consumes over half of a franchise&apos;s entire apron ceiling.
            Once two stars occupy 65% to 70% of the cap, teams rely heavily on rookie-scale deals, minimum veterans, and
            careful timing under Bird rights to stay clear of the apron freezes.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
            <Link href="/guides/nba-max-contract-supermax-rules" className="text-court hover:underline">
              Read max &amp; supermax rules →
            </Link>
            <Link href="/cap-space" className="text-court hover:underline">
              Compare all 30 team payrolls →
            </Link>
            <Link href="/expiring-contracts" className="text-court hover:underline">
              Browse 2027 expiring contracts →
            </Link>
            <Link href="/free-agents-2027" className="text-court hover:underline">
              2027 NBA free agents →
            </Link>
            <Link href="/point-guards-by-salary" className="text-court hover:underline">
              Point guard salaries →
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
        Sources: salaries from{" "}
        <a href={SOURCE_URLS.hoopshypeSalaries} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          HoopsHype
        </a>{" "}
        (retrieved {PLAYER_META.retrieved}); league thresholds from the{" "}
        <a href={SOURCE_URLS.nbaCapRelease} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          NBA&apos;s official {LEAGUE.season} release
        </a>
        .
      </p>
    </main>
  );
}
