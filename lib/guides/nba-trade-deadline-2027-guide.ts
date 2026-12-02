import type { Guide } from "./types";

export const guide: Guide = {
  slug: "nba-trade-deadline-2027-guide",
  title: "2027 NBA trade deadline rules: Dec 15 eligibility, matching & aprons",
  shortTitle: "2027 trade deadline rules",
  description:
    "How the 2026-27 NBA trade deadline works: December 15 and January 15 trade restrictions, salary matching bands, and first/second apron rules.",
  dek:
    "Every NBA trade deadline runs on calendar eligibility dates and strict CBA salary-matching tiers: most summer free-agent signings unlock on December 15, Bird-rights 20% raises unlock on January 15, and teams above the $209.015M first apron or $221.686M second apron face tight matching and aggregation limits.",
  icon: "⏰",
  published: "2026-12-02",
  updated: "2026-12-02",
  readingMinutes: 8,
  tools: ["team-salary-trade-simulator", "trade-proposal-generator", "salary-cap-calculator"],
  takeaways: [
    "December 15 is the first major market inflection point: players signed during the prior offseason generally become trade-eligible once three months or the Dec 15 window arrives.",
    "January 15 lifts restrictions on players re-signed via Bird or Early Bird rights who received at least a 20% raise while their team was over the cap.",
    "Below the $209.015M first apron, teams can take back up to 200% + $250K, outgoing + $7.5M, or 125% + $250K depending on outgoing salary; above the first apron, incoming salary is capped at 100%.",
    "Second-apron clubs above $221.686M cannot aggregate salaries, include cash in trades, or use pre-existing Traded Player Exceptions, and any buyout signing must clear March 1 to remain playoff-eligible.",
  ],
  sections: [
    {
      id: "calendar-dates",
      heading: "The four calendar dates that control trade season",
      blocks: [
        {
          kind: "p",
          text: "Even when two front offices agree on player value, the Collective Bargaining Agreement locks large portions of the league behind fixed waiting periods. Knowing which restriction lifts on which date explains why trade rumours accelerate in mid-December and mid-January before peaking ahead of the February deadline.",
        },
        {
          kind: "table",
          head: ["Checkpoint", "Who becomes eligible or affected", "Practical impact"],
          rows: [
            [
              "December 15",
              "Most free agents signed in the preceding summer",
              "Roughly a third of the league unlocks for trade talks at once",
            ],
            [
              "January 15",
              "Players re-signed with Bird/Early Bird rights at >=20% raise over cap",
              "Removes the remaining summer-signing locks on major starters",
            ],
            [
              "Early February (Trade Deadline)",
              "All NBA teams; rosters freeze for trades until after the Finals",
              "Hard cutoff for moving contracts, picks, and Traded Player Exceptions",
            ],
            [
              "March 1",
              "Waived players seeking postseason eligibility",
              "A player must be waived on or before March 1 to play in the playoffs for a new team",
            ],
          ],
        },
        {
          kind: "note",
          title: "Extension and two-way timing quirks",
          text: "Veteran extensions that raise salary beyond standard limits or lengthen deals can carry a six-month trade restriction from the date of signing. Depending on when an extension was signed in summer or autumn, that six-month lock can push a player past the February deadline altogether.",
        },
      ],
    },
    {
      id: "matching-bands",
      heading: "2026-27 salary-matching rules by cap tier",
      blocks: [
        {
          kind: "p",
          text: "Unless a franchise sits below the $164.961M salary cap and absorbs salary into pure cap room, every trade must fit inside the CBA matching bands measured on post-trade payroll.",
        },
        {
          kind: "table",
          head: ["Team post-trade tier", "2026-27 threshold", "Maximum incoming salary"],
          rows: [
            ["Below cap", "Up to $164.961M", "Unlimited up to remaining cap space + $250K"],
            ["Over cap, below 1st apron (small)", "< $7.5M outgoing", "200% of outgoing salary + $250K"],
            ["Over cap, below 1st apron (mid)", "$7.5M – $29.0M outgoing", "Outgoing salary + $7.5M"],
            ["Over cap, below 1st apron (large)", "> $29.0M outgoing", "125% of outgoing salary + $250K"],
            ["First apron & second apron", ">= $209.015M", "100% of outgoing salary (no extra cushion)"],
          ],
        },
        {
          kind: "p",
          text: "Notice that teams below the first apron can still take back slightly more money than they send out, provided the move itself does not push their ending payroll over the $209.015M first apron. If absorbing that extra $5M carries a team across $209.015M, the 100% cap applies immediately and voids the cushion.",
        },
      ],
    },
    {
      id: "second-apron-locks",
      heading: "How the $221.686M second apron reshapes deadline deals",
      blocks: [
        {
          kind: "p",
          text: "The second apron turns routine deadline construction upside down for high-payroll contenders. Crossing $221.686M eliminates the three tools teams historically relied on to turn role players into an upgrade.",
        },
        {
          kind: "ul",
          items: [
            "No salary aggregation: a second-apron team cannot combine two $12M players to trade for one $24M player — every outgoing player must be matched individually at 100% or less.",
            "No cash in trades: teams above $221.686M cannot send cash considerations to sweeten a deal or cover a second-round pick swap.",
            "No prior-year Traded Player Exceptions (TPEs): existing TPEs generated in earlier trades cannot be used while sitting above the second apron.",
            "Future first-round pick freeze: finishing a league year above the second apron freezes that club's first-round pick seven years out from being traded, and staying there in three of five seasons moves the pick to the end of the first round.",
          ],
        },
      ],
    },
    {
      id: "tpe-byc",
      heading: "Traded Player Exceptions & Base Year Compensation",
      blocks: [
        {
          kind: "p",
          text: "When a team below the aprons sends out more salary than it takes back in a non-simultaneous trade, the difference creates a Traded Player Exception (TPE) good for one calendar year. A TPE lets the club later acquire a player making up to the exception amount + $250K without sending matching salary back — though using a TPE does not work above the aprons.",
        },
        {
          kind: "p",
          text: "Base Year Compensation (BYC) also complicates sign-and-trade or recent Bird-rights deals where a player's salary jumped by more than 20% and exceeds the minimum: for outgoing matching purposes, the player counts as only the greater of his previous salary or 50% of his new salary, while counting at full new salary for the receiving team.",
        },
      ],
    },
    {
      id: "worked-example",
      heading: "Worked example: ducking the apron vs. upgrading at the deadline",
      blocks: [
        {
          kind: "p",
          text: "Suppose a contender sits at $224.0M ($2.314M above the $221.686M second apron) and wants to trade a $14.0M veteran wing plus a $9.0M backup guard for a $22.0M two-way starter.",
        },
        {
          kind: "ol",
          items: [
            "Direct two-for-one fails immediately: combining $14.0M + $9.0M ($23.0M) to acquire a $22.0M player is aggregation, which is illegal above $221.686M.",
            "Step 1 workaround: the contender first trades the $9.0M guard to an under-cap team for a protected second-round pick, dropping payroll to $215.0M (below the second apron, still above the $209.015M first apron).",
            "Step 2: now below $221.686M, the team could aggregate salaries in a separate move if it stayed under the second apron — or swap the $14.0M wing plus a smaller contract only up to 100% matching while staying below $209.015M.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Why do so many NBA trades happen right after December 15?",
      a: "Most free agents signed during the previous summer carry a three-month or December 15 trade restriction. Once that date passes, dozens of mid-tier veterans and rotation contracts become legal trade chips on the same morning.",
    },
    {
      q: "Can a second-apron team trade two players in the same deal?",
      a: "Only if it is not aggregating their salaries to take back a single larger contract. A second-apron team can still send out a $20M player for two $10M players, or execute separate salary-shedding swaps, as long as incoming salary never relies on combining contracts.",
    },
    {
      q: "What happens if a player is waived after March 1?",
      a: "A player waived after March 1 can still sign with another NBA team for the rest of the regular season, but he is ineligible to appear on that team's postseason roster.",
    },
    {
      q: "How can I test if a deadline trade idea is legal?",
      a: "Open our Team Salary & Trade Simulator or Trade Proposal Generator, select both teams, and test the exact player packages against 2026-27 salary matching, apron hard caps, and roster-size limits.",
    },
  ],
};
