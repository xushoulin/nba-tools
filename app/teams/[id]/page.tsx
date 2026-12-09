import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PlayerAvatar from "@/components/teams/PlayerAvatar";
import TeamLogo from "@/components/teams/TeamLogo";
import {
  DATA_META,
  INITIAL_TEAMS,
  LEAGUE,
  STATUS_COLOR,
  STATUS_LABEL,
  type Team,
} from "@/lib/salary-data";
import { statusSentence, teamSummary } from "@/lib/team-view";
import { TEAM_ASSETS, teamColor, teamHeroColor } from "@/lib/team-assets";
import { profileFor } from "@/lib/player-profiles";
import { OG_IMAGE, SITE_URL, trimDescription } from "@/lib/tools";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return INITIAL_TEAMS.map((t) => ({ id: t.id }));
}

function findTeam(id: string): Team | undefined {
  return INITIAL_TEAMS.find((t) => t.id === id);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const team = findTeam(id);
  if (!team) return {};
  const s = teamSummary(team);
  const full = `${team.city} ${team.name}`;
  const title = `${full} Salary Cap, Payroll & Roster (${LEAGUE.season})`;
  const description = trimDescription(
    `${full} ${LEAGUE.season} payroll: $${s.official.toFixed(1)}M cap hit, $${Math.abs(s.capDelta).toFixed(1)}M ${s.capDelta > 0 ? "over" : "under"} the $${LEAGUE.salaryCap.toFixed(1)}M cap (${STATUS_LABEL[s.status]}). Full roster salaries, contract length and remaining value.`,
    155,
  );
  return {
    title,
    description,
    alternates: { canonical: `/teams/${id}` },
    openGraph: { title, description, url: `/teams/${id}`, type: "article" ,
      images: OG_IMAGE,
    },
  };
}

