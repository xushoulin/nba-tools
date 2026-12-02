"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { PLAYER_PROFILES, type PlayerProfile } from "@/lib/player-profiles";

type Player = { id: number; name: string; value: string };
const newPlayer = (name = "", value = ""): Player => ({
  id: Date.now() + Math.random(),
  name,
  value,
});

const ALL_PLAYERS = Object.values(PLAYER_PROFILES).sort(
  (a, b) => b.salary - a.salary || a.name.localeCompare(b.name),
);

/** Estimate a 0-10 fantasy value baseline from recent/career box-score averages. */
function estimateFantasyValue(p: PlayerProfile): string {
  const latest = p.seasons[p.seasons.length - 1];
  const ppg = latest?.[4] ?? p.career?.[2] ?? 10;
  const rpg = latest?.[5] ?? p.career?.[3] ?? 3.5;
  const apg = latest?.[6] ?? p.career?.[4] ?? 2.0;
  const fg = latest?.[7] ?? 45;
  const raw = (ppg * 0.22 + rpg * 0.25 + apg * 0.32 + (fg - 40) * 0.06);
  const clamped = Math.max(1.5, Math.min(9.9, raw));
  return clamped.toFixed(1);
}

function initialTrade(): { sideA: Player[]; sideB: Player[] } {
  const luka = PLAYER_PROFILES["luka-doncic"];
  const jalen = PLAYER_PROFILES["jalen-brunson"];
  const jaylen = PLAYER_PROFILES["jaylen-brown"];
  if (luka && jalen && jaylen) {
    return {
      sideA: [{ id: 1, name: luka.name, value: estimateFantasyValue(luka) }],
      sideB: [
        { id: 2, name: jalen.name, value: estimateFantasyValue(jalen) },
        { id: 3, name: jaylen.name, value: estimateFantasyValue(jaylen) },
      ],
    };
  }
  return {
    sideA: [{ id: 1, name: "Star Guard", value: "9.2" }],
    sideB: [
      { id: 2, name: "All-Star Wing", value: "7.4" },
      { id: 3, name: "Starting Forward", value: "5.8" },
    ],
  };
}

type PlayerListProps = {
  list: Player[];
  label: string;
  onAdd: () => void;
  onAddProfile: (p: PlayerProfile) => void;
  onChange: (id: number, field: "name" | "value", val: string) => void;
  onRemove: (id: number) => void;
};

