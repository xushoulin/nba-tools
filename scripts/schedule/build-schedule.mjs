#!/usr/bin/env node
/**
 * Builds lib/data/nba-schedule.json from ESPN's public scoreboard feed.
 *
 * The homepage scoreboard is fetched live in the browser, which is great for
 * scores but invisible to search engines. This snapshot is the crawlable
 * counterpart: one dated page per day, generated at build time and refreshed
 * by the daily workflow. Games are grouped by ESPN's ET calendar day, so a
 * "/schedule/YYYY-MM-DD" page means that date in US Eastern time, with tip-off
 * times printed in ET as well.
 *
 * Like the news build, this script never fails a deploy: if ESPN is unreachable
 * or returns an empty slate, the existing file is kept so old URLs stay alive.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = join(ROOT, "lib", "data", "nba-schedule.json");
const FEED = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard";
const SOURCE_URL = "https://www.espn.com/nba/scoreboard";

/** Seven days of results plus two weeks ahead, which is the visible calendar. */
const PAST_DAYS = 7;
const FUTURE_DAYS = 14;

const ESPN_ALIASES = {
  GS: "gsw",
  GSW: "gsw",
  NY: "nyk",
  NYK: "nyk",
  NO: "nop",
  NOP: "nop",
  SA: "sas",
  SAS: "sas",
  UTAH: "uta",
  UTA: "uta",
  WSH: "was",
  WAS: "was",
  PHO: "phx",
  PHX: "phx",
};

const TEAM_KEYS = {
  BOS: "bos", BKN: "bkn", NYK: "nyk", PHI: "phi", TOR: "tor",
  CHI: "chi", CLE: "cle", DET: "det", IND: "ind", MIL: "mil",
  ATL: "atl", CHA: "cha", MIA: "mia", ORL: "orl", WAS: "was",
  DEN: "den", MIN: "min", OKC: "okc", POR: "por", UTA: "uta",
  GSW: "gsw", LAC: "lac", LAL: "lal", PHX: "phx", SAC: "sac",
  DAL: "dal", HOU: "hou", MEM: "mem", NOP: "nop", SAS: "sas",
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** ESPN's `dates` parameter is an ET calendar day in YYYYMMDD form. */
function compactDay(date) {
  return `${date.getUTCFullYear()}${String(date.getUTCMonth() + 1).padStart(2, "0")}${String(
    date.getUTCDate(),
  ).padStart(2, "0")}`;
}

function dayKeyFromCompact(compact) {
  return `${compact.slice(0, 4)}-${compact.slice(4, 6)}-${compact.slice(6, 8)}`;
}

function resolveTeamKey(abbr) {
  const upper = String(abbr || "").toUpperCase();
  return ESPN_ALIASES[upper] ?? TEAM_KEYS[upper] ?? null;
}

function toNumber(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

function normaliseTeam(raw) {
  const team = raw?.team;
  const espnAbbr = String(team?.abbreviation || "").toUpperCase();
  if (!espnAbbr) return null;
  const key = resolveTeamKey(espnAbbr);
  return {
    espnAbbr,
    key: key ?? espnAbbr.toLowerCase(),
    slug: key,
    name: team?.displayName || espnAbbr,
    shortName: team?.shortDisplayName || team?.name || espnAbbr,
    score: toNumber(raw?.score),
    winner: raw?.winner === true,
  };
}

function statusDetail(state, status) {
  const type = status?.type || {};
  const clock = status?.displayClock || "";
  const period = status?.period || 0;
  if (state === "post") {
    const short = String(type.shortDetail || type.detail || "").trim();
    return short.toLowerCase().startsWith("final") ? short : "Final";
  }
  if (state === "in") {
    const description = String(type.description || "").trim();
    if (/half/i.test(description)) return "Halftime";
    if (period > 0 && clock && clock !== "0:00") return `Q${period} ${clock}`;
    if (/end/i.test(description)) return `End Q${period || 1}`;
    return description || "Live";
  }
  return "Scheduled";
}

function normaliseEvent(event) {
  const competition = event?.competitions?.[0];
  if (!competition || !event?.date) return null;
  const competitors = competition.competitors || [];
  const homeRaw = competitors.find((c) => c.homeAway === "home");
  const awayRaw = competitors.find((c) => c.homeAway === "away");
  const home = normaliseTeam(homeRaw);
  const away = normaliseTeam(awayRaw);
  if (!home || !away) return null;

  const status = competition.status || event.status || {};
  const rawState = status.type?.state;
  const state = rawState === "in" || rawState === "post" ? rawState : "pre";

  // ESPN sends "0" for unplayed games; keep those blank in the snapshot so a
  // scheduled matchup never looks like a 0-0 final.
  if (state === "pre") {
    home.score = null;
    away.score = null;
  }

  return {
    id: String(event.id || `${away.espnAbbr}-${home.espnAbbr}-${event.date}`),
    tipoff: event.date,
    state,
    statusDetail: statusDetail(state, status),
    home,
    away,
    venue: competition.venue?.fullName || null,
    broadcast: competition.broadcasts?.[0]?.names?.[0] || null,
  };
}

async function fetchDay(compact, dayKey) {
  const url = `${FEED}?dates=${compact}&limit=100`;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      // No custom User-Agent: ESPN's edge rejects unknown bot agents.
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      const events = Array.isArray(payload.events) ? payload.events : [];
      const unique = new Map();
      for (const event of events) {
        if (!event?.id) continue;
        const game = normaliseEvent(event);
        if (game) unique.set(game.id, game);
      }
      const games = [...unique.values()].sort(
        (a, b) => new Date(a.tipoff).getTime() - new Date(b.tipoff).getTime(),
      );
      return { key: dayKey, games };
    } catch (err) {
      if (attempt === 3) throw err;
      await sleep(1200 * attempt);
    }
  }
  return { key: dayKey, games: [] };
}

