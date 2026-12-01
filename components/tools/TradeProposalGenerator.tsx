"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  INITIAL_TEAMS, LEAGUE, STATUS_COLOR, apronStatus, teamSalary, type Team,
} from "@/lib/salary-data";
import {
  generateProposals, type GeneratedProposal, type ProposalGoal,
} from "@/lib/trade-proposals";

const GOALS: { value: ProposalGoal; label: string; hint: string }[] = [
  { value: "balanced", label: "Balanced deal", hint: "Close salary match, smaller packages" },
  { value: "cut-payroll", label: "Cut my payroll", hint: "Biggest salary reduction for your team" },
  { value: "add-talent", label: "Add the biggest name", hint: "Highest-salary player coming back" },
];

function money(value: number): string {
  return `$${value.toFixed(1)}M`;
}

function simulatorHref(proposal: GeneratedProposal, teamId: string): string {
  const params = new URLSearchParams({
    a: teamId,
    b: proposal.partner.id,
    outA: proposal.out.map((p) => p.id).join(","),
    outB: proposal.incoming.map((p) => p.id).join(","),
  });
  return `/team-salary-trade-simulator?${params.toString()}`;
}

function PlayerList({ label, players, salary }: { label: string; players: { name: string; pos: string; salary: number }[]; salary: number }) {
  return (
    <div className="min-w-0">
      <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">{label}</p>
      <ul className="mt-1.5 space-y-1 text-sm text-ink">
        {players.map((p) => (
          <li key={p.name} className="flex justify-between gap-3">
            <span className="truncate"><span className="mr-1 text-[10px] text-gray-400">{p.pos}</span>{p.name}</span>
            <span className="shrink-0 tabular-nums text-gray-500">{money(p.salary)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-1 text-xs font-semibold text-gray-500">Total {money(salary)}</p>
    </div>
  );
}

function ProposalCard({ proposal, teamId }: { proposal: GeneratedProposal; teamId: string }) {
  const delta = proposal.after - proposal.before;
  return (
    <article className="card flex flex-col p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-orange-600">Trade partner</p>
          <h3 className="mt-0.5 text-lg font-bold text-ink">{proposal.partner.city} {proposal.partner.name}</h3>
          <p className="mt-0.5 text-xs text-gray-500">{proposal.partner.abbr} · {proposal.partner.conference}ern Conference</p>
        </div>
        <Link href={simulatorHref(proposal, teamId)} className="btn-ghost shrink-0">
          Review in simulator →
        </Link>
      </div>

      <div className="mt-4 grid gap-4 rounded-lg bg-gray-50 p-3 sm:grid-cols-2">
        <PlayerList label="You send" players={proposal.out} salary={proposal.salaryOut} />
        <PlayerList label="You receive" players={proposal.incoming} salary={proposal.salaryIn} />
      </div>

      <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
        <div className="rounded-lg border border-gray-200 p-3">
          <p className="font-semibold text-ink">Your payroll</p>
          <p className="mt-1 text-gray-600">
            {money(proposal.before)} → <strong className="text-ink">{money(proposal.after)}</strong>{" "}
            <span className={delta <= 0 ? "text-green-700" : "text-orange-700"}>
              ({delta <= 0 ? "−" : "+"}{money(Math.abs(delta))})
            </span>
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 p-3">
          <p className="font-semibold text-ink">{proposal.partner.abbr} payroll</p>
          <p className="mt-1 text-gray-600">
            {money(proposal.partnerBefore)} → <strong className="text-ink">{money(proposal.partnerAfter)}</strong>
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-700">
          ✓ Passes all hard rules
        </span>
        {proposal.warnings.slice(0, 3).map((warning) => (
          <span key={warning.id} className="rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-semibold text-orange-700" title={warning.message}>
            ! {warning.title}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-gray-400">
        Salary matching and apron checks pass for both sides. Warnings are soft flags such as no-trade clauses — open the
        simulator to read every check before calling it a real offer.
      </p>
    </article>
  );
}

export default function TradeProposalGenerator() {
  const [teamId, setTeamId] = useState("bos");
  const [goal, setGoal] = useState<ProposalGoal>("balanced");
  const [targetId, setTargetId] = useState("");

  const team = INITIAL_TEAMS.find((t) => t.id === teamId) ?? INITIAL_TEAMS[0];
  const salary = teamSalary(team);
  const status = apronStatus(salary, LEAGUE);
  const otherTeams: Team[] = INITIAL_TEAMS.filter((t) => t.id !== teamId);

  const proposals = useMemo(
    () => generateProposals(INITIAL_TEAMS, teamId, goal, targetId || undefined),
    [teamId, goal, targetId],
  );

  const targetName = targetId
    ? INITIAL_TEAMS.flatMap((t) => t.players).find((p) => p.id === targetId)?.name
    : null;

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="proposal-team">Your team</label>
          <select id="proposal-team" className="input" value={teamId} onChange={(e) => { setTeamId(e.target.value); setTargetId(""); }}>
            {INITIAL_TEAMS.map((t) => (
              <option key={t.id} value={t.id}>{t.city} {t.name} ({t.abbr})</option>
            ))}
          </select>
          <p className="mt-2 text-xs text-gray-500">
            {money(salary)} listed payroll ·{" "}
            <span className={`rounded-full px-2 py-0.5 font-semibold ${STATUS_COLOR[status]}`}>{status.replace("_", " ")}</span>
          </p>
        </div>
        <div>
          <label className="label" htmlFor="proposal-goal">What are you trying to do?</label>
          <select id="proposal-goal" className="input" value={goal} onChange={(e) => setGoal(e.target.value as ProposalGoal)}>
            {GOALS.map((g) => <option key={g.value} value={g.value}>{g.label} — {g.hint}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="label" htmlFor="proposal-target">Target a specific player (optional)</label>
        <select id="proposal-target" className="input" value={targetId} onChange={(e) => setTargetId(e.target.value)}>
          <option value="">Any available player — show me the best fits</option>
          {otherTeams.map((t) => (
            <optgroup key={t.id} label={`${t.city} ${t.name}`}>
              {t.players.map((p) => (
                <option key={p.id} value={p.id}>{p.name} · {money(p.salary)}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 pt-4">
        <div>
          <h2 className="text-lg font-bold text-ink">
            {targetName ? `Fits for ${targetName}` : "Suggested trades"}
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            {proposals.length} legal {proposals.length === 1 ? "proposal" : "proposals"} from the listed top contracts, ranked for your goal.
          </p>
        </div>
        <Link href="/team-salary-trade-simulator" className="text-sm font-semibold text-court hover:underline">
          Build my own trade →
        </Link>
      </div>

      {proposals.length > 0 ? (
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {proposals.map((proposal) => (
            <ProposalCard key={proposal.id} proposal={proposal} teamId={teamId} />
          ))}
        </div>
      ) : (
        <div className="card mt-4 p-8 text-center">
          <p className="text-lg font-bold text-ink">No clean fit in the listed contracts</p>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-gray-600">
            Try another goal, clear the target player, or open the trade simulator and adjust salaries and picks by hand.
            This tool only searches the top 10–12 contracts published for each team, so a deal using a smaller salary or a
            trade exception will not appear here.
          </p>
        </div>
      )}

      <p className="mt-5 text-xs leading-relaxed text-gray-400">
        Proposals are salary-cap exercises, not reports of real talks. They use the {LEAGUE.season} thresholds and
        HoopsHype salary snapshots, and apply the headline CBA rules in our rule engine. Real trades also involve base-year
        compensation, trade exceptions, the Stepien rule and other clauses modeled here. Verify every offer against official sources.
      </p>
    </div>
  );
}
