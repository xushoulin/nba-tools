import type { Metadata } from "next";
import Link from "next/link";
import {
  formatShortScheduleDay,
  SCHEDULE_DAYS,
  SCHEDULE_GAME_COUNT,
  SCHEDULE_GENERATED_AT,
  SCHEDULE_SOURCE,
  todayScheduleKey,
  upcomingDays,
  recentDays,
} from "@/lib/schedule";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/tools";

export const metadata: Metadata = {
  title: "NBA Schedule — Today's Games & Upcoming Slate",
  description:
    "Browse the NBA schedule by day: upcoming tip-off times, matchups, venues and final scores. Every date has its own crawlable page, with games sourced from ESPN.",
  alternates: { canonical: "/schedule" },
  openGraph: {
    title: "NBA Schedule — Today's Games & Upcoming Slate",
    description: "Every NBA game on the calendar, one page per day, with scores and box-score links.",
    url: "/schedule",
    images: OG_IMAGE,
  },
};

const today = todayScheduleKey();
const upcoming = upcomingDays();
const recent = recentDays();

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "NBA Schedule",
      url: `${SITE_URL}/schedule`,
      description: "NBA games grouped by US Eastern calendar day, sourced from ESPN.",
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: SCHEDULE_DAYS.length,
        itemListElement: SCHEDULE_DAYS.map((day, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `NBA games on ${formatShortScheduleDay(day.key)}`,
          url: `${SITE_URL}/schedule/${day.key}`,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Schedule", item: `${SITE_URL}/schedule` },
      ],
    },
  ],
};

function DayCard({ dayKey, count }: { dayKey: string; count: number }) {
  const isToday = dayKey === today;
  return (
    <Link
      href={`/schedule/${dayKey}`}
      className={`card flex items-center justify-between gap-3 p-4 transition hover:-translate-y-0.5 hover:border-court hover:shadow-md ${
        isToday ? "border-orange-200 bg-orange-50/50" : ""
      }`}
    >
      <span className="text-sm font-semibold text-ink">
        {formatShortScheduleDay(dayKey)}
        {isToday && <span className="ml-2 text-xs font-bold text-orange-600">Today ET</span>}
      </span>
      <span className="shrink-0 text-xs text-gray-500">
        {count} {count === 1 ? "game" : "games"} →
      </span>
    </Link>
  );
}

export default function ScheduleIndexPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-court">Home</Link>
        <span aria-hidden>/</span>
        <span className="text-gray-700">Schedule</span>
      </nav>

      <div className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          🏀 {SCHEDULE_GAME_COUNT} games · {SCHEDULE_DAYS.length} days
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">NBA schedule</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
          Pick a date to see that day&apos;s NBA games, tip-off times, venues and results. Each date has its own page,
          so you can jump straight to a matchup or open its box score. Games are grouped by US Eastern calendar day —
          the same convention ESPN uses — and tip-off times are printed in ET.
        </p>
        <p className="mt-2 text-xs text-gray-500">
          Snapshot generated {new Date(SCHEDULE_GENERATED_AT).toISOString().slice(0, 16).replace("T", " ")} UTC from{" "}
          <a href={SCHEDULE_SOURCE.url} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
            ESPN
          </a>
          . The homepage scoreboard is live; these dated pages refresh daily.
        </p>
      </div>

      <section>
        <h2 className="text-xl font-bold text-ink">Upcoming games</h2>
        <p className="mt-1 text-sm text-gray-600">The next two weeks of NBA action.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {upcoming.map((day) => (
            <DayCard key={day.key} dayKey={day.key} count={day.games.length} />
          ))}
        </div>
      </section>

      {recent.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-ink">Recent results</h2>
          <p className="mt-1 text-sm text-gray-600">Final scores from the past week.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {recent.map((day) => (
              <DayCard key={day.key} dayKey={day.key} count={day.games.length} />
            ))}
          </div>
        </section>
      )}

      <section className="card mt-10 p-6">
        <h2 className="text-lg font-bold text-ink">How the 2026–27 NBA schedule works</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-600">
          <p>
            Each NBA franchise plays an 82-game regular-season slate running from October through mid-April, grouped on
            this calendar by US Eastern Time (ET) tip-off dates. Most game nights feature between 3 and 12 matchups,
            while quiet dates cluster around the NBA Cup knockout break in December, the February All-Star break, and
            Thanksgiving or Christmas Eve.
          </p>
          <p>
            For fantasy basketball managers, schedule density directly drives weekly matchup volume: streaming players
            on teams with 4-game weeks or back-to-backs can swing close category matchups, especially when evaluating a
            deal in our{" "}
            <Link href="/fantasy-trade-analyzer" className="font-semibold text-court hover:underline">
              fantasy trade analyzer
            </Link>{" "}
            or checking per-game output in the{" "}
            <Link href="/fantasy-points-calculator" className="font-semibold text-court hover:underline">
              fantasy points calculator
            </Link>
            . Front offices also watch rest-disadvantage back-to-backs closely when projecting full-season win totals
            with the{" "}
            <Link href="/record-predictor" className="font-semibold text-court hover:underline">
              NBA record predictor
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="card mt-6 bg-orange-50/40 p-6">
        <h2 className="text-lg font-bold text-ink">Looking for something else?</h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-court">
          <Link href="/" className="hover:underline">Live scores →</Link>
          <Link href="/teams" className="hover:underline">All 30 teams →</Link>
          <Link href="/players" className="hover:underline">Player profiles →</Link>
          <Link href="/news" className="hover:underline">NBA news →</Link>
        </div>
      </section>
    </main>
  );
}
