import type { Metadata } from "next";
import Link from "next/link";
import PlayerAvatar from "@/components/teams/PlayerAvatar";
import TeamLogo from "@/components/teams/TeamLogo";
import { INITIAL_TEAMS, LEAGUE, SOURCE_URLS } from "@/lib/salary-data";
import { PLAYER_META, PLAYER_PROFILES, ageAtSnapshot } from "@/lib/player-profiles";
import { OG_IMAGE, SITE_NAME, SITE_URL, trimDescription } from "@/lib/tools";

const DESCRIPTION = trimDescription(
  `NBA free agents 2027: complete list of expiring contracts, 2026-27 cap hits, team totals, Bird-rights context and trade deadline chips heading into July free agency.`,
  155,
);

export const metadata: Metadata = {
  title: `NBA Free Agents 2027 — Full List of Expiring Contracts`,
  description: DESCRIPTION,
  alternates: { canonical: "/expiring-contracts" },
  openGraph: {
    title: `NBA Free Agents 2027 — Full List of Expiring Contracts`,
    description: DESCRIPTION,
    url: "/expiring-contracts",
    images: OG_IMAGE,
  },
};

const TEAM_MAP = new Map(INITIAL_TEAMS.map((t) => [t.id, t]));

export default function ExpiringContractsPage() {
  const expiring = Object.values(PLAYER_PROFILES)
    .filter((p) => p.years === 1)
    .sort((a, b) => b.salary - a.salary || a.name.localeCompare(b.name));

  const totalExpiringMoney = expiring.reduce((sum, p) => sum + p.salary, 0);

  const byTeamMap = new Map<string, { count: number; total: number }>();
  for (const p of expiring) {
    const entry = byTeamMap.get(p.team) ?? { count: 0, total: 0 };
    entry.count += 1;
    entry.total += p.salary;
    byTeamMap.set(p.team, entry);
  }
  const topExpiringTeams = [...byTeamMap.entries()]
    .map(([teamId, info]) => ({ team: TEAM_MAP.get(teamId)!, ...info }))
    .filter((x) => Boolean(x.team))
    .sort((a, b) => b.total - a.total)
    .slice(0, 6);

  const faqs = [
    {
      q: "Why are expiring NBA contracts valuable at the trade deadline?",
      a: "A team looking to shed multi-year salary and duck below the luxury tax or second apron can trade long-term money for an expiring contract whose cap hit comes off the books after the 2026-27 season.",
    },
    {
      q: "How many expiring contracts are tracked here?",
      a: `This snapshot lists ${expiring.length} contracts with 1 remaining season (${LEAGUE.season}), totaling $${totalExpiringMoney.toFixed(1)}M in expiring salary across the NBA.`,
    },
    {
      q: "Do expiring contracts automatically create cap space in summer 2027?",
      a: "Not automatically. Even after a contract expires, the player leaves a free-agent cap hold on his team's books until he signs elsewhere, re-signs, or his team formally renounces his Bird rights.",
    },
    {
      q: "Do player or team options affect expiring status?",
      a: "In this dataset, remaining years include option seasons. Players with 1 year left are entering their final scheduled season before free agency or an extension.",
    },
  ];

  const pageUrl = `${SITE_URL}/expiring-contracts`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "2027 NBA Expiring Contracts & Potential Free Agents",
        url: pageUrl,
        description: DESCRIPTION,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: expiring.length,
          itemListElement: expiring.slice(0, 25).map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: `${p.name} ($${p.salary.toFixed(2)}M expiring)`,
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
          { "@type": "ListItem", position: 3, name: "2027 Expiring Contracts", item: pageUrl },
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
        <span className="text-gray-700">2027 Expiring Contracts</span>
      </nav>

      <header className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          📅 2027 Free Agency &amp; Trade Chips · {expiring.length} Contracts
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          2027 NBA expiring contracts &amp; potential free agents
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          Every listed NBA player in the final season of his contract (${totalExpiringMoney.toFixed(1)}M combined across{" "}
          {expiring.length} deals). Front offices use these contracts both as deadline salary-matching chips and to open
          2027 cap space.
        </p>
      </header>

      {/* Teams with most expiring salary */}
      <section className="mt-8">
        <h2 className="text-lg font-bold text-ink">Teams with the most expiring salary</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topExpiringTeams.map(({ team, count, total }) => (
            <Link
              key={team.id}
              href={`/teams/${team.id}`}
              className="card flex items-center justify-between gap-3 p-4 transition hover:border-court hover:shadow"
            >
              <div className="flex min-w-0 items-center gap-3">
                <TeamLogo abbr={team.abbr} size={34} />
                <div className="min-w-0">
                  <div className="truncate font-bold text-ink">
                    {team.city} {team.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    {count} expiring {count === 1 ? "deal" : "deals"}
                  </div>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-base font-extrabold tabular-nums text-ink">${total.toFixed(1)}M</div>
                <div className="text-[11px] text-gray-400">expiring</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Full expiring table */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-ink">All {expiring.length} expiring contracts</h2>
            <p className="mt-1 text-sm text-gray-500">Sorted by {LEAGUE.season} cap hit.</p>
          </div>
          <Link href="/trade-proposal-generator" className="btn-ghost text-xs">
            Generate payroll-relief trades →
          </Link>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-3 py-3 font-semibold">Player</th>
                  <th className="px-3 py-3 font-semibold">Team</th>
                  <th className="px-3 py-3 font-semibold">Pos</th>
                  <th className="px-3 py-3 text-right font-semibold">Age</th>
                  <th className="px-3 py-3 text-right font-semibold">{LEAGUE.season} Salary</th>
                  <th className="px-3 py-3 text-right font-semibold">% of Cap</th>
                  <th className="px-4 py-3 text-right font-semibold">Career PPG</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {expiring.map((player, idx) => {
                  const team = TEAM_MAP.get(player.team);
                  const age = ageAtSnapshot(player.born);
                  const capPct = (player.salary / LEAGUE.salaryCap) * 100;
                  const ppg = player.career?.[2] ?? null;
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
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{age ?? "—"}</td>
                      <td className="px-3 py-2.5 text-right font-bold tabular-nums text-ink">
                        ${player.salary.toFixed(2)}M
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">
                        {capPct.toFixed(1)}%
                      </td>
                      <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">
                        {ppg !== null ? ppg.toFixed(1) : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Context */}
      <section className="mt-10 card p-6">
        <h2 className="text-xl font-bold text-ink">How expiring contracts work at the deadline &amp; in July</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-600">
          <p>
            Under second-apron restrictions, contenders above $221.686M cannot aggregate contracts, making mid-sized
            expiring deals ($10M–$25M) on cap-flexible teams prime trade targets for clubs trying to step back under the
            tax line or first apron before the end of the league year.
          </p>
          <p>
            Once the season ends, each expiring player carries a Bird-rights cap hold into July free agency. Franchises
            trying to create cap room below ${LEAGUE.salaryCap}M must either re-sign the player or renounce his hold.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
            <Link href="/guides/nba-trade-deadline-2027-guide" className="text-court hover:underline">
              2027 trade deadline rules →
            </Link>
            <Link href="/guides/nba-free-agency-bird-rights" className="text-court hover:underline">
              How Bird rights &amp; cap holds work →
            </Link>
            <Link href="/salaries" className="text-court hover:underline">
              Top 100 NBA salaries →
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
        Sources: contract years and salaries from{" "}
        <a href={SOURCE_URLS.hoopshypeSalaries} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          HoopsHype
        </a>{" "}
        (retrieved {PLAYER_META.retrieved}); bios from{" "}
        <a href={SOURCE_URLS.espnNba} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          ESPN
        </a>
        .
      </p>
    </main>
  );
}
