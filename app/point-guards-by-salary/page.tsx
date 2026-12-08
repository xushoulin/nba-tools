import type { Metadata } from "next";
import Link from "next/link";
import PlayerAvatar from "@/components/teams/PlayerAvatar";
import TeamLogo from "@/components/teams/TeamLogo";
import { INITIAL_TEAMS, LEAGUE, SOURCE_URLS } from "@/lib/salary-data";
import { PLAYER_META, PLAYER_PROFILES } from "@/lib/player-profiles";
import { OG_IMAGE, SITE_NAME, SITE_URL, trimDescription } from "@/lib/tools";

const DESCRIPTION = trimDescription(
  `NBA point guard salaries for ${LEAGUE.season}: every PG ranked by 2026-27 cap hit, team, contract years and share of the salary cap.`,
  155,
);

export const metadata: Metadata = {
  title: `NBA Point Guard Salaries ${LEAGUE.season} — Ranked by Cap Hit`,
  description: DESCRIPTION,
  alternates: { canonical: "/point-guards-by-salary" },
  openGraph: {
    title: `NBA Point Guard Salaries ${LEAGUE.season} — Ranked by Cap Hit | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/point-guards-by-salary",
    images: OG_IMAGE,
  },
};

const TEAM_MAP = new Map(INITIAL_TEAMS.map((t) => [t.id, t]));

export default function PointGuardsBySalaryPage() {
  const pointGuards = Object.values(PLAYER_PROFILES)
    .filter((p) => p.pos === "PG" || p.pos === "G" || p.pos.startsWith("PG/") || p.pos.endsWith("/PG"))
    .sort((a, b) => b.salary - a.salary || a.name.localeCompare(b.name));

  const totalSalary = pointGuards.reduce((sum, p) => sum + p.salary, 0);
  const top10 = pointGuards.slice(0, 10);

  const faqs = [
    {
      q: `Who is the highest-paid point guard in ${LEAGUE.season}?`,
      a: `${pointGuards[0]?.name ?? "—"} leads all point guards at $${pointGuards[0]?.salary.toFixed(
        2,
      )}M for ${LEAGUE.season}, which is ${(
        ((pointGuards[0]?.salary ?? 0) / LEAGUE.salaryCap) *
        100
      ).toFixed(1)}% of the $${LEAGUE.salaryCap}M salary cap.`,
    },
    {
      q: "How many NBA point guards make $30M or more?",
      a: `In this ${LEAGUE.season} snapshot, ${pointGuards.filter((p) => p.salary >= 30).length} point guards earn at least $30.0M, and ${pointGuards.filter((p) => p.salary >= 40).length} earn $40.0M or more.`,
    },
    {
      q: "What counts as a point guard for this salary ranking?",
      a: "Players listed by ESPN as primary point guards (PG) or guard (G) are included. Combo guards and shooting guards are not included here; see the full player directory or top salaries list for every position.",
    },
  ];

  const pageUrl = `${SITE_URL}/point-guards-by-salary`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `NBA Point Guard Salaries ${LEAGUE.season}`,
        url: pageUrl,
        description: DESCRIPTION,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: pointGuards.length,
          itemListElement: top10.map((p, idx) => ({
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
          { "@type": "ListItem", position: 3, name: "Point Guard Salaries", item: pageUrl },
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
        <span className="text-gray-700">Point Guard Salaries</span>
      </nav>

      <header className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          🏀 {pointGuards.length} point guards · ${totalSalary.toFixed(1)}M total
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          NBA point guard salaries {LEAGUE.season}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          Every NBA point guard ranked by 2026-27 cap hit. Compare PG contracts across the league, see who takes up the
          biggest share of the salary cap, and click through to full career profiles.
        </p>
      </header>

      {/* Summary */}
      <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Point guards", `${pointGuards.length}`, "in dataset"],
          ["Average salary", `$${(totalSalary / (pointGuards.length || 1)).toFixed(2)}M`, "per player"],
          ["$30M+ club", `${pointGuards.filter((p) => p.salary >= 30).length}`, "players"],
          ["Top earner", `$${pointGuards[0]?.salary.toFixed(2) ?? "0.00"}M`, pointGuards[0]?.name ?? "—"],
        ].map(([label, value, sub]) => (
          <div key={label} className="card p-4">
            <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400">{label}</div>
            <div className="mt-1 text-xl font-extrabold tabular-nums text-ink">{value}</div>
            <div className="mt-0.5 truncate text-xs text-gray-500">{sub}</div>
          </div>
        ))}
      </section>

      {/* Full table */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-ink">All point guards by salary</h2>
            <p className="mt-1 text-sm text-gray-500">Sorted by 2026-27 cap hit, highest to lowest.</p>
          </div>
          <Link href="/salaries" className="btn-ghost text-xs">
            Top 100 all positions →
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
                {pointGuards.map((player, idx) => {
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
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{capPct.toFixed(1)}%</td>
                      <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">{player.years}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="card mt-10 bg-orange-50/40 p-6">
        <h2 className="text-lg font-bold text-ink">More salary breakdowns</h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-court">
          <Link href="/salaries" className="hover:underline">Top 100 salaries →</Link>
          <Link href="/expiring-contracts" className="hover:underline">2027 expiring contracts →</Link>
          <Link href="/free-agents-2027" className="hover:underline">2027 free agents →</Link>
          <Link href="/cap-space" className="hover:underline">Team cap space →</Link>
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
        (retrieved {PLAYER_META.retrieved}); positions and bios from{" "}
        <a href={SOURCE_URLS.espnNba} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          ESPN
        </a>
        .
      </p>
    </main>
  );
}
