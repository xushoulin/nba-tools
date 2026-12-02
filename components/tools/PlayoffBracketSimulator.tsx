"use client";

import { useCallback, useMemo, useState } from "react";
import TeamLogo from "@/components/teams/TeamLogo";
import { INITIAL_TEAMS, type Team } from "@/lib/salary-data";

const EAST_DEFAULTS = ["bos", "cle", "nyk", "ind", "mil", "orl", "phi", "mia"];
const WEST_DEFAULTS = ["okc", "den", "min", "lal", "hou", "gsw", "dal", "sas"];

const TEAM_BY_ID = new Map(INITIAL_TEAMS.map((t) => [t.id, t]));
const EAST_TEAMS = INITIAL_TEAMS.filter((t) => t.conference === "East");
const WEST_TEAMS = INITIAL_TEAMS.filter((t) => t.conference === "West");

// Matchup order for an 8-seed bracket: (1v8), (4v5), (3v6), (2v7)
const BRACKET_PAIRS: [number, number][] = [
  [0, 7],
  [3, 4],
  [2, 5],
  [1, 6],
];

function simulateSeries(teamA: Team, seedA: number, teamB: Team, seedB: number): Team {
  const chanceA = 0.5 + (seedB - seedA) * 0.045;
  return Math.random() < Math.max(0.15, Math.min(0.85, chanceA)) ? teamA : teamB;
}

type MatchupCardProps = {
  a: { team: Team; seed: number } | null;
  b: { team: Team; seed: number } | null;
  winnerId: string | null;
  onPick: (teamId: string) => void;
};

function MatchupCard({ a, b, winnerId, onPick }: MatchupCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-2.5 shadow-sm">
      {[a, b].map((entry, idx) =>
        entry ? (
          <button
            key={`${entry.team.id}-${idx}`}
            type="button"
            onClick={() => onPick(entry.team.id)}
            className={`mb-1 last:mb-0 flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition ${
              winnerId === entry.team.id
                ? "bg-court text-white shadow-sm"
                : "text-ink hover:bg-orange-50"
            }`}
          >
            <span className="flex min-w-0 items-center gap-2">
              <TeamLogo abbr={entry.team.abbr} size={18} />
              <span className="truncate">{entry.team.name}</span>
            </span>
            <span className={`shrink-0 tabular-nums text-[11px] ${winnerId === entry.team.id ? "text-white/85" : "text-gray-400"}`}>
              #{entry.seed}
            </span>
          </button>
        ) : (
          <div
            key={idx}
            className="mb-1 last:mb-0 rounded-lg bg-gray-50 px-2.5 py-1.5 text-xs text-gray-400"
          >
            TBD
          </div>
        ),
      )}
    </div>
  );
}

type ConferenceBracketProps = {
  title: string;
  seeds: string[];
  pool: Team[];
  r1: (string | null)[];
  r2: (string | null)[];
  cf: string | null;
  onSwapSeed: (seedIndex: number, teamId: string) => void;
  onPickR1: (slot: number, teamId: string) => void;
  onPickR2: (slot: number, teamId: string) => void;
  onPickCF: (teamId: string) => void;
};

