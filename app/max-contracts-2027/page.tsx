import type { Metadata } from "next";
import Link from "next/link";
import PlayerAvatar from "@/components/teams/PlayerAvatar";
import TeamLogo from "@/components/teams/TeamLogo";
import { INITIAL_TEAMS, LEAGUE, SOURCE_URLS } from "@/lib/salary-data";
import { PLAYER_META, PLAYER_PROFILES } from "@/lib/player-profiles";
import { OG_IMAGE, SITE_NAME, SITE_URL, trimDescription } from "@/lib/tools";

const DESCRIPTION = trimDescription(
  `Every NBA max and supermax contract for ${LEAGUE.season}: 25%, 30% and 35% max tiers, annual raises, years remaining and how the salary cap sets the ceiling.`,
  155,
);

export const metadata: Metadata = {
  title: `NBA Max Contracts ${LEAGUE.season} — Supermax & Designated Veteran List`,
  description: DESCRIPTION,
  alternates: { canonical: "/max-contracts-2027" },
  openGraph: {
    title: `NBA Max Contracts ${LEAGUE.season} — Supermax & Designated Veteran List | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/max-contracts-2027",
    images: OG_IMAGE,
  },
};

const TEAM_MAP = new Map(INITIAL_TEAMS.map((t) => [t.id, t]));

export default function MaxContracts2027Page() {
  const sorted = Object.values(PLAYER_PROFILES).sort(
    (a, b) => b.salary - a.salary || a.name.localeCompare(b.name),
  );

  // Approximate max tiers based on Year-1 max percentages of the salary cap.
  // 35% max ~= $57.7M, 30% max ~= $49.5M, 25% max ~= $41.2M.
  // We use thresholds slightly below these to account for older deals signed under smaller caps.
  const pctOfCap = (salary: number) => (salary / LEAGUE.salaryCap) * 100;
  const isMax = (salary: number) => pctOfCap(salary) >= 24;
  const isSuperMax = (salary: number) => pctOfCap(salary) >= 33 && salary >= 52;

  const maxPlayers = sorted.filter((p) => isMax(p.salary));
  const supermax = maxPlayers.filter((p) => isSuperMax(p.salary));
  const thirtyFive = maxPlayers.filter((p) => !isSuperMax(p.salary) && pctOfCap(p.salary) >= 32);
  const thirty = maxPlayers.filter((p) => pctOfCap(p.salary) >= 28 && pctOfCap(p.salary) < 32);
  const twentyFive = maxPlayers.filter((p) => pctOfCap(p.salary) >= 24 && pctOfCap(p.salary) < 28);

  const totalMaxMoney = maxPlayers.reduce((sum, p) => sum + p.salary, 0);

  const faqs = [
    {
      q: `What is the NBA max contract for ${LEAGUE.season}?`,
      a: `For ${LEAGUE.season}, a 25% max starts around $${(LEAGUE.salaryCap * 0.25).toFixed(1)}M, a 30% max around $${(
        LEAGUE.salaryCap * 0.3
      ).toFixed(1)}M, and a 35% max around $${(LEAGUE.salaryCap * 0.35).toFixed(
        1,
      )}M. These are first-year figures; contracts rise by up to 8% annually for players with Bird rights.`,
    },
    {
      q: "How many NBA players are on max contracts?",
      a: `This snapshot shows ${maxPlayers.length} players earning max or near-max money in ${LEAGUE.season}, combining for $${totalMaxMoney.toFixed(
        1,
      )}M in salary.`,
    },
    {
      q: "What is the difference between a max and a supermax?",
      a: "A standard max tops out at 35% of the salary cap. The Designated Veteran Player Extension — commonly called the supermax — lets a team offer a player with 7-9 years of service a contract starting at 35% of the cap with 8% annual raises and an extra fifth year, even if the player's current deal has time left.",
    },
    {
      q: "Who qualifies for a 35% max contract?",
      a: "A player needs 10 or more years of NBA service to sign a contract starting at 35% of the cap as a free agent. The 30% tier requires 7-9 years, and the 25% tier covers players with 0-6 years of experience.",
    },
  ];

  const pageUrl = `${SITE_URL}/max-contracts-2027`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `NBA Max Contracts ${LEAGUE.season}`,
        url: pageUrl,
        description: DESCRIPTION,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: maxPlayers.length,
          itemListElement: maxPlayers.slice(0, 20).map((p, idx) => ({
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
          { "@type": "ListItem", position: 2, name: "Max Contracts 2027", item: pageUrl },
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
        <span className="text-gray-700">Max Contracts 2027</span>
      </nav>

      <header className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          💰 {maxPlayers.length} max players · ${totalMaxMoney.toFixed(1)}M combined
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          NBA max contracts {LEAGUE.season}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          Every player earning a 25%, 30% or 35% max salary in {LEAGUE.season}, plus the supermax contracts signed under
          the designated veteran rule. See how each deal compares to the $${LEAGUE.salaryCap}M salary cap and how many
          years remain.
        </p>
      </header>

      {/* Tier cards */}
      <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["35% max / Supermax", `${supermax.length + thirtyFive.length}`, "10+ years of service"],
          ["30% max", `${thirty.length}`, "7-9 years of service"],
          ["25% max", `${twentyFive.length}`, "0-6 years of service"],
          ["Total max money", `$${totalMaxMoney.toFixed(1)}M`, "Across all tiers"],
        ].map(([label, value, sub]) => (
          <div key={label} className="card p-4">
            <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400">{label}</div>
            <div className="mt-1 text-xl font-extrabold tabular-nums text-ink">{value}</div>
            <div className="mt-0.5 truncate text-xs text-gray-500">{sub}</div>
          </div>
        ))}
      </section>

      {/* Full max table */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-ink">All max-contract players</h2>
            <p className="mt-1 text-sm text-gray-500">
              Tier assignment is an estimate based on 2026-27 salary as a share of the cap.
            </p>
          </div>
          <Link href="/salaries" className="btn-ghost text-xs">
            Top 100 salaries →
          </Link>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-3 py-3 font-semibold">Player</th>
                  <th className="px-3 py-3 font-semibold">Team</th>
                  <th className="px-3 py-3 font-semibold">Pos</th>
                  <th className="px-3 py-3 text-right font-semibold">2026-27 Salary</th>
                  <th className="px-3 py-3 text-right font-semibold">% of Cap</th>
                  <th className="px-4 py-3 text-right font-semibold">Years</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {maxPlayers.map((player, idx) => {
                  const team = TEAM_MAP.get(player.team);
                  const capPct = pctOfCap(player.salary);
                  const tier = isSuperMax(player.salary)
                    ? "Supermax"
                    : capPct >= 32
                      ? "35% max"
                      : capPct >= 28
                        ? "30% max"
                        : "25% max";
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
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{capPct.toFixed(1)}%</td>
                      <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">
                        <span className="rounded bg-orange-50 px-2 py-0.5 text-xs font-semibold text-orange-700">
                          {tier}
                        </span>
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
        <h2 className="text-xl font-bold text-ink">How max tiers work in the 2026-27 CBA</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-600">
          <p>
            The Collective Bargaining Agreement caps individual contracts at a percentage of the salary cap based on years
            of service: 25% for players with 0-6 years, 30% for 7-9 years, and 35% for 10 or more. A team with a player&apos;s
            Bird rights can offer 8% annual raises and a fifth year; other teams are limited to 5% raises and four years.
          </p>
          <p>
            The supermax — the Designated Veteran Player Extension — lets a team lock up a star with 7-9 years of service
            before he reaches free agency. It starts at 35% of the cap and can run five years, making it the richest
            individual deal allowed.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
            <Link href="/guides/nba-max-contract-supermax-rules" className="text-court hover:underline">
              Max &amp; supermax rules guide →
            </Link>
            <Link href="/salary-cap-calculator" className="text-court hover:underline">
              Salary cap calculator →
            </Link>
            <Link href="/free-agents-2027" className="text-court hover:underline">
              2027 free agents →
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
        (retrieved {PLAYER_META.retrieved}); cap thresholds from the{" "}
        <a href={SOURCE_URLS.nbaCapRelease} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          NBA&apos;s official {LEAGUE.season} release
        </a>
        . Max-tier labels are estimates based on salary-cap share; actual contract structures may differ.
      </p>
    </main>
  );
}