function PlayerList({ list, label, onAdd, onAddProfile, onChange, onRemove }: PlayerListProps) {
  const [query, setQuery] = useState("");
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_PLAYERS.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 5);
  }, [query]);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className="font-bold text-ink">{label}</h3>
        <button type="button" className="btn-ghost text-xs" onClick={onAdd}>
          + Custom row
        </button>
      </div>

      <div className="mb-3">
        <input
          className="input text-xs"
          placeholder="Search NBA player to auto-fill value..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {matches.length > 0 && (
          <ul className="mt-1 divide-y divide-gray-100 rounded-lg border border-gray-200 bg-white shadow-sm">
            {matches.map((p) => (
              <li key={p.slug}>
                <button
                  type="button"
                  onClick={() => {
                    onAddProfile(p);
                    setQuery("");
                  }}
                  className="flex w-full items-center justify-between px-3 py-1.5 text-left text-xs hover:bg-orange-50"
                >
                  <span className="font-semibold text-ink">{p.name}</span>
                  <span className="tabular-nums text-gray-500">Est. {estimateFantasyValue(p)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-2">
        {list.map((p) => (
          <div key={p.id} className="flex items-center gap-2">
            <input
              className="input flex-1"
              placeholder="Player name"
              value={p.name}
              onChange={(e) => onChange(p.id, "name", e.target.value)}
            />
            <div className="w-20">
              <input
                className="input text-right"
                placeholder="0.0"
                value={p.value}
                onChange={(e) => onChange(p.id, "value", e.target.value)}
                inputMode="decimal"
              />
            </div>
            <button
              type="button"
              className="px-2 text-gray-400 hover:text-red-500"
              aria-label="Remove player"
              onClick={() => onRemove(p.id)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FantasyTradeAnalyzer() {
  const init = useMemo(() => initialTrade(), []);
  const [a, setA] = useState<Player[]>(init.sideA);
  const [b, setB] = useState<Player[]>(init.sideB);
  const [waiverValue, setWaiverValue] = useState("3.5");
  const [copied, setCopied] = useState(false);

  const updateA = useCallback((id: number, field: "name" | "value", val: string) => {
    setA((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: val } : p)));
  }, []);
  const updateB = useCallback((id: number, field: "name" | "value", val: string) => {
    setB((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: val } : p)));
  }, []);
  const addA = useCallback(() => setA((prev) => [...prev, newPlayer()]), []);
  const addB = useCallback(() => setB((prev) => [...prev, newPlayer()]), []);
  const addProfileA = useCallback(
    (p: PlayerProfile) => setA((prev) => [...prev, newPlayer(p.name, estimateFantasyValue(p))]),
    [],
  );
  const addProfileB = useCallback(
    (p: PlayerProfile) => setB((prev) => [...prev, newPlayer(p.name, estimateFantasyValue(p))]),
    [],
  );
  const removeA = useCallback((id: number) => setA((prev) => prev.filter((p) => p.id !== id)), []);
  const removeB = useCallback((id: number) => setB((prev) => prev.filter((p) => p.id !== id)), []);

  const rawA = a.reduce((s, p) => s + (parseFloat(p.value) || 0), 0);
  const rawB = b.reduce((s, p) => s + (parseFloat(p.value) || 0), 0);

  const countA = a.filter((p) => p.name.trim() || parseFloat(p.value) > 0).length;
  const countB = b.filter((p) => p.name.trim() || parseFloat(p.value) > 0).length;
  const spotGap = countB - countA;
  const waiverNum = Math.max(0, parseFloat(waiverValue) || 0);

  // Side receiving fewer players opens roster spots for waiver/streaming pickups.
  const effA = rawA + (spotGap > 0 ? spotGap * waiverNum : 0);
  const effB = rawB + (spotGap < 0 ? Math.abs(spotGap) * waiverNum : 0);

  const diff = effA - effB;
  const winner = Math.abs(diff) < 0.15 ? "Even deal" : diff > 0 ? "Side A wins" : "Side B wins";

  const copyVerdict = async () => {
    const fmtSide = (list: Player[]) =>
      list.filter((p) => p.name.trim()).map((p) => `${p.name} (${p.value || "0"})`).join(" + ") || "None";
    const lines = [
      "Fantasy Basketball Trade Analysis (NBA Tools)",
      `Side A receives: ${fmtSide(a)} | Raw ${rawA.toFixed(1)} / Effective ${effA.toFixed(1)}`,
      `Side B receives: ${fmtSide(b)} | Raw ${rawB.toFixed(1)} / Effective ${effB.toFixed(1)}`,
      `Waiver streaming spot value: ${waiverNum.toFixed(1)}`,
      `Verdict: ${winner}`,
      "https://nba.shoulin.shop/fantasy-trade-analyzer",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-600">
          Search NBA players to auto-estimate 0–10 fantasy values from{" "}
          <Link href="/players" className="font-semibold text-court hover:underline">
            our 355 player profiles
          </Link>
          , or adjust any value manually for your league settings.
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor="waiver-spot" className="text-xs font-semibold text-gray-600">
            Streaming spot value:
          </label>
          <input
            id="waiver-spot"
            className="input w-16 py-1 text-right text-xs"
            value={waiverValue}
            onChange={(e) => setWaiverValue(e.target.value)}
            inputMode="decimal"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 p-4">
          <PlayerList
            list={a}
            label="Side A receives"
            onAdd={addA}
            onAddProfile={addProfileA}
            onChange={updateA}
            onRemove={removeA}
          />
        </div>
        <div className="rounded-xl border border-gray-200 p-4">
          <PlayerList
            list={b}
            label="Side B receives"
            onAdd={addB}
            onAddProfile={addProfileB}
            onChange={updateB}
            onRemove={removeB}
          />
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-gray-50 p-5">
        <div className="mb-3 flex justify-end">
          <button type="button" onClick={copyVerdict} className="btn-ghost text-xs">
            {copied ? "Copied verdict!" : "Copy trade verdict"}
          </button>
        </div>
        <div className="grid grid-cols-3 items-center gap-3 text-center">
          <div>
            <div className="text-xs text-gray-500">Side A effective</div>
            <div className="text-2xl font-extrabold tabular-nums text-ink">{effA.toFixed(1)}</div>
            <div className="text-[11px] text-gray-400">
              Raw {rawA.toFixed(1)}
              {spotGap > 0 ? ` + ${spotGap} stream` : ""}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500">Verdict</div>
            <div className={`text-lg font-extrabold ${winner === "Even deal" ? "text-gray-600" : "text-court"}`}>
              {winner}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500">Side B effective</div>
            <div className="text-2xl font-extrabold tabular-nums text-ink">{effB.toFixed(1)}</div>
            <div className="text-[11px] text-gray-400">
              Raw {rawB.toFixed(1)}
              {spotGap < 0 ? ` + ${Math.abs(spotGap)} stream` : ""}
            </div>
          </div>
        </div>
        <div className="mt-5">
          <div className="mb-1 flex justify-between text-xs text-gray-500">
            <span>A advantage</span>
            <span>B advantage</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-blue-200">
            <div
              className="h-full bg-orange-500 transition-all"
              style={{ width: `${(effA / Math.max(0.1, effA + effB)) * 100}%` }}
            />
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-gray-400">
          In 2-for-1 deals, the side receiving fewer players gains an open roster slot for streaming or waiver pickups (included in effective total above).
        </p>
      </div>
    </div>
  );
}
