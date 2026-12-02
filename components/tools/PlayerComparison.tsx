"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import PlayerAvatar from "@/components/teams/PlayerAvatar";
import { INITIAL_TEAMS, LEAGUE } from "@/lib/salary-data";
import { PLAYER_PROFILES, type PlayerProfile } from "@/lib/player-profiles";

const CATS = [
  { key: "pts", label: "Points", max: 40 },
  { key: "reb", label: "Rebounds", max: 20 },
  { key: "ast", label: "Assists", max: 15 },
  { key: "stl", label: "Steals", max: 4 },
  { key: "blk", label: "Blocks", max: 4 },
  { key: "tpm", label: "3-pointers", max: 8 },
  { key: "fg", label: "FG %", max: 70 },
  { key: "ft", label: "FT %", max: 100 },
] as const;

type StatKey = (typeof CATS)[number]["key"];
type Stats = Record<StatKey, string>;

const ALL_PLAYERS = Object.values(PLAYER_PROFILES).sort(
  (a, b) => b.salary - a.salary || a.name.localeCompare(b.name),
);
const TEAM_MAP = new Map(INITIAL_TEAMS.map((t) => [t.id, t]));

const PRESETS: { label: string; a: string; b: string }[] = [
  { label: "Tatum vs Doncic", a: "jayson-tatum", b: "luka-doncic" },
  { label: "SGA vs Jokic", a: "shai-gilgeous-alexander", b: "nikola-jokic" },
  { label: "Wembanyama vs Edwards", a: "victor-wembanyama", b: "anthony-edwards" },
];

function statsFromProfile(p: PlayerProfile): Stats {
  const latest = p.seasons[p.seasons.length - 1];
  const ppg = latest?.[4] ?? p.career?.[2] ?? 15;
  const rpg = latest?.[5] ?? p.career?.[3] ?? 4.5;
  const apg = latest?.[6] ?? p.career?.[4] ?? 3.5;
  const fg = latest?.[7] ?? 46.5;
  const tp = latest?.[8] ?? 35.5;
  // Estimate 3PM/STL/BLK as editable baselines when only shooting splits & counting core are in snapshot.
  const estTpm = tp > 25 ? Math.min(4.8, Math.max(0.5, (ppg * 0.08 * tp) / 36)) : 0.4;
  return {
    pts: ppg.toFixed(1),
    reb: rpg.toFixed(1),
    ast: apg.toFixed(1),
    stl: "1.1",
    blk: p.pos === "C" ? "1.4" : "0.6",
    tpm: estTpm.toFixed(1),
    fg: fg.toFixed(1),
    ft: "80.0",
  };
}

type SideProps = {
  tag: "A" | "B";
  slug: string | null;
  name: string;
  stats: Stats;
  onSelectProfile: (p: PlayerProfile) => void;
  onChangeName: (v: string) => void;
  onChangeStats: (next: Stats) => void;
};