function readExisting() {
  if (!existsSync(OUT)) return null;
  try {
    return JSON.parse(readFileSync(OUT, "utf8"));
  } catch {
    return null;
  }
}

async function main() {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const days = [];
  for (let offset = -PAST_DAYS; offset <= FUTURE_DAYS; offset += 1) {
    const date = new Date(today);
    date.setUTCDate(date.getUTCDate() + offset);
    const compact = compactDay(date);
    days.push({ compact, key: dayKeyFromCompact(compact) });
  }

  const results = [];
  const concurrency = 4;
  let index = 0;
  async function worker() {
    while (index < days.length) {
      const target = days[index++];
      try {
        results.push(await fetchDay(target.compact, target.key));
      } catch (err) {
        console.warn(`schedule: ${target.key} unavailable (${err && err.message})`);
        results.push({ key: target.key, games: [], stale: true });
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));

  results.sort((a, b) => a.key.localeCompare(b.key));
  const total = results.reduce((sum, day) => sum + day.games.length, 0);
  const existing = readExisting();
  if (total === 0 && existing?.days?.length) {
    console.warn("schedule: no games returned; keeping the existing snapshot");
    return;
  }

  // An individual day can fail while the rest succeed. Keep the last good
  // version of that day so a transient outage does not empty a live page.
  const byKey = new Map(results.map((day) => [day.key, day]));
  for (const old of existing?.days || []) {
    if (byKey.get(old.key)?.stale && old.games?.length) byKey.set(old.key, old);
  }

  const payload = {
    source: { name: "ESPN", url: SOURCE_URL, feed: FEED },
    generatedAt: new Date().toISOString(),
    count: total,
    days: [...byKey.values()].sort((a, b) => a.key.localeCompare(b.key)),
  };
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`schedule: wrote ${OUT.replace(ROOT, ".")} — ${payload.days.length} days, ${total} games`);
}

main().catch((err) => {
  console.warn(`schedule build skipped: ${err && err.message}`);
});