export default async function TeamPage({ params }: Params) {
  const { id } = await params;
  const team = findTeam(id);
  if (!team) notFound();

  const s = teamSummary(team);
  const full = `${team.city} ${team.name}`;
  const primary = teamColor(team.abbr);
  const hero = teamHeroColor(team.abbr);
  const secondary = TEAM_ASSETS[team.abbr.toLowerCase()]?.secondary ?? "#ffffff";
  // Keep the decorative glow visible when the hero had to fall back to the accent.
  const accent = hero === primary ? secondary : primary;
  const maxSalary = Math.max(...team.players.map((p) => p.salary));
  const sortedPlayers = [...team.players].sort((a, b) => b.salary - a.salary);
  const top3Players = sortedPlayers.slice(0, 3);
  const top3Sum = top3Players.reduce((sum, p) => sum + p.salary, 0);
  const top3Share = s.official > 0 ? (top3Sum / s.official) * 100 : 0;

  const expiringPlayers = sortedPlayers.filter((p) => p.years === 1);
  const expiringSum = expiringPlayers.reduce((sum, p) => sum + p.salary, 0);
  const longTermPlayers = sortedPlayers.filter((p) => p.years >= 3);
  const longTermSum = longTermPlayers.reduce((sum, p) => sum + p.salary, 0);

  const firstApronDelta = s.official - LEAGUE.firstApron;
  const secondApronDelta = s.official - LEAGUE.secondApron;

  // Statistical leaders from the same ESPN career averages used on player pages.
  // [GP, MPG, PPG, RPG, APG] — only players with a career line are ranked.
  const statCandidates = team.players
    .map((pl) => {
      const profile = profileFor(team.abbr, pl.name);
      return profile?.career ? { player: pl, slug: profile.slug, career: profile.career } : null;
    })
    .filter((x): x is { player: (typeof team.players)[number]; slug: string; career: number[] } => Boolean(x));
  const statLeaders = [
    { label: "Points per game", idx: 2, key: "ppg" },
    { label: "Rebounds per game", idx: 3, key: "rpg" },
    { label: "Assists per game", idx: 4, key: "apg" },
  ].map((stat) => ({
    ...stat,
    leaders: [...statCandidates].sort((a, b) => b.career[stat.idx] - a.career[stat.idx]).slice(0, 3),
  }));

  const posSpend = {
    Guards: sortedPlayers.filter((p) => p.pos.includes("G")).reduce((sum, p) => sum + p.salary, 0),
    Forwards: sortedPlayers.filter((p) => p.pos.includes("F") && !p.pos.includes("G")).reduce((sum, p) => sum + p.salary, 0),
    Centers: sortedPlayers.filter((p) => p.pos === "C" || p.pos.startsWith("C")).reduce((sum, p) => sum + p.salary, 0),
  };

  const tierNarrative =
    s.status === "second_apron"
      ? `${full} carry a $${s.official.toFixed(1)}M cap hit — $${secondApronDelta.toFixed(1)}M above the $${LEAGUE.secondApron}M second apron. At this tier, front-office flexibility is heavily restricted: the franchise cannot aggregate outgoing contracts to match a higher salary, cannot include cash in trades, cannot use any mid-level exception, and risks having a future first-round pick frozen seven years out.`
      : s.status === "first_apron"
        ? `${full} sit at $${s.official.toFixed(1)}M, which is $${firstApronDelta.toFixed(1)}M above the $${LEAGUE.firstApron}M first apron and $${Math.abs(secondApronDelta).toFixed(1)}M below the second apron. Crossing the first apron caps incoming trade matching at 100% of outgoing salary and removes access to the full non-taxpayer mid-level and sign-and-trade acquisitions.`
        : s.status === "taxpayer"
          ? `${full} carry $${s.official.toFixed(1)}M in team payroll — $${s.taxDelta.toFixed(1)}M into the luxury tax while staying $${Math.abs(firstApronDelta).toFixed(1)}M under the $${LEAGUE.firstApron}M first apron. Staying below the first apron keeps standard CBA salary-matching bands intact alongside the smaller taxpayer mid-level exception.`
          : s.status === "over_cap"
            ? `${full} are operating above the $${LEAGUE.salaryCap}M salary cap at $${s.official.toFixed(1)}M while remaining $${Math.abs(s.taxDelta).toFixed(1)}M clear of the $${LEAGUE.luxuryTax}M luxury tax line. This middle tier preserves the full non-taxpayer mid-level exception, the bi-annual exception, and flexible trade matching without incurring luxury tax penalties.`
            : `${full} stand $${Math.abs(s.capDelta).toFixed(1)}M below the $${LEAGUE.salaryCap}M salary cap with a $${s.official.toFixed(1)}M team cap hit. Operating under the cap lets the front office absorb unequal salary in trades or sign free agents outright before resorting to cap exceptions.`;

  const divisionMates = INITIAL_TEAMS.filter(
    (t) => t.division === team.division && t.id !== team.id
  ).sort((a, b) => b.officialCapHit - a.officialCapHit);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SportsTeam",
        name: full,
        sport: "Basketball",
        url: `${SITE_URL}/teams/${team.id}`,
        memberOf: { "@type": "SportsOrganization", name: "NBA" },
        athlete: team.players.map((p) => {
          const profile = profileFor(team.abbr, p.name);
          return {
            "@type": "Person",
            name: p.name,
            jobTitle: p.pos,
            ...(profile
              ? { url: `${SITE_URL}/players/${profile.slug}`, identifier: profile.id }
              : {}),
          };
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Teams", item: `${SITE_URL}/teams` },
          { "@type": "ListItem", position: 3, name: full, item: `${SITE_URL}/teams/${team.id}` },
        ],
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ---------- team hero ---------- */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background: `linear-gradient(135deg, ${hero} 0%, ${hero}e6 55%, #0b1220 100%)`,
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full opacity-15"
          style={{ backgroundColor: accent }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-10">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/70">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/teams" className="hover:text-white">
              Teams
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">{full}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-5">
            <div className="rounded-2xl bg-white/95 p-3 shadow-lg">
              <TeamLogo abbr={team.abbr} size={72} />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">
                {`${team.conference === "East" ? "Eastern" : "Western"} Conference · ${team.division} Division`}
              </div>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {full}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                <span className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                  {LEAGUE.season} payroll
                </span>
                <span className={`rounded-full px-3 py-1 font-bold ${STATUS_COLOR[s.status]}`}>
                  {STATUS_LABEL[s.status]}
                </span>
                <span className="text-white/75">{statusSentence(s)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- money snapshot ---------- */}
      <section className="relative z-10 mx-auto -mt-6 max-w-6xl px-4">
        <div className="card grid grid-cols-2 divide-gray-100 p-1 sm:grid-cols-4 sm:divide-x">
          {[
            ["Official cap hit", `$${s.official.toFixed(1)}M`, "text-ink"],
            [
              s.capDelta > 0 ? "Over the cap" : "Cap space",
              `$${Math.abs(s.capDelta).toFixed(1)}M`,
              s.capDelta > 0 ? "text-red-600" : "text-green-600",
            ],
            [
              s.taxDelta > 0 ? "Over tax line" : "Tax room",
              `$${Math.abs(s.taxDelta).toFixed(1)}M`,
              s.taxDelta > 0 ? "text-amber-600" : "text-green-600",
            ],
            ["Listed contracts", `$${s.listed.toFixed(1)}M`, "text-ink"],
          ].map(([label, value, tone]) => (
            <div key={label} className="px-4 py-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                {label}
              </div>
              <div className={`mt-1 text-xl font-extrabold ${tone}`}>{value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- roster ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-ink">{LEAGUE.season} roster &amp; contracts</h2>
            <p className="mt-1 text-sm text-gray-500">
              {team.players.length} contracts listed, sorted by salary · cap $
              {LEAGUE.salaryCap.toFixed(2)}M · tax ${LEAGUE.luxuryTax.toFixed(2)}M
            </p>
          </div>
          <Link
            href="/team-salary-trade-simulator"
            className="btn-ghost whitespace-nowrap"
          >
            Simulate a trade →
          </Link>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">Player</th>
                  <th className="px-2 py-3 text-center font-semibold">No.</th>
                  <th className="px-3 py-3 font-semibold">Pos</th>
                  <th className="px-3 py-3 text-right font-semibold">2026-27</th>
                  <th className="px-3 py-3 text-right font-semibold">Years</th>
                  <th className="px-3 py-3 text-right font-semibold">Remaining</th>
                  <th className="px-4 py-3 font-semibold">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[...team.players]
                  .sort((a, b) => b.salary - a.salary)
                  .map((p) => {
                    const share = (p.salary / maxSalary) * 100;
                    const profile = profileFor(team.abbr, p.name);
                    const href = profile ? `/players/${profile.slug}` : null;
                    return (
                      <tr
                        key={p.id}
                        className={`group relative transition hover:bg-orange-50/60 ${href ? "cursor-pointer" : ""}`}
                      >
                        <td className="px-4 py-3">
                          {href ? (
                            <Link
                              href={href}
                              className="flex items-center gap-3 before:absolute before:inset-0 before:content-['']"
                              aria-label={`Open ${p.name} career profile`}
                            >
                              <PlayerAvatar name={p.name} teamAbbr={team.abbr} size={40} espnId={profile?.id} />
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5 font-semibold text-ink group-hover:text-orange-700">
                                  <span className="truncate group-hover:underline">{p.name}</span>
                                  {p.noTradeClause && (
                                    <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-red-700">
                                      NTC
                                    </span>
                                  )}
                                  {p.rookieScale && (
                                    <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-blue-700">
                                      Rookie
                                    </span>
                                  )}
                                </div>
                                <div className="mt-0.5 text-[11px] font-medium text-gray-400">
                                  {profile?.exp ?? "Career profile"}
                                  {profile && profile.seasons.length > 0
                                    ? ` · ${profile.seasons.length} seasons logged`
                                    : ""}
                                </div>
                              </div>
                            </Link>
                          ) : (
                            <div className="flex items-center gap-3">
                              <PlayerAvatar name={p.name} teamAbbr={team.abbr} size={40} espnId={profile?.id} />
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5 font-semibold text-ink">
                                  <span className="truncate">{p.name}</span>
                                  {p.noTradeClause && (
                                    <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-red-700">
                                      NTC
                                    </span>
                                  )}
                                  {p.rookieScale && (
                                    <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-blue-700">
                                      Rookie
                                    </span>
                                  )}
                                </div>
                                <div className="mt-0.5 text-[11px] font-medium text-gray-400">
                                  2026-27 contract snapshot
                                </div>
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="px-2 py-3 text-center">
                          <span className="inline-flex min-w-[2rem] justify-center rounded-md bg-gray-100 px-1.5 py-0.5 text-xs font-bold tabular-nums text-gray-700">
                            {profile?.jersey ? `#${profile.jersey}` : "—"}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-600">
                            {p.pos}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-right font-bold text-ink">
                          ${p.salary.toFixed(2)}M
                        </td>
                        <td className="px-3 py-3 text-right text-gray-600">{p.years}</td>
                        <td className="px-3 py-3 text-right text-gray-600">
                          ${p.totalValue.toFixed(1)}M
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-100">
                              <div
                                className="h-full rounded-full"
                                style={{ width: `${share}%`, backgroundColor: primary }}
                              />
                            </div>
                            <span aria-hidden className="text-gray-300">
                              ›
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gray-200 bg-gray-50 font-bold text-ink">
                  <td className="px-4 py-3" colSpan={3}>
                    Total listed
                  </td>
                  <td className="px-3 py-3 text-right">${s.listed.toFixed(2)}M</td>
                  <td className="px-3 py-3" />
                  <td className="px-3 py-3 text-right">
                    ${team.players.reduce((a, p) => a + p.totalValue, 0).toFixed(1)}M
                  </td>
                  <td className="px-4 py-3" />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-gray-400">
          Tap any player to open his career profile — bio, awards, team history and
          season-by-season stats. Listed contracts sum to ${s.listed.toFixed(1)}M, below the
          official team cap hit of ${s.official.toFixed(1)}M. The difference covers
          minimum-salary players, incomplete roster charges and dead money not shown in this
          trimmed roster.
        </p>
      </section>

      {/* ---------- cap & roster breakdown ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">{LEAGUE.season} Cap &amp; Roster Breakdown</h2>
          <div className="mt-3 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="space-y-3 text-sm leading-relaxed text-gray-600">
              <p>{tierNarrative}</p>
              <p>
                Top-end salary concentration is led by{" "}
                <strong className="text-ink">
                  {top3Players.map((p) => `${p.name} ($${p.salary.toFixed(1)}M)`).join(", ")}
                </strong>
                , who account for ${top3Sum.toFixed(1)}M ({top3Share.toFixed(1)}% of the team&apos;s official cap hit).
                Looking ahead, {expiringPlayers.length} listed {expiringPlayers.length === 1 ? "contract expires" : "contracts expire"} after
                this season (${expiringSum.toFixed(1)}M combined), while {longTermPlayers.length}{" "}
                {longTermPlayers.length === 1 ? "player is" : "players are"} locked in for three or more seasons ($
                {longTermSum.toFixed(1)}M).
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
                <Link href="/trade-proposal-generator" className="text-court hover:underline">
                  Generate legal {team.name} trades →
                </Link>
                <Link href="/guides/nba-apron-rules-explained" className="text-court hover:underline">
                  Read CBA apron rules →
                </Link>
                <Link href="/guides/how-nba-salary-cap-works" className="text-court hover:underline">
                  How the salary cap works →
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500">
                Positional spend &amp; threshold distances
              </h3>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-gray-600">Guards (PG/SG)</dt>
                  <dd className="font-bold tabular-nums text-ink">${posSpend.Guards.toFixed(1)}M</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-gray-600">Forwards (SF/PF)</dt>
                  <dd className="font-bold tabular-nums text-ink">${posSpend.Forwards.toFixed(1)}M</dd>
                </div>
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <dt className="text-gray-600">Centers (C)</dt>
                  <dd className="font-bold tabular-nums text-ink">${posSpend.Centers.toFixed(1)}M</dd>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <dt className="text-gray-600">vs. First Apron (${LEAGUE.firstApron}M)</dt>
                  <dd className={`font-bold tabular-nums ${firstApronDelta >= 0 ? "text-rose-600" : "text-emerald-600"}`}>
                    {firstApronDelta >= 0 ? `+` : `−`}${Math.abs(firstApronDelta).toFixed(1)}M
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-gray-600">vs. Second Apron (${LEAGUE.secondApron}M)</dt>
                  <dd className={`font-bold tabular-nums ${secondApronDelta >= 0 ? "text-rose-600" : "text-emerald-600"}`}>
                    {secondApronDelta >= 0 ? `+` : `−`}${Math.abs(secondApronDelta).toFixed(1)}M
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- statistical leaders ---------- */}
      {statLeaders.some((group) => group.leaders.length > 0) && (
        <section className="mx-auto max-w-6xl px-4 pb-10">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-ink">Career statistical leaders</h2>
            <p className="mt-1 text-sm text-gray-500">
              Top players on this roster by career averages from ESPN. Tap a name for the full profile, season log and
              contract comparables.
            </p>
            <div className="mt-5 grid gap-6 sm:grid-cols-3">
              {statLeaders
                .filter((group) => group.leaders.length > 0)
                .map((group) => (
                  <div key={group.key}>
                    <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500">{group.label}</h3>
                    <ul className="mt-3 space-y-2">
                      {group.leaders.map((entry, i) => (
                        <li key={entry.slug}>
                          <Link
                            href={`/players/${entry.slug}`}
                            className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 transition hover:bg-orange-50/60"
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span className="w-4 shrink-0 text-xs font-bold text-gray-400">{i + 1}</span>
                              <span className="truncate text-sm font-semibold text-ink hover:text-court">
                                {entry.player.name}
                              </span>
                            </span>
                            <span className="shrink-0 text-sm font-bold tabular-nums text-court">
                              {entry.career[group.idx].toFixed(1)}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- context ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink">
              Where the {team.name} sit in the {team.division} Division
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center justify-between rounded-lg bg-orange-50 px-3 py-2 font-semibold text-orange-800">
                <span>{full}</span>
                <span>${s.official.toFixed(1)}M</span>
              </li>
              {divisionMates.map((m) => {
                const ms = teamSummary(m);
                return (
                  <li key={m.id}>
                    <Link
                      href={`/teams/${m.id}`}
                      className="flex items-center justify-between rounded-lg px-3 py-2 transition hover:bg-gray-50"
                    >
                      <span className="flex items-center gap-2 text-gray-700">
                        <TeamLogo abbr={m.abbr} size={20} />
                        {m.city} {m.name}
                      </span>
                      <span className="text-gray-500">${ms.official.toFixed(1)}M</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink">What this means for trades</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-600">
              <li>
                <span className="font-semibold text-ink">Status:</span>{" "}
                {STATUS_LABEL[s.status]} — {statusSentence(s)}.
              </li>
              <li>
                <span className="font-semibold text-ink">Salary matching:</span>{" "}
                {s.status === "first_apron" || s.status === "second_apron"
                  ? `${team.name} are above the first apron, so they can take back no more than 100% of outgoing salary in a trade.`
                  : `${team.name} can match in three bands: 200% of outgoing plus $250K below $7.5M, outgoing plus $7.5M between $7.5M and $29M, and 125% plus $250K above $29M.`}
              </li>
              <li>
                <span className="font-semibold text-ink">Hard cap:</span>{" "}
                {s.status === "second_apron"
                  ? "Being over the second apron blocks salary aggregation and cash in trades, and freezes the future first-round pick."
                  : s.status === "first_apron"
                    ? "Being over the first apron hard-caps the team at that line for the rest of the league year and blocks aggregation above it."
                    : s.status === "taxpayer"
                      ? "No hard cap applies, but as a taxpayer the team is limited to the smaller taxpayer mid-level exception."
                      : "No hard cap applies at this payroll level, so the full non-taxpayer mid-level exception is available."}
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/team-salary-trade-simulator" className="btn-primary text-sm">
                Open trade simulator
              </Link>
              <Link href="/luxury-tax-calculator" className="btn-ghost">
                Tax calculator
              </Link>
              <Link href="/teams" className="btn-ghost">
                All teams
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-gray-400">
          Source:{" "}
          <a href={DATA_META.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
            {DATA_META.source}
          </a>
          , retrieved <time dateTime={DATA_META.retrieved}>{DATA_META.retrieved}</time>. Cap, tax and apron thresholds are from the{" "}
          <a href={DATA_META.leagueSourceUrl} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
            NBA&apos;s official {LEAGUE.season} release
          </a>{" "}
          (July 1, 2026). This site is an independent fan project, not affiliated with the NBA or the {full}.
        </p>
      </section>
    </main>
  );
}
