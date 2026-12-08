import type { Metadata } from "next";
import Link from "next/link";
import PlayerAvatar from "@/components/teams/PlayerAvatar";
import TeamLogo from "@/components/teams/TeamLogo";
import { INITIAL_TEAMS, LEAGUE, SOURCE_URLS } from "@/lib/salary-data";
import { PLAYER_META, PLAYER_PROFILES, ageAtSnapshot } from "@/lib/player-profiles";
import { OG_IMAGE, SITE_NAME, SITE_URL, trimDescription } from "@/lib/tools";

const DESCRIPTION = trimDescription(
  `2027 NBA free agency tracker: every player entering free agency, projected team cap space, top targets, Bird-rights context and the 2026-27 salary landscape.`,
  155,
);

export const metadata: Metadata = {
  title: "NBA Free Agents 2027 — Complete List & Market Outlook",
  description: DESCRIPTION,
  alternates: { canonical: "/free-agents-2027" },
  openGraph: {
    title: `NBA Free Agents 2027 — Complete List & Market Outlook | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/free-agents-2027",
    images: OG_IMAGE,
  },
};

const TEAM_MAP = new Map(INITIAL_TEAMS.map((t) => [t.id, t]));

export default function FreeAgents2027Page() {
  const freeAgents = Object.values(PLAYER_PROFILES)
    .filter((p) => p.years === 1)
    .sort((a, b) => b.salary - a.salary || a.name.localeCompare(b.name));

  const totalMoney = freeAgents.reduce((sum, p) => sum + p.salary, 0);
  const top20 = freeAgents.slice(0, 20);

  // Teams projected to have cap room: under the cap and with expiring salary
  const teamCapRoom = INITIAL_TEAMS.map((team) => {
    const teamExpiring = freeAgents
      .filter((p) => p.team === team.id)
      .reduce((sum, p) => sum + p.salary, 0);
    const capSpace = Math.max(0, LEAGUE.salaryCap - team.officialCapHit);
    return { team, capSpace, teamExpiring };
  }).sort((a, b) => b.capSpace - a.capSpace);

  const faqs = [
    {
      q: "When does 2027 NBA free agency start?",
      a: `NBA free agency for the 2027-28 season begins in late June 2027, with the moratorium period running through early July. Contracts can typically be signed starting July 6, 2027, after the league year flips on July 1.`,
    },
    {
      q: "Who are the top 2027 NBA free agents?",
      a: `By 2026-27 salary, the top names entering free agency are ${top20
        .slice(0, 3)
        .map((p) => `${p.name} ($${p.salary.toFixed(2)}M)`)
        .join(", ")}, among ${freeAgents.length} players in the final year of their contracts.`,
    },
    {
      q: "Which NBA teams will have the most cap space in 2027?",
      a: `Based on current 2026-27 cap hits, the teams with the most projected room are ${teamCapRoom
        .slice(0, 3)
        .map((x) => `${x.team.city} ${x.team.name} ($${x.capSpace.toFixed(1)}M)`)
        .join(", ")}. These numbers shift with every trade, waiver and extension.`,
    },
    {
      q: "What is the 2027 NBA salary cap?",
      a: `The 2026-27 salary cap is $${LEAGUE.salaryCap}M. The 2027-28 cap will be announced in June/July 2027 and is expected to rise modestly based on league revenue growth.`,
    },
  ];

  const pageUrl = `${SITE_URL}/free-agents-2027`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "NBA Free Agents 2027",
        url: pageUrl,
        description: DESCRIPTION,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: top20.length,
          itemListElement: top20.map((p, idx) => ({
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
          { "@type": "ListItem", position: 2, name: "Free Agents 2027", item: pageUrl },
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
        <span className="text-gray-700">2027 NBA Free Agents</span>
      </nav>

      <header className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          🆓 {freeAgents.length} players · ${totalMoney.toFixed(1)}M in expiring salary
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          NBA free agents 2027 — complete list & market outlook
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          Every player entering the 2027 NBA free agency period, ranked by 2026-27 salary. Use this tracker to see who is
          available, which teams project to have cap room, and how Bird rights and cap holds shape the summer market.
        </p>
      </header>

      {/* Market snapshot */}
      <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Free agents", `${freeAgents.length}`, "Final-year contracts"],
          ["Total salary", `$${totalMoney.toFixed(1)}M`, "Expiring money"],
          ["Salary cap", `$${LEAGUE.salaryCap}M`, "2026-27 threshold"],
          ["Top target", `$${top20[0]?.salary.toFixed(2) ?? "0.00"}M`, top20[0]?.name ?? "—"],
        ].map(([label, value, sub]) => (
          <div key={label} className="card p-4">
            <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400">{label}</div>
            <div className="mt-1 text-xl font-extrabold tabular-nums text-ink">{value}</div>
            <div className="mt-0.5 truncate text-xs text-gray-500">{sub}</div>
          </div>
        ))}
      </section>

      {/* Top 20 free agents */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-ink">Top 20 2027 NBA free agents</h2>
            <p className="mt-1 text-sm text-gray-500">
              The highest-paid players heading into unrestricted or restricted free agency.
            </p>
          </div>
          <Link href="/expiring-contracts" className="btn-ghost text-xs">
            Full expiring contracts →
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
                  <th className="px-3 py-3 text-right font-semibold">Age</th>
                  <th className="px-3 py-3 text-right font-semibold">2026-27 Salary</th>
                  <th className="px-4 py-3 text-right font-semibold">% of Cap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {top20.map((player, idx) => {
                  const team = TEAM_MAP.get(player.team);
                  const age = ageAtSnapshot(player.born);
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
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{age ?? "—"}</td>
                      <td className="px-3 py-2.5 text-right font-bold tabular-nums text-ink">
                        ${player.salary.toFixed(2)}M
                      </td>
                      <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">{capPct.toFixed(1)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Team cap space rankings */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-ink">Teams with the most projected 2027 cap space</h2>
        <p className="mt-1 text-sm text-gray-500">
          Current 2026-27 cap hits subtracted from the $${LEAGUE.salaryCap}M salary cap. Positive numbers indicate room to
          sign free agents outright; negative numbers mean the team is over the cap.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {teamCapRoom.slice(0, 12).map(({ team, capSpace }) => (
            <Link
              key={team.id}
              href={`/teams/${team.id}`}
              className="card flex items-center justify-between gap-3 p-4 transition hover:border-court hover:shadow"
            >
              <div className="flex min-w-0 items-center gap-3">
                <TeamLogo abbr={team.abbr} size={34} />
                <div className="min-w-0">
                  <div className="truncate font-bold text-ink">{team.city} {team.name}</div>
                  <div className="text-xs text-gray-500">{team.conference}ern Conference</div>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <div className={`text-base font-extrabold tabular-nums ${capSpace > 0 ? "text-green-600" : "text-ink"}`}>
                  {capSpace > 0 ? `$${capSpace.toFixed(1)}M` : `$${Math.abs(capSpace).toFixed(1)}M over`}
                </div>
                <div className="text-[11px] text-gray-400">{capSpace > 0 ? "projected room" : "above cap"}</div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link href="/cap-space" className="btn-ghost text-xs">
            See full 30-team cap space rankings →
          </Link>
        </div>
      </section>

      {/* Context */}
      <section className="mt-10 card p-6">
        <h2 className="text-xl font-bold text-ink">How 2027 free agency shapes up</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-600">
          <p>
            The 2027 class is defined by expiring max and near-max contracts signed during the 2022-24 cap spike. Teams
            that stayed under the tax line and preserved cap flexibility will have room to chase stars, while apron-heavy
            contenders can only use exceptions or sign-and-trade paths.
          </p>
          <p>
            Cap holds matter: even after a player&apos;s contract expires, his previous team keeps a placeholder charge on the
            books until they renounce his Bird rights or he signs elsewhere. That is why a team with "room" on paper may
            still need to clear holds before offering a max contract.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
            <Link href="/guides/nba-free-agency-bird-rights" className="text-court hover:underline">
              Bird rights & cap holds →
            </Link>
            <Link href="/guides/nba-max-contract-supermax-rules" className="text-court hover:underline">
              Max contract rules →
            </Link>
            <Link href="/trade-proposal-generator" className="text-court hover:underline">
              Build deadline trades →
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
        (retrieved {PLAYER_META.retrieved}); bios and ages from{" "}
        <a href={SOURCE_URLS.espnNba} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          ESPN
        </a>
        . Projected cap space is based on current 2026-27 cap hits and the $${LEAGUE.salaryCap}M salary cap; real 2027-28
        room will change with extensions, trades and the final cap announcement.
      </p>
    </main>
  );
}
