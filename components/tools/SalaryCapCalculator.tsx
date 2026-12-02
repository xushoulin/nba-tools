"use client";

import { useState } from "react";
import { INITIAL_TEAMS, LEAGUE } from "@/lib/salary-data";

const CAP = LEAGUE.salaryCap; // 2026-27 official, $M
const TAX = LEAGUE.luxuryTax;
const APRON1 = LEAGUE.firstApron;
const APRON2 = LEAGUE.secondApron;

type Row = { id: number; name: string; salary: string };

const CUSTOM_ROWS: Row[] = [
  { id: 1, name: "Player 1", salary: "35" },
  { id: 2, name: "Player 2", salary: "28" },
  { id: 3, name: "Player 3", salary: "20" },
];

export default function SalaryCapCalculator() {
  const [selectedTeamId, setSelectedTeamId] = useState<string>("custom");
  const [cap, setCap] = useState(String(CAP));
  const [rows, setRows] = useState<Row[]>(CUSTOM_ROWS);
  const [copied, setCopied] = useState(false);

  const selectedTeam = INITIAL_TEAMS.find((t) => t.id === selectedTeamId) ?? null;

  const loadPreset = (teamId: string) => {
    setSelectedTeamId(teamId);
    setCopied(false);
    if (teamId === "custom") {
      setRows(CUSTOM_ROWS);
      return;
    }
    const team = INITIAL_TEAMS.find((t) => t.id === teamId);
    if (!team) return;
    setRows(
      team.players.map((p, idx) => ({
        id: idx + 1,
        name: p.name,
        salary: p.salary.toFixed(2),
      })),
    );
  };

  const total = rows.reduce((s, r) => s + (parseFloat(r.salary) || 0), 0);
  const capNum = parseFloat(cap) || 0;
  const space = capNum - total;
  const overTax = Math.max(0, total - TAX);

  let status = "Under the cap";
  let statusColor = "text-green-600";
  if (total >= APRON2) { status = "Over 2nd apron — severe restrictions"; statusColor = "text-red-600"; }
  else if (total >= APRON1) { status = "Over 1st apron — restrictions apply"; statusColor = "text-orange-600"; }
  else if (total > TAX) { status = "Over the tax line"; statusColor = "text-amber-600"; }
  else if (total > capNum) { status = "Over the cap (using exceptions)"; statusColor = "text-amber-600"; }

  function update(id: number, field: "name" | "salary", value: string) {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  }
  const add = () => setRows((rs) => [...rs, { id: Date.now(), name: `Player ${rs.length + 1}`, salary: "" }]);
  const remove = (id: number) => setRows((rs) => rs.filter((r) => r.id !== id));

  const copySummary = async () => {
    const label = selectedTeam ? `${selectedTeam.city} ${selectedTeam.name}` : "Custom Roster";
    const lines = [
      `${label} — 2026-27 Cap Calculation`,
      `Listed Payroll: $${total.toFixed(1)}M (Cap: $${capNum.toFixed(1)}M)`,
      `${space >= 0 ? "Cap Space" : "Over Cap"}: $${Math.abs(space).toFixed(1)}M`,
      `Status: ${status}`,
      "https://nba.shoulin.shop/salary-cap-calculator",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <div className="mb-4 rounded-xl border border-gray-200 bg-gray-50 p-3.5">
          <label htmlFor="team-preset" className="label">
            Load real 2026–27 NBA team payroll
          </label>
          <select
            id="team-preset"
            value={selectedTeamId}
            onChange={(e) => loadPreset(e.target.value)}
            className="input bg-white"
          >
            <option value="custom">Custom starter roster</option>
            {INITIAL_TEAMS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.city} {t.name} (Official cap hit: ${t.officialCapHit.toFixed(1)}M)
              </option>
            ))}
          </select>
          {selectedTeam && (
            <p className="mt-1.5 text-xs text-gray-500">
              Loaded {selectedTeam.players.length} top listed contracts. Official team cap hit is $
              {selectedTeam.officialCapHit.toFixed(1)}M (includes dead money &amp; minimum holds).
            </p>
          )}
        </div>

        <label className="label">Salary cap ($M)</label>
        <input className="input" value={cap} onChange={(e) => setCap(e.target.value)} inputMode="decimal" />
        <p className="mt-1 text-xs text-gray-400">2026–27 official cap ${CAP.toFixed(1)}M · tax ${TAX.toFixed(1)}M</p>

        <div className="mt-5 flex items-center justify-between">
          <h3 className="font-bold text-ink">Player contracts</h3>
          <button type="button" onClick={add} className="btn-ghost">+ Add player</button>
        </div>
        <div className="mt-3 space-y-2">
          {rows.map((r) => (
            <div key={r.id} className="flex items-center gap-2">
              <input className="input flex-1" value={r.name} onChange={(e) => update(r.id, "name", e.target.value)} />
              <div className="relative w-28">
                <span className="absolute left-3 top-2 text-gray-400">$</span>
                <input className="input pl-6" value={r.salary} onChange={(e) => update(r.id, "salary", e.target.value)} inputMode="decimal" />
              </div>
              <button type="button" onClick={() => remove(r.id)} aria-label="Remove" className="px-2 text-gray-400 hover:text-red-500">✕</button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-gray-50 p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h3 className="font-bold text-ink">Results</h3>
          <button type="button" onClick={copySummary} className="btn-ghost text-xs">
            {copied ? "Copied!" : "Copy summary"}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="stat-box">
            <div className="text-xs text-gray-500">Total payroll</div>
            <div className="text-xl font-extrabold tabular-nums text-ink">${total.toFixed(1)}M</div>
          </div>
          <div className="stat-box">
            <div className="text-xs text-gray-500">{space >= 0 ? "Cap space" : "Over cap"}</div>
            <div className={`text-xl font-extrabold tabular-nums ${space >= 0 ? "text-green-600" : "text-red-600"}`}>
              ${Math.abs(space).toFixed(1)}M
            </div>
          </div>
        </div>
        <div className="mt-4 rounded-lg border border-gray-200 bg-white p-4">
          <div className="text-xs text-gray-500">Cap status</div>
          <div className={`mt-1 font-bold ${statusColor}`}>{status}</div>
        </div>
        <div className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-gray-600">Tax line (${TAX.toFixed(1)}M)</span><span className="font-semibold tabular-nums">{overTax > 0 ? `+$${overTax.toFixed(1)}M over` : "Under"}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">1st apron (${APRON1.toFixed(1)}M)</span><span className="font-semibold">{total >= APRON1 ? "Exceeded" : "OK"}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">2nd apron (${APRON2.toFixed(1)}M)</span><span className="font-semibold">{total >= APRON2 ? "Exceeded" : "OK"}</span></div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-gray-400">Thresholds are the official 2026–27 NBA figures. Calculator inputs stay in your browser.</p>
      </div>
    </div>
  );
}