function ConferenceBracket({
  title,
  seeds,
  pool,
  r1,
  r2,
  cf,
  onSwapSeed,
  onPickR1,
  onPickR2,
  onPickCF,
}: ConferenceBracketProps) {
  const seedOf = useMemo(() => {
    const map = new Map<string, number>();
    seeds.forEach((id, i) => map.set(id, i + 1));
    return map;
  }, [seeds]);

  const entryFor = (id: string | null): { team: Team; seed: number } | null => {
    if (!id) return null;
    const team = TEAM_BY_ID.get(id);
    if (!team) return null;
    return { team, seed: seedOf.get(id) ?? 1 };
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-extrabold text-ink">{title}</h3>
        <span className="text-xs text-gray-500">Click teams to advance · swap seeds below</span>
      </div>

      {/* Seed customizer */}
      <details className="mb-4 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5">
        <summary className="cursor-pointer text-xs font-semibold text-gray-600 hover:text-court">
          Customize #1–#8 {title.split(" ")[0]} seeds
        </summary>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {seeds.map((teamId, i) => (
            <label key={i} className="text-xs">
              <span className="mb-1 block font-semibold text-gray-500">Seed #{i + 1}</span>
              <select
                value={teamId}
                onChange={(e) => onSwapSeed(i, e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs font-medium text-ink focus:border-court focus:outline-none"
              >
                {pool.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.abbr} · {t.name}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </details>

      {/* 3 conference rounds */}
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <p className="mb-2 text-center text-[11px] font-bold uppercase tracking-wide text-gray-500">
            First Round (Bo7)
          </p>
          <div className="space-y-2.5">
            {BRACKET_PAIRS.map(([aIdx, bIdx], slot) => (
              <MatchupCard
                key={slot}
                a={entryFor(seeds[aIdx])}
                b={entryFor(seeds[bIdx])}
                winnerId={r1[slot]}
                onPick={(id) => onPickR1(slot, id)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-center text-[11px] font-bold uppercase tracking-wide text-gray-500">
            Conf. Semifinals
          </p>
          <div className="space-y-4 md:mt-6">
            <MatchupCard
              a={entryFor(r1[0])}
              b={entryFor(r1[1])}
              winnerId={r2[0]}
              onPick={(id) => onPickR2(0, id)}
            />
            <MatchupCard
              a={entryFor(r1[2])}
              b={entryFor(r1[3])}
              winnerId={r2[1]}
              onPick={(id) => onPickR2(1, id)}
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-center text-[11px] font-bold uppercase tracking-wide text-gray-500">
            Conf. Finals
          </p>
          <div className="md:mt-20">
            <MatchupCard
              a={entryFor(r2[0])}
              b={entryFor(r2[1])}
              winnerId={cf}
              onPick={onPickCF}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PlayoffBracketSimulator() {
  const [eastSeeds, setEastSeeds] = useState<string[]>(EAST_DEFAULTS);
  const [westSeeds, setWestSeeds] = useState<string[]>(WEST_DEFAULTS);

  const [eastR1, setEastR1] = useState<(string | null)[]>([null, null, null, null]);
  const [eastR2, setEastR2] = useState<(string | null)[]>([null, null]);
  const [eastChamp, setEastChamp] = useState<string | null>(null);

  const [westR1, setWestR1] = useState<(string | null)[]>([null, null, null, null]);
  const [westR2, setWestR2] = useState<(string | null)[]>([null, null]);
  const [westChamp, setWestChamp] = useState<string | null>(null);

  const [nbaChamp, setNbaChamp] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const swapSeed = useCallback((conf: "East" | "West", idx: number, nextId: string) => {
    const setter = conf === "East" ? setEastSeeds : setWestSeeds;
    setter((prev) => {
      const next = [...prev];
      const existingIdx = next.indexOf(nextId);
      if (existingIdx !== -1 && existingIdx !== idx) {
        next[existingIdx] = next[idx];
      }
      next[idx] = nextId;
      return next;
    });
    if (conf === "East") {
      setEastR1([null, null, null, null]);
      setEastR2([null, null]);
      setEastChamp(null);
    } else {
      setWestR1([null, null, null, null]);
      setWestR2([null, null]);
      setWestChamp(null);
    }
    setNbaChamp(null);
  }, []);

  const pickR1 = useCallback((conf: "East" | "West", slot: number, teamId: string) => {
    if (conf === "East") {
      setEastR1((prev) => {
        const next = [...prev];
        next[slot] = teamId;
        return next;
      });
      setEastR2((prev) => {
        const next = [...prev];
        next[Math.floor(slot / 2)] = null;
        return next;
      });
      setEastChamp(null);
    } else {
      setWestR1((prev) => {
        const next = [...prev];
        next[slot] = teamId;
        return next;
      });
      setWestR2((prev) => {
        const next = [...prev];
        next[Math.floor(slot / 2)] = null;
        return next;
      });
      setWestChamp(null);
    }
    setNbaChamp(null);
  }, []);

  const pickR2 = useCallback((conf: "East" | "West", slot: number, teamId: string) => {
    if (conf === "East") {
      setEastR2((prev) => {
        const next = [...prev];
        next[slot] = teamId;
        return next;
      });
      setEastChamp(null);
    } else {
      setWestR2((prev) => {
        const next = [...prev];
        next[slot] = teamId;
        return next;
      });
      setWestChamp(null);
    }
    setNbaChamp(null);
  }, []);

  const pickCF = useCallback((conf: "East" | "West", teamId: string) => {
    if (conf === "East") setEastChamp(teamId);
    else setWestChamp(teamId);
    setNbaChamp(null);
  }, []);

  const simConference = (seeds: string[]) => {
    const seedOf = new Map<string, number>();
    seeds.forEach((id, i) => seedOf.set(id, i + 1));

    const r1 = BRACKET_PAIRS.map(([aIdx, bIdx]) => {
      const a = TEAM_BY_ID.get(seeds[aIdx])!;
      const b = TEAM_BY_ID.get(seeds[bIdx])!;
      return simulateSeries(a, aIdx + 1, b, bIdx + 1).id;
    });

    const r2 = [
      simulateSeries(TEAM_BY_ID.get(r1[0])!, seedOf.get(r1[0])!, TEAM_BY_ID.get(r1[1])!, seedOf.get(r1[1])!).id,
      simulateSeries(TEAM_BY_ID.get(r1[2])!, seedOf.get(r1[2])!, TEAM_BY_ID.get(r1[3])!, seedOf.get(r1[3])!).id,
    ];

    const cf = simulateSeries(TEAM_BY_ID.get(r2[0])!, seedOf.get(r2[0])!, TEAM_BY_ID.get(r2[1])!, seedOf.get(r2[1])!).id;
    return { r1, r2, cf, seedOf };
  };

  const autoSimulate = useCallback(() => {
    const east = simConference(eastSeeds);
    const west = simConference(westSeeds);
    setEastR1(east.r1);
    setEastR2(east.r2);
    setEastChamp(east.cf);
    setWestR1(west.r1);
    setWestR2(west.r2);
    setWestChamp(west.cf);
    const winner = simulateSeries(
      TEAM_BY_ID.get(east.cf)!,
      east.seedOf.get(east.cf)!,
      TEAM_BY_ID.get(west.cf)!,
      west.seedOf.get(west.cf)!,
    );
    setNbaChamp(winner.id);
    setCopied(false);
  }, [eastSeeds, westSeeds]);

  const resetAll = useCallback(() => {
    setEastR1([null, null, null, null]);
    setEastR2([null, null]);
    setEastChamp(null);
    setWestR1([null, null, null, null]);
    setWestR2([null, null]);
    setWestChamp(null);
    setNbaChamp(null);
    setCopied(false);
  }, []);

  const eastChampionTeam = eastChamp ? TEAM_BY_ID.get(eastChamp) ?? null : null;
  const westChampionTeam = westChamp ? TEAM_BY_ID.get(westChamp) ?? null : null;
  const nbaChampionTeam = nbaChamp ? TEAM_BY_ID.get(nbaChamp) ?? null : null;

  const copySummary = async () => {
    const teamLabel = (id: string | null) => {
      const t = id ? TEAM_BY_ID.get(id) : null;
      return t ? `${t.city} ${t.name}` : "TBD";
    };
    const lines = [
      "2026-27 NBA Playoff Bracket (NBA Tools)",
      `Eastern Conference Finals winner: ${teamLabel(eastChamp)}`,
      `Western Conference Finals winner: ${teamLabel(westChamp)}`,
      `NBA Champion: ${teamLabel(nbaChamp)}`,
      "Simulate yours: https://nba.shoulin.shop/playoff-bracket-simulator",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-600">
          Pick winners across all 16 playoff teams and 4 rounds, or simulate the full bracket with seed-weighted upset odds.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={autoSimulate} className="btn-primary whitespace-nowrap text-sm">
            🎲 Simulate 16-team bracket
          </button>
          <button type="button" onClick={resetAll} className="btn-ghost whitespace-nowrap text-sm">
            Reset
          </button>
          <button type="button" onClick={copySummary} className="btn-ghost whitespace-nowrap text-sm">
            {copied ? "Copied summary!" : "Copy bracket summary"}
          </button>
        </div>
      </div>

      {/* Eastern & Western Brackets */}
      <div className="space-y-5">
        <ConferenceBracket
          title="Eastern Conference Bracket"
          seeds={eastSeeds}
          pool={EAST_TEAMS}
          r1={eastR1}
          r2={eastR2}
          cf={eastChamp}
          onSwapSeed={(i, id) => swapSeed("East", i, id)}
          onPickR1={(slot, id) => pickR1("East", slot, id)}
          onPickR2={(slot, id) => pickR2("East", slot, id)}
          onPickCF={(id) => pickCF("East", id)}
        />
        <ConferenceBracket
          title="Western Conference Bracket"
          seeds={westSeeds}
          pool={WEST_TEAMS}
          r1={westR1}
          r2={westR2}
          cf={westChamp}
          onSwapSeed={(i, id) => swapSeed("West", i, id)}
          onPickR1={(slot, id) => pickR1("West", slot, id)}
          onPickR2={(slot, id) => pickR2("West", slot, id)}
          onPickCF={(id) => pickCF("West", id)}
        />
      </div>

      {/* NBA Finals */}
      <div className="rounded-2xl border border-orange-200 bg-orange-50/50 p-5">
        <div className="grid items-center gap-5 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-orange-700">Round 4 · NBA Finals (Bo7)</p>
            <h3 className="mt-1 text-lg font-extrabold text-ink">Championship Matchup</h3>
            <div className="mt-3">
              <MatchupCard
                a={
                  eastChampionTeam
                    ? { team: eastChampionTeam, seed: Math.max(1, eastSeeds.indexOf(eastChampionTeam.id) + 1) }
                    : null
                }
                b={
                  westChampionTeam
                    ? { team: westChampionTeam, seed: Math.max(1, westSeeds.indexOf(westChampionTeam.id) + 1) }
                    : null
                }
                winnerId={nbaChamp}
                onPick={(id) => setNbaChamp(id)}
              />
            </div>
          </div>

          {nbaChampionTeam ? (
            <div className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 p-6 text-center text-white shadow-lg">
              <div className="rounded-2xl bg-white/95 p-2.5 shadow">
                <TeamLogo abbr={nbaChampionTeam.abbr} size={48} />
              </div>
              <div className="mt-3 text-xs font-bold uppercase tracking-widest opacity-90">🏆 NBA Champion</div>
              <div className="mt-1 text-2xl font-extrabold">
                {nbaChampionTeam.city} {nbaChampionTeam.name}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-orange-200 bg-white/70 p-6 text-center text-sm text-gray-500">
              Advance both Conference Finals winners above, then pick your NBA Champion.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