function PlayerSide({ tag, slug, name, stats, onSelectProfile, onChangeName, onChangeStats }: SideProps) {
  const [query, setQuery] = useState("");
  const profile = slug ? PLAYER_PROFILES[slug] ?? null : null;
  const team = profile ? TEAM_MAP.get(profile.team) ?? null : null;

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_PLAYERS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (TEAM_MAP.get(p.team)?.name.toLowerCase().includes(q) ?? false) ||
        (TEAM_MAP.get(p.team)?.abbr.toLowerCase().includes(q) ?? false),
    ).slice(0, 6);
  }, [query]);

  const awardsCount = profile ? profile.awards.reduce((sum, a) => sum + a[1], 0) : 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="mb-3">
        <label className="label">Search 2026–27 NBA player ({tag})</label>
        <input
          className="input"
          placeholder="Type player or team (e.g. Tatum, LAL, Jokic)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {matches.length > 0 && (
          <ul className="mt-1.5 divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white shadow-sm">
            {matches.map((p) => {
              const t = TEAM_MAP.get(p.team);
              return (
                <li key={p.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProfile(p);
                      setQuery("");
                    }}
                    className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs hover:bg-orange-50"
                  >
                    <span className="flex items-center gap-2 font-semibold text-ink">
                      <PlayerAvatar name={p.name} teamAbbr={t?.abbr ?? "NBA"} size={22} espnId={p.id} />
                      <span>{p.name}</span>
                      <span className="text-gray-400">
                        {t?.abbr ?? ""} · {p.pos}
                      </span>
                    </span>
                    <span className="tabular-nums text-gray-500">${p.salary.toFixed(1)}M</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {profile && team && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-gray-50 p-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <PlayerAvatar name={profile.name} teamAbbr={team.abbr} size={40} espnId={profile.id} />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-ink">{profile.name}</div>
              <div className="text-xs text-gray-500">
                {team.abbr} · {profile.pos} · ${profile.salary.toFixed(2)}M ({profile.years} yr)
                {awardsCount > 0 ? ` · ${awardsCount} honours` : ""}
              </div>
            </div>
          </div>
          <Link href={`/players/${profile.slug}`} className="shrink-0 text-xs font-semibold text-court hover:underline">
            Profile →
          </Link>
        </div>
      )}

      <label className="label">Player {tag} label</label>
      <input className="input mb-3" value={name} onChange={(e) => onChangeName(e.target.value)} />

      <div className="grid grid-cols-2 gap-3">
        {CATS.map((c) => (
          <label key={c.key}>
            <span className="label">{c.label}</span>
            <input
              className="input"
              value={stats[c.key]}
              onChange={(e) => onChangeStats({ ...stats, [c.key]: e.target.value })}
              inputMode="decimal"
            />
          </label>
        ))}
      </div>
      {profile && (
        <p className="mt-2 text-[11px] text-gray-400">
          PTS/REB/AST/FG%/3P% prefilled from {profile.seasons[profile.seasons.length - 1]?.[0] ?? "career"} ESPN log; edit any field freely.
        </p>
      )}
    </div>
  );
}

