import {
  type Team, type Player, LEAGUE, apronStatus, teamSalary,
} from "./salary-data";
import {
  type TradeProposal, type RuleCheck, evaluateTrade, maxIncoming, isApron,
} from "./trade-rules";

/**
 * Bounded trade-deal finder.
 *
 * A full 2^12 x 2^12 search per pair of teams would be far too slow in a
 * browser, so we only enumerate 1-for-1, 2-for-1 and 1-for-2 packages. Those
 * cover the common headline deals and stay cheap enough to run on every
 * opponent. Each candidate is pre-filtered on salary matching and apron hard
 * caps before the full rule engine runs.
 */
export type ProposalGoal = "balanced" | "cut-payroll" | "add-talent";

export type GeneratedProposal = {
  id: string;
  partner: Team;
  out: Player[];
  incoming: Player[];
  salaryOut: number;
  salaryIn: number;
  before: number;
  after: number;
  partnerBefore: number;
  partnerAfter: number;
  warnings: RuleCheck[];
  score: number;
  goal: ProposalGoal;
};

type Option = { players: Player[]; salary: number; key: string };

function subsets(players: Player[]): Option[] {
  const out: Option[] = [];
  for (const p of players) out.push({ players: [p], salary: p.salary, key: p.id });
  for (let i = 0; i < players.length; i += 1) {
    for (let j = i + 1; j < players.length; j += 1) {
      const pair = [players[i], players[j]];
      out.push({
        players: pair,
        salary: pair[0].salary + pair[1].salary,
        key: `${pair[0].id}+${pair[1].id}`,
      });
    }
  }
  return out;
}

function withinRoster(team: Team, out: Player[], incoming: Player[]): boolean {
  const size = team.players.length - out.length + incoming.length;
  return size >= LEAGUE.minRoster && size <= LEAGUE.maxRoster;
}

/**
 * @param teams all 30 teams with their listed top contracts
 * @param teamId the team the visitor is managing
 * @param goal how to rank proposals
 * @param targetPlayerId optional player the visitor wants to acquire
 */
export function generateProposals(
  teams: Team[],
  teamId: string,
  goal: ProposalGoal = "balanced",
  targetPlayerId?: string,
  limit = 12,
): GeneratedProposal[] {
  const mine = teams.find((t) => t.id === teamId);
  if (!mine) return [];

  const mySalary = teamSalary(mine);
  const myStatus = apronStatus(mySalary, LEAGUE);
  const myCap = myStatus === "second_apron" ? LEAGUE.secondApron : myStatus === "first_apron" ? LEAGUE.firstApron : null;
  const myOptions = subsets(mine.players);
  const results: GeneratedProposal[] = [];

  for (const partner of teams) {
    if (partner.id === mine.id) continue;
    const partnerSalary = teamSalary(partner);
    const partnerStatus = apronStatus(partnerSalary, LEAGUE);
    const partnerCap =
      partnerStatus === "second_apron" ? LEAGUE.secondApron : partnerStatus === "first_apron" ? LEAGUE.firstApron : null;
    const partnerOptions = subsets(partner.players).filter(
      (option) => !targetPlayerId || option.players.some((p) => p.id === targetPlayerId),
    );
    if (!partnerOptions.length) continue;

    const perPartner: GeneratedProposal[] = [];
    for (const out of myOptions) {
      for (const incoming of partnerOptions) {
        // Cheap pre-filter before the full rule engine.
        if (incoming.salary > maxIncoming(out.salary, isApron(myStatus), LEAGUE) + 0.001) continue;
        if (out.salary > maxIncoming(incoming.salary, isApron(partnerStatus), LEAGUE) + 0.001) continue;
        const after = mySalary - out.salary + incoming.salary;
        const partnerAfter = partnerSalary - incoming.salary + out.salary;
        if (myCap && after > myCap + 0.001) continue;
        if (partnerCap && partnerAfter > partnerCap + 0.001) continue;
        if (!withinRoster(mine, out.players, incoming.players)) continue;
        if (!withinRoster(partner, incoming.players, out.players)) continue;

        const proposal: TradeProposal = {
          teamA: {
            teamId: mine.id,
            playerIds: out.players.map((p) => p.id),
            cash: 0,
            firstPicks: 0,
            secondPicks: 0,
            conditions: [],
          },
          teamB: {
            teamId: partner.id,
            playerIds: incoming.players.map((p) => p.id),
            cash: 0,
            firstPicks: 0,
            secondPicks: 0,
            conditions: [],
          },
        };
        const result = evaluateTrade(teams, proposal, LEAGUE);
        if (!result.legal) continue;

        const delta = after - mySalary;
        const mismatch = Math.abs(out.salary - incoming.salary);
        const warningCount = result.checks.filter((c) => c.status === "warning").length;
        const star = Math.max(...incoming.players.map((p) => p.salary));
        const score =
          goal === "cut-payroll"
            ? -delta * 10 - mismatch - warningCount * 2
            : goal === "add-talent"
              ? star * 4 - mismatch * 1.5 - warningCount * 2
              : 40 - mismatch * 2 - (out.players.length + incoming.players.length) * 2 - warningCount * 3;

        perPartner.push({
          id: `${mine.id}-${partner.id}-${out.key}-${incoming.key}`,
          partner,
          out: out.players,
          incoming: incoming.players,
          salaryOut: out.salary,
          salaryIn: incoming.salary,
          before: mySalary,
          after,
          partnerBefore: partnerSalary,
          partnerAfter,
          warnings: result.checks.filter((c) => c.status === "warning" || c.status === "info"),
          score,
          goal,
        });
      }
    }

    // One best deal per opponent: a list of 12 different partners is far more
    // useful than twelve near-identical variants of the same trade.
    perPartner.sort((a, b) => b.score - a.score);
    results.push(...perPartner.slice(0, 1));
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
