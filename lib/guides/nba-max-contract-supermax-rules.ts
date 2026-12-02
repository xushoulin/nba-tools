import type { Guide } from "./types";

export const guide: Guide = {
  slug: "nba-max-contract-supermax-rules",
  title: "NBA max & supermax contracts explained (2026–27 dollar figures)",
  shortTitle: "Max & supermax contracts",
  description:
    "How NBA maximum and supermax contracts work under the 2026-27 $164.961M salary cap: 25%, 30% and 35% tiers, Bird raises, Rose Rule and supermax criteria.",
  dek:
    "NBA maximum contracts are capped at 25%, 30%, or 35% of the salary cap depending on years of service and awards. With the 2026-27 cap set at $164.961M, Year-1 starting max salaries are $41.24M, $49.49M, and $57.74M — and annual raises depend on Bird rights.",
  icon: "💎",
  published: "2026-12-02",
  updated: "2026-12-02",
  readingMinutes: 8,
  tools: ["salary-cap-calculator", "luxury-tax-calculator", "team-salary-trade-simulator"],
  takeaways: [
    "Under the 2026-27 $164.961M cap, starting maximum salaries are $41.24M (0–6 years, 25%), $49.49M (7–9 years, 30%), and $57.74M (10+ years or Supermax, 35%).",
    "Re-signing with your own team via Bird rights allows 5 years and 8% annual raises; signing elsewhere with cap space limits a player to 4 years and 5% annual raises.",
    "The Rose Rule lets a rookie-scale player jump from the 25% max to 30% ($49.49M) if he wins MVP, Defensive Player of the Year, or makes All-NBA.",
    "A Designated Veteran Player Extension (Supermax) allows an eligible 7-to-9-year star to jump straight to the 35% tier ($57.74M) — consuming 35% of the cap on a single roster slot.",
  ],
  sections: [
    {
      id: "three-tiers",
      heading: "The three max salary tiers in 2026-27",
      blocks: [
        {
          kind: "p",
          text: "A player's maximum first-year salary is set as a percentage of the league salary cap in the season the contract begins (with a small CBA calculation adjustment; using the published $164.961M cap gives the exact benchmark scale). Once Year 1 is locked, future raises are fixed percentages of Year 1 rather than recalculating against future caps.",
        },
        {
          kind: "table",
          head: ["Years of NBA service", "Cap share", "2026-27 Year-1 max", "Own team (5 yr, 8% raises)", "Outside team (4 yr, 5% raises)"],
          rows: [
            ["0–6 years", "25%", "$41.24M", "~$239.19M", "~$177.33M"],
            ["7–9 years (or Rose Rule)", "30%", "$49.49M", "~$287.03M", "~$212.80M"],
            ["10+ years (or Supermax)", "35%", "$57.74M", "~$334.87M", "~$248.27M"],
          ],
          caption:
            "Illustrative 2026-27 figures calculated directly from the $164.961M cap ($41.24M / $49.49M / $57.74M Year 1) with simple 8% (5-yr) and 5% (4-yr) CBA raises.",
        },
        {
          kind: "note",
          title: "105% of prior salary safeguard",
          text: "A player can always earn at least 105% of his previous season's salary even if that figure exceeds the standard cap-percentage tier — which occasionally happens when the salary cap grows slowly after a big prior deal.",
        },
      ],
    },
    {
      id: "bird-vs-cap",
      heading: "Why Bird rights add tens of millions to a max deal",
      blocks: [
        {
          kind: "p",
          text: "The gap between staying with an incumbent team and signing elsewhere in free agency comes from two separate CBA rules: contract length and annual raise size.",
        },
        {
          kind: "ul",
          items: [
            "Incumbent team with full Bird rights: can offer 5 guaranteed years with 8% annual raises based on Year 1 salary.",
            "New team using cap space: limited to 4 years with 5% annual raises — creating roughly a $60M to $87M total contract gap on max-tier deals.",
            "Sign-and-trade constraint: a player leaving via sign-and-trade only gets the 4-year, 5%-raise structure, not the 5-year Bird-rights maximum.",
          ],
        },
      ],
    },
    {
      id: "supermax-criteria",
      heading: "How a player qualifies for the 35% Supermax",
      blocks: [
        {
          kind: "p",
          text: "The Designated Veteran Player Extension — commonly called the supermax — lets a team pay an elite star entering his eighth or ninth season at the 35% tier usually reserved for 10-year veterans. To protect competitive balance, the criteria are strict.",
        },
        {
          kind: "ol",
          items: [
            "Tenure requirement: the player must be with the team that drafted him or acquired him while on his rookie contract.",
            "Award trigger: he must make All-NBA (any team) in the preceding season or in two of the preceding three seasons, OR win Defensive Player of the Year in the preceding season (or two of three), OR win MVP in any of the preceding three seasons.",
            "65-game minimum rule: under the current CBA, players generally must appear in at least 65 regular-season games (20+ minutes) to qualify for MVP, DPOY, and All-NBA honours.",
          ],
        },
      ],
    },
    {
      id: "rose-rule",
      heading: "The Rose Rule for rookie-scale extensions",
      blocks: [
        {
          kind: "p",
          text: "Players finishing their four-year rookie-scale contracts normally start at the 25% max ($41.24M under the 2026-27 cap). Under the Derrick Rose Rule, a rookie-scale player who makes an All-NBA team, wins Defensive Player of the Year, or wins MVP in his fourth season (or MVP in any of seasons two through four) becomes eligible for up to 30% of the cap ($49.49M Year 1).",
        },
        {
          kind: "p",
          text: "Teams and agents frequently negotiate escalator clauses in rookie extensions — for example, 25% base rising to 28% for All-NBA Third Team, 29% for Second Team, and the full 30% for First Team or MVP.",
        },
      ],
    },
    {
      id: "apron-squeeze",
      heading: "The two-supermax squeeze against the second apron",
      blocks: [
        {
          kind: "p",
          text: "In 2026-27, two 35% supermax players starting at $57.74M each already consume $115.48M — roughly 70% of the $164.961M cap and 52% of the entire $221.686M second apron — before paying the other 12 to 13 roster spots.",
        },
        {
          kind: "p",
          text: "Add one 25% max third star ($41.24M) and three players alone reach $156.72M, leaving just $64.97M for the remaining 11 players before hitting the second apron's trade, cash, and draft-pick freezes. That math is why modern front offices hesitate to hand 35% supermax deals to borderline All-NBA players.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is the maximum NBA salary for 2026-27?",
      a: "Under the $164.961M 2026-27 salary cap, the 35% maximum starting salary is roughly $57.74M for 10+ year veterans and qualifying supermax players, $49.49M for 7–9 year players (30%), and $41.24M for 0–6 year players (25%).",
    },
    {
      q: "Can a player still get a supermax if he gets traded?",
      a: "Only if he was traded while on his original four-year rookie contract. A veteran traded later in his career cannot sign a supermax extension with his new franchise.",
    },
    {
      q: "Why does the Rose Rule matter for cap projections?",
      a: "Jumping from 25% to 30% adds roughly $8.25M to Year 1 cap hit and nearly $48M over five years, which can push a contender straight across the luxury tax or first apron.",
    },
    {
      q: "Does a max contract stay at 35% of future salary caps?",
      a: "No. Only Year 1 is tied to the cap in the season the contract starts. Years 2 through 5 grow by fixed 8% (or 5%) annual raises, so if the cap spikes faster than 8%, the contract's cap percentage actually shrinks slightly over time.",
    },
  ],
};