export default function PlayerComparison() {
  const defaultA = PLAYER_PROFILES["jayson-tatum"] ?? ALL_PLAYERS[0];
  const defaultB = PLAYER_PROFILES["luka-doncic"] ?? ALL_PLAYERS[1];

  const [slugA, setSlugA] = useState<string | null>(defaultA.slug);
  const [slugB, setSlugB] = useState<string | null>(defaultB.slug);
  const [nameA, setNameA] = useState(defaultA.name);
  const [nameB, setNameB] = useState(defaultB.name);
  const [a, setA] = useState<Stats>(() => statsFromProfile(defaultA));
  const [b, setB] = useState<Stats>(() => statsFromProfile(defaultB));
  const [copiedMode, setCopiedMode] = useState<"link" | "summary" | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qa = params.get("a");
    const qb = params.get("b");
    if (qa && PLAYER_PROFILES[qa]) {
      const pa = PLAYER_PROFILES[qa];
      setSlugA(pa.slug);
      setNameA(pa.name);
      setA(statsFromProfile(pa));
    }
    if (qb && PLAYER_PROFILES[qb]) {
      const pb = PLAYER_PROFILES[qb];
      setSlugB(pb.slug);
      setNameB(pb.name);
      setB(statsFromProfile(pb));
    }
  }, []);

  const applyPreset = (aSlug: string, bSlug: string) => {
    const pa = PLAYER_PROFILES[aSlug];
    const pb = PLAYER_PROFILES[bSlug];
    if (pa) {
      setSlugA(pa.slug);
      setNameA(pa.name);
      setA(statsFromProfile(pa));
    }
    if (pb) {
      setSlugB(pb.slug);
      setNameB(pb.name);
      setB(statsFromProfile(pb));
    }
    setCopiedMode(null);
  };

  let scoreA = 0;
  let scoreB = 0;
  const rows = CATS.map((c) => {
    const av = parseFloat(a[c.key] || "0") || 0;
    const bv = parseFloat(b[c.key] || "0") || 0;
    scoreA += av / c.max;
    scoreB += bv / c.max;
    return { ...c, av, bv, aWin: av > bv, tie: Math.abs(av - bv) < 0.001 };
  });
  const aEdge = (scoreA / (scoreA + scoreB || 1)) * 100;

  const copyShareLink = async () => {
    const url = new URL(window.location.href);
    url.search = "";
    if (slugA) url.searchParams.set("a", slugA);
    if (slugB) url.searchParams.set("b", slugB);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedMode("link");
    } catch {
      setCopiedMode(null);
    }
  };

  const copySummary = async () => {
    const profileA = slugA ? PLAYER_PROFILES[slugA] : null;
    const profileB = slugB ? PLAYER_PROFILES[slugB] : null;
    const lines = [
      `${nameA} vs ${nameB} (${LEAGUE.season} Comparison)`,
      profileA && profileB
        ? `Salaries: $${profileA.salary.toFixed(2)}M vs $${profileB.salary.toFixed(2)}M`
        : null,
      ...rows.map((r) => `${r.label}: ${r.av} vs ${r.bv}`),
      `Overall Edge: ${nameA} ${aEdge.toFixed(0)}% | ${nameB} ${(100 - aEdge).toFixed(0)}%`,
      `https://nba.shoulin.shop/player-comparison${slugA && slugB ? `?a=${slugA}&b=${slugB}` : ""}`,
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      setCopiedMode("summary");
    } catch {
      setCopiedMode(null);
    }
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Popular matchups:</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset.a, preset.b)}
              className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-ink transition hover:border-court hover:text-court"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={copyShareLink} className="btn-ghost text-xs">
            {copiedMode === "link" ? "Link copied!" : "Copy share link"}
          </button>
          <button type="button" onClick={copySummary} className="btn-ghost text-xs">
            {copiedMode === "summary" ? "Summary copied!" : "Copy comparison"}
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <PlayerSide
          tag="A"
          slug={slugA}
          name={nameA}
          stats={a}
          onSelectProfile={(p) => {
            setSlugA(p.slug);
            setNameA(p.name);
            setA(statsFromProfile(p));
            setCopiedMode(null);
          }}
          onChangeName={(v) => {
            setSlugA(null);
            setNameA(v);
          }}
          onChangeStats={setA}
        />
        <PlayerSide
          tag="B"
          slug={slugB}
          name={nameB}
          stats={b}
          onSelectProfile={(p) => {
            setSlugB(p.slug);
            setNameB(p.name);
            setB(statsFromProfile(p));
            setCopiedMode(null);
          }}
          onChangeName={(v) => {
            setSlugB(null);
            setNameB(v);
          }}
          onChangeStats={setB}
        />
      </div>

      <div className="mt-6 rounded-xl bg-gray-50 p-5">
        <div className="mb-4 flex items-center justify-between text-sm font-bold">
          <span className="text-court">{nameA}</span>
          <span className="text-gray-500">Overall edge</span>
          <span className="text-blue-600">{nameB}</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-blue-200">
          <div className="h-full bg-court transition-all" style={{ width: `${aEdge}%` }} />
        </div>
        <div className="mt-2 text-center text-xs text-gray-500">
          {nameA} {aEdge.toFixed(0)}% · {nameB} {(100 - aEdge).toFixed(0)}%
        </div>

        <div className="mt-6 space-y-3">
          {rows.map((r) => (
            <div key={r.key} className="grid grid-cols-[1fr_80px_1fr] items-center gap-2 text-sm">
              <div>
                <div className={`text-right font-bold tabular-nums ${!r.tie && r.aWin ? "text-court" : "text-gray-700"}`}>
                  {r.av}
                </div>
                <div
                  className="ml-auto h-2 rounded-l-full bg-court transition-all"
                  style={{ width: `${Math.min(100, (r.av / r.max) * 100)}%` }}
                />
              </div>
              <div className="text-center text-xs text-gray-500">{r.label}</div>
              <div>
                <div className={`font-bold tabular-nums ${!r.tie && !r.aWin ? "text-blue-600" : "text-gray-700"}`}>
                  {r.bv}
                </div>
                <div
                  className="h-2 rounded-r-full bg-blue-500 transition-all"
                  style={{ width: `${Math.min(100, (r.bv / r.max) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
