import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TeamLogo from "@/components/teams/TeamLogo";
import {
  formatScheduleDay,
  formatTipoffET,
  gameStateLabel,
  getScheduleDay,
  SCHEDULE_DAYS,
  SCHEDULE_GENERATED_AT,
  SCHEDULE_SOURCE,
  type ScheduleGame,
  type ScheduleTeam,
} from "@/lib/schedule";
import { OG_IMAGE, SITE_NAME, SITE_URL, trimDescription } from "@/lib/tools";

export const dynamicParams = false;

export function generateStaticParams() {
  return SCHEDULE_DAYS.map((day) => ({ day: day.key }));
}

type Params = { params: Promise<{ day: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { day: key } = await params;
  const day = getScheduleDay(key);
  if (!day) return {};
  const title = `NBA Schedule — ${formatScheduleDay(key)}`;
  const rawDescription = day.games.length
    ? `NBA games on ${formatScheduleDay(key)}: ${day.games
        .map((g) => `${g.away.shortName} at ${g.home.shortName}`)
        .join(", ")}. Tip-off times in ET, scores and box-score links from ESPN.`
    : `No NBA games are scheduled on ${formatScheduleDay(key)}. Check the surrounding dates for the full slate.`;
  const description = trimDescription(rawDescription, 155);
  return {
    title,
    description,
    alternates: { canonical: `/schedule/${key}` },
    // Dated schedule slates are ephemeral ESPN scoreboard snapshots; index the
    // main /schedule hub instead so thin daily pages do not dilute crawl budget.
    robots: { index: false, follow: true },
    openGraph: { title, description, url: `/schedule/${key}`, images: OG_IMAGE },
  };
}

function TeamLine({ team, home, final }: { team: ScheduleTeam; home: boolean; final: boolean }) {
  const dim = final && !team.winner;
  return (
    <div className="flex items-center gap-3 py-1.5">
      <TeamLogo abbr={team.key} size={30} label={`${team.name} logo`} />
      <span className="w-9 shrink-0 text-[11px] font-bold uppercase tracking-wide text-gray-400">
        {team.espnAbbr}
      </span>
      {team.slug ? (
        <Link href={`/teams/${team.slug}`} className={`min-w-0 flex-1 truncate text-sm font-semibold hover:text-court ${dim ? "text-gray-500" : "text-ink"}`}>
          {team.name}
        </Link>
      ) : (
        <span className={`min-w-0 flex-1 truncate text-sm font-semibold ${dim ? "text-gray-500" : "text-ink"}`}>
          {team.name}
        </span>
      )}
      {home && <span className="shrink-0 text-[10px] uppercase text-gray-400">home</span>}
      <span className={`w-10 shrink-0 text-right text-base font-bold tabular-nums ${dim ? "text-gray-500" : "text-ink"}`}>
        {team.score === null ? "–" : team.score}
      </span>
    </div>
  );
}

function GameCard({ game }: { game: ScheduleGame }) {
  const final = game.state === "post";
  const live = game.state === "in";
  const label = `${game.away.name} at ${game.home.name}, ${gameStateLabel(game)}`;
  return (
    <article className="card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
            live
              ? "bg-orange-100 text-orange-700 ring-1 ring-orange-200"
              : final
                ? "bg-gray-100 text-gray-600"
                : "bg-white text-gray-500 ring-1 ring-gray-200"
          }`}
        >
          {live && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" aria-hidden />}
          {gameStateLabel(game)}
          {game.statusDetail !== "Final" && game.statusDetail !== "Scheduled" && ` · ${game.statusDetail}`}
        </span>
        <time dateTime={game.tipoff} className="text-xs font-medium text-gray-500 tabular-nums">
          {formatTipoffET(game.tipoff)}
        </time>
      </div>

      <div className="mt-3 divide-y divide-gray-100">
        <TeamLine team={game.away} home={false} final={final} />
        <TeamLine team={game.home} home final={final} />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3 text-[11px] text-gray-400">
        <span className="truncate">
          {game.venue || "Venue TBA"}
          {game.broadcast ? ` · ${game.broadcast}` : ""}
        </span>
        <Link href={`/game?id=${encodeURIComponent(game.id)}`} className="shrink-0 font-semibold text-court hover:underline">
          Box score →
        </Link>
      </div>
      <span className="sr-only">{label}</span>
    </article>
  );
}

export default async function ScheduleDayPage({ params }: Params) {
  const { day: key } = await params;
  const day = getScheduleDay(key);
  if (!day) notFound();

  const index = SCHEDULE_DAYS.findIndex((entry) => entry.key === key);
  const previous = SCHEDULE_DAYS[index - 1];
  const next = SCHEDULE_DAYS[index + 1];
  const pageUrl = `${SITE_URL}/schedule/${key}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `NBA games on ${formatScheduleDay(key)}`,
        url: pageUrl,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: day.games.length,
          itemListElement: day.games.map((game, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "SportsEvent",
              name: `${game.away.name} at ${game.home.name}`,
              startDate: game.tipoff,
              eventStatus: "https://schema.org/EventScheduled",
              homeTeam: { "@type": "SportsTeam", name: game.home.name },
              awayTeam: { "@type": "SportsTeam", name: game.away.name },
              location: game.venue ? { "@type": "Place", name: game.venue } : undefined,
              url: `${pageUrl}#game-${game.id}`,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Schedule", item: `${SITE_URL}/schedule` },
          { "@type": "ListItem", position: 3, name: formatScheduleDay(key), item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-court">Home</Link>
        <span aria-hidden>/</span>
        <Link href="/schedule" className="hover:text-court">Schedule</Link>
        <span aria-hidden>/</span>
        <span className="text-gray-700">{formatScheduleDay(key)}</span>
      </nav>

      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">NBA schedule</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {formatScheduleDay(key)}
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            {day.games.length
              ? `${day.games.length} ${day.games.length === 1 ? "game" : "games"} · all tip-off times in ET`
              : "No games on the NBA calendar for this date."}
          </p>
        </div>
        <div className="flex gap-2">
          {previous && (
            <Link href={`/schedule/${previous.key}`} className="btn-ghost">
              ← {formatScheduleDay(previous.key).split(",")[0]}
            </Link>
          )}
          {next && (
            <Link href={`/schedule/${next.key}`} className="btn-ghost">
              {formatScheduleDay(next.key).split(",")[0]} →
            </Link>
          )}
        </div>
      </div>

      {day.games.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {day.games.map((game) => (
            <div key={game.id} id={`game-${game.id}`} className="scroll-mt-24">
              <GameCard game={game} />
            </div>
          ))}
        </div>
      ) : (
        <div className="card p-8 text-center">
          <p className="text-lg font-bold text-ink">No NBA games scheduled</p>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-gray-600">
            The NBA calendar has quiet days between rounds and around the All-Star break. Use the day links above to
            check the next slate.
          </p>
        </div>
      )}

      <p className="mt-6 text-xs leading-relaxed text-gray-500">
        Game data from{" "}
        <a href={SCHEDULE_SOURCE.url} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          ESPN
        </a>
        . Snapshot generated {new Date(SCHEDULE_GENERATED_AT).toISOString().slice(0, 16).replace("T", " ")} UTC. For
        live scores open the homepage scoreboard or a box-score link above. Times are US Eastern; ESPN groups games
        by the ET calendar date.
      </p>
    </main>
  );
}
