"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type DirectoryPlayer = {
  slug: string;
  name: string;
  pos: string;
  salary: number;
  years: number;
  teamId: string;
  teamAbbr: string;
  teamName: string;
};

export type DirectoryTeamGroup = {
  id: string;
  abbr: string;
  fullName: string;
  players: DirectoryPlayer[];
};

type PosFilter = "ALL" | "G" | "F" | "C";
type SortMode = "team" | "salary" | "name";

function matchesPos(pos: string, filter: PosFilter): boolean {
  if (filter === "ALL") return true;
  if (filter === "C") return pos.startsWith("C");
  if (filter === "G") return pos.includes("G");
  return pos.includes("F") && !pos.includes("G");
}

export default function PlayersDirectory({
  groups,
  allPlayers,
}: {
  groups: DirectoryTeamGroup[];
  allPlayers: DirectoryPlayer[];
}) {
  const [query, setQuery] = useState("");
  const [posFilter, setPosFilter] = useState<PosFilter>("ALL");
  const [sortMode, setSortMode] = useState<SortMode>("team");

  const hasFilter = query.trim().length > 0 || posFilter !== "ALL" || sortMode !== "team";

  const filteredList = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allPlayers.filter((p) => {
      if (!matchesPos(p.pos, posFilter)) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.teamName.toLowerCase().includes(q) ||
        p.teamAbbr.toLowerCase().includes(q)
      );
    });
    if (sortMode === "salary") {
      return [...list].sort((a, b) => b.salary - a.salary || a.name.localeCompare(b.name));
    }
    if (sortMode === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [allPlayers, posFilter, query, sortMode]);

  return (
    <>
      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-[220px] flex-1">
            <label htmlFor="player-search" className="sr-only">
              Search players or teams
            </label>
            <input
              id="player-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search player or team (e.g. Tatum, Celtics, BOS)..."
              className="input"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by position">
            {(
              [
                ["ALL", "All"],
                ["G", "Guards"],
                ["F", "Forwards"],
                ["C", "Centers"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setPosFilter(val)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  posFilter === val
                    ? "bg-court text-white"
                    : "border border-gray-200 bg-gray-50 text-gray-600 hover:border-court"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <label htmlFor="player-sort" className="text-xs font-semibold text-gray-500">
              View:
            </label>
            <select
              id="player-sort"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-court focus:outline-none"
            >
              <option value="team">Grouped by team</option>
              <option value="salary">Highest salary</option>
              <option value="name">Name (A–Z)</option>
            </select>
          </div>
        </div>
      </div>

      {!hasFilter ? (
        <>
          <nav aria-label="Jump to team" className="mt-6 flex flex-wrap gap-2 border-y border-gray-200 py-4">
            {groups.map((team) => (
              <a
                key={team.id}
                href={`#${team.id}`}
                className="rounded-md bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-600 hover:bg-orange-50 hover:text-court"
              >
                {team.abbr}
                <span className="sr-only"> {team.fullName}</span>
              </a>
            ))}
          </nav>

          {groups.map((team) => (
            <section key={team.id} id={team.id} className="mt-10 scroll-mt-24">
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="text-xl font-bold text-ink">
                  <Link href={`/teams/${team.id}`} className="hover:text-court">
                    {team.fullName}
                  </Link>
                </h2>
                <span className="text-xs text-gray-500">
                  {team.players.length} {team.players.length === 1 ? "player" : "players"}
                </span>
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {team.players.map((player) => (
                  <li key={player.slug}>
                    <Link
                      href={`/players/${player.slug}`}
                      className="card flex items-center justify-between gap-3 p-3 text-sm transition hover:border-court hover:shadow"
                    >
                      <span className="min-w-0">
                        <strong className="block truncate text-ink">{player.name}</strong>
                        <span className="text-xs text-gray-500">{player.pos}</span>
                      </span>
                      <span className="shrink-0 text-xs font-semibold tabular-nums text-gray-600">
                        ${player.salary.toFixed(2)}M
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      ) : (
        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between text-xs text-gray-500">
            <span>
              Showing {filteredList.length} matching {filteredList.length === 1 ? "player" : "players"}
            </span>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setPosFilter("ALL");
                setSortMode("team");
              }}
              className="font-semibold text-court hover:underline"
            >
              Reset filters
            </button>
          </div>

          {filteredList.length === 0 ? (
            <div className="card p-8 text-center text-sm text-gray-500">
              No players matched your filter. Try a different name, team abbreviation, or position.
            </div>
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {filteredList.map((player) => (
                <li key={player.slug}>
                  <Link
                    href={`/players/${player.slug}`}
                    className="card flex items-center justify-between gap-3 p-3 text-sm transition hover:border-court hover:shadow"
                  >
                    <span className="min-w-0">
                      <strong className="block truncate text-ink">{player.name}</strong>
                      <span className="text-xs text-gray-500">
                        {player.teamAbbr} · {player.pos} · {player.years} yr
                      </span>
                    </span>
                    <span className="shrink-0 text-xs font-semibold tabular-nums text-gray-600">
                      ${player.salary.toFixed(2)}M
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </>
  );
}
