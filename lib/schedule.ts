import raw from "./data/nba-schedule.json";

/**
 * Build-time snapshot of ESPN's scoreboard, grouped by ESPN's ET calendar day.
 * The browser widget on the homepage is live; these pages are the crawlable
 * counterpart, regenerated daily by the schedule workflow.
 */
export type ScheduleTeam = {
  espnAbbr: string;
  key: string;
  slug: string | null;
  name: string;
  shortName: string;
  score: number | null;
  winner: boolean;
};

export type ScheduleGame = {
  id: string;
  tipoff: string;
  state: "pre" | "in" | "post";
  statusDetail: string;
  home: ScheduleTeam;
  away: ScheduleTeam;
  venue: string | null;
  broadcast: string | null;
};

export type ScheduleDay = {
  key: string;
  games: ScheduleGame[];
  stale?: boolean;
};

type ScheduleFile = {
  source: { name: string; url: string; feed: string };
  generatedAt: string;
  count: number;
  days: ScheduleDay[];
};

const FILE = raw as unknown as ScheduleFile;

export const SCHEDULE_SOURCE = FILE.source;
export const SCHEDULE_GENERATED_AT = FILE.generatedAt;
export const SCHEDULE_DAYS: ScheduleDay[] = FILE.days || [];
export const SCHEDULE_GAME_COUNT = FILE.count ?? 0;

export function getScheduleDay(key: string): ScheduleDay | undefined {
  return SCHEDULE_DAYS.find((day) => day.key === key);
}

/** ESPN groups days in US Eastern, so "today" must be an ET date too. */
export function todayScheduleKey(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** Upcoming days first, then recent results, both in chronological order. */
export function upcomingDays(): ScheduleDay[] {
  const today = todayScheduleKey();
  return SCHEDULE_DAYS.filter((day) => day.key >= today && day.games.length > 0);
}

export function recentDays(): ScheduleDay[] {
  const today = todayScheduleKey();
  return SCHEDULE_DAYS.filter((day) => day.key < today && day.games.length > 0).reverse();
}

/** "Tuesday, December 1, 2026" from a YYYY-MM-DD key, without timezone drift. */
export function formatScheduleDay(key: string): string {
  const [year, month, day] = key.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(Date.UTC(year, month - 1, day, 12)));
}

export function formatShortScheduleDay(key: string): string {
  const [year, month, day] = key.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(Date.UTC(year, month - 1, day, 12)));
}

const ET_TIME = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/** "7:00 PM ET" — the timezone ESPN uses for its calendar day. */
export function formatTipoffET(iso: string): string {
  return `${ET_TIME.format(new Date(iso))} ET`;
}

export function gameStateLabel(game: ScheduleGame): string {
  if (game.state === "in") return "Live";
  if (game.state === "post") return "Final";
  return "Scheduled";
}
