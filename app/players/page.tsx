import type { Metadata } from "next";
import Link from "next/link";
import PlayerAvatar from "@/components/teams/PlayerAvatar";
import PlayersDirectory, {
  type DirectoryPlayer,
  type DirectoryTeamGroup,
} from "@/components/players/PlayersDirectory";
import { INITIAL_TEAMS, LEAGUE, SOURCE_URLS } from "@/lib/salary-data";
import { PLAYER_COUNT, PLAYER_META, PLAYER_PROFILES, type PlayerProfile } from "@/lib/player-profiles";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/tools";

export const metadata: Metadata = {
  title: "NBA Player Profiles — Stats, Contracts & Honours",
  description: `Browse ${PLAYER_COUNT} NBA player profiles: career stats, jersey numbers, honours and ${LEAGUE.season} salary snapshots across all 30 teams, sourced from ESPN.`,
  alternates: { canonical: "/players" },
  openGraph: { url: "/players", images: OG_IMAGE },
};

const TEAM_BY_ID = new Map(INITIAL_TEAMS.map((t) => [t.id, t]));

// Players appearing in Google Trends' rising queries (US, Dec 2026). Kept as
// slugs so the block only renders profiles that exist in the local dataset.
const TRENDING_SLUGS = ["tyler-herro", "isaiah-stewart", "scoot-henderson", "naz-reid", "dylan-harper", "jaylen-brown"];

const PLAYERS_BY_TEAM = (() => {
  const groups = new Map<string, PlayerProfile[]>();
  for (const player of Object.values(PLAYER_PROFILES)) {
    const list = groups.get(player.team) ?? [];
    list.push(player);
    groups.set(player.team, list);
  }
  for (const list of groups.values()) {
    list.sort((a, b) => b.salary - a.salary || a.name.localeCompare(b.name));
  }
  return groups;
})();

const DIRECTORY_GROUPS: DirectoryTeamGroup[] = INITIAL_TEAMS.map((team) => ({
  id: team.id,
  abbr: team.abbr,
  fullName: `${team.city} ${team.name}`,
  players: (PLAYERS_BY_TEAM.get(team.id) ?? []).map((player) => ({
    slug: player.slug,
    name: player.name,
    pos: player.pos,
    salary: player.salary,
    years: player.years,
    teamId: team.id,
    teamAbbr: team.abbr,
    teamName: `${team.city} ${team.name}`,
  })),
})).filter((g) => g.players.length > 0);

const ALL_DIRECTORY_PLAYERS: DirectoryPlayer[] = Object.values(PLAYER_PROFILES)
  .map((player) => {
    const team = TEAM_BY_ID.get(player.team);
    return {
      slug: player.slug,
      name: player.name,
      pos: player.pos,
      salary: player.salary,
      years: player.years,
      teamId: player.team,
      teamAbbr: team?.abbr ?? player.team.toUpperCase(),
      teamName: team ? `${team.city} ${team.name}` : player.team,
    };
  })
  .sort((a, b) => b.salary - a.salary || a.name.localeCompare(b.name));

export default function PlayersIndex() {
  const url = `${SITE_URL}/players`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "NBA player profiles",
        description: `Career stats, jersey numbers, honours and ${LEAGUE.season} salary snapshots for ${PLAYER_COUNT} NBA players.`,
        url,
        numberOfItems: PLAYER_COUNT,
        inLanguage: "en",
        isAccessibleForFree: true,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Players", item: url },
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

      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-court">Home</Link>
        <span aria-hidden>/</span>
        <span className="text-gray-700">Players</span>
      </nav>

      <header className="max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">NBA player profiles</h1>
        <p className="mt-4 text-lg leading-relaxed text-gray-700">
          <strong className="text-ink">
            {PLAYER_COUNT} player profiles, grouped by their {LEAGUE.season} team or searchable by name, position, and salary.
          </strong>{" "}
          Open any profile for jersey numbers, career timelines, awards, and season-by-season averages.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          Biographies, honours, and statistics come from {PLAYER_META.source} (retrieved{" "}
          <time dateTime={PLAYER_META.retrieved}>{PLAYER_META.retrieved}</time>), paired with {LEAGUE.season} HoopsHype
          salary snapshots. See also{" "}
          <Link href="/salaries" className="font-semibold text-court hover:underline">
            highest-paid players
          </Link>{" "}
          and{" "}
          <Link href="/expiring-contracts" className="font-semibold text-court hover:underline">
            2027 expiring contracts
          </Link>
          .
        </p>
      </header>

      <section className="card mt-8 p-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-ink">Trending player searches</h2>
            <p className="mt-1 text-sm text-gray-500">
              Names rising in US Google Trends right now. Open a profile for career stats, honours and contract context.
            </p>
          </div>
          <Link href="/salaries" className="text-sm font-semibold text-court hover:underline">
            All salaries →
          </Link>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {TRENDING_SLUGS.map((slug) => {
            const player = PLAYER_PROFILES[slug];
            if (!player) return null;
            const team = TEAM_BY_ID.get(player.team);
            return (
              <Link
                key={slug}
                href={`/players/${slug}`}
                className="flex items-center justify-between gap-2 rounded-lg border border-gray-200 px-3 py-2 transition hover:border-court hover:bg-orange-50/40"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <PlayerAvatar name={player.name} teamAbbr={team?.abbr ?? player.team.toUpperCase()} size={28} espnId={player.id} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-ink hover:text-court">{player.name}</span>
                    <span className="block text-[11px] text-gray-500">
                      {team?.abbr ?? player.team.toUpperCase()} · {player.pos}
                    </span>
                  </span>
                </span>
                <span className="shrink-0 text-xs font-bold tabular-nums text-court">
                  ${player.salary.toFixed(1)}M
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <PlayersDirectory groups={DIRECTORY_GROUPS} allPlayers={ALL_DIRECTORY_PLAYERS} />

      <p className="mt-12 text-xs leading-relaxed text-gray-500">
        Sources: biographies, awards and season stats from{" "}
        <a href={SOURCE_URLS.espnNba} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          {PLAYER_META.source}
        </a>{" "}
        (retrieved <time dateTime={PLAYER_META.retrieved}>{PLAYER_META.retrieved}</time>); salaries from{" "}
        <a href={SOURCE_URLS.hoopshypeSalaries} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          HoopsHype {LEAGUE.season}
        </a>
        ; cap, tax and apron thresholds from the{" "}
        <a href={SOURCE_URLS.nbaCapRelease} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          NBA&apos;s official {LEAGUE.season} release
        </a>
        . This is an independent fan project, not affiliated with the NBA or any team.
      </p>
    </main>
  );
}
