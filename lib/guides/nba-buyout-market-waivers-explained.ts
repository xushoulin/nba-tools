import type { Guide } from "./types";

export const guide: Guide = {
  slug: "nba-buyout-market-waivers-explained",
  title: "NBA buyout market, waivers & apron bans explained (2026–27)",
  shortTitle: "Buyouts, waivers & dead money",
  description:
    "How NBA waivers, contract buyouts, dead money, the stretch provision, March 1 playoff eligibility and the 2026-27 apron buyout restrictions work.",
  dek:
    "When a veteran leaves a rebuilding team mid-season, waivers and buyouts still leave dead money on the cap sheet — and under the 2026-27 CBA, teams above the $209.015M first apron or $221.686M second apron are barred from signing high-salary buyout players.",
  icon: "✂️",
  published: "2026-12-02",
  updated: "2026-12-02",
  readingMinutes: 7,
  tools: ["salary-cap-calculator", "luxury-tax-calculator", "team-salary-trade-simulator"],
  takeaways: [
    "Waiving a guaranteed contract does not erase the cap hit: the remaining salary stays on the team's books as dead money unless another team claims the player off waivers.",
    "In a buyout, the player agrees to give back part of his guaranteed money in exchange for free agency; the give-back reduces the waiving team's dead money dollar for dollar (or proportionally across remaining years).",
    "Teams above the $209.015M first apron or $221.686M second apron cannot sign any waived player whose pre-waiver salary exceeded the non-taxpayer Mid-Level Exception.",
    "The stretch provision spreads a waived player's remaining guaranteed salary over (2 × remaining years) + 1 seasons — freeing immediate cap or tax space at the cost of multi-year dead money.",
  ],
  sections: [
    {
      id: "waivers-vs-buyout",
      heading: "Waivers vs. buyouts: how a player hits the market",
      blocks: [
        {
          kind: "p",
          text: "Whenever an NBA team releases a player mid-contract, the player first passes through a 48-hour waiver window. Any rival club with enough cap room or a large enough Traded Player Exception can claim the contract outright, assuming every remaining dollar and relieving the original team completely.",
        },
        {
          kind: "p",
          text: "Expensive veterans rarely get claimed off waivers because contenders lack the cap room to absorb a $20M–$35M deal. Instead, the player and his current franchise negotiate a buyout before waivers: the player surrenders a portion of his remaining guaranteed salary (often matching what he expects to earn on a prorated veteran minimum deal with a contender), clears waivers unclaimed, and becomes an unrestricted free agent.",
        },
      ],
    },
    {
      id: "apron-buyout-ban",
      heading: "The 2026-27 apron buyout ban that changed the market",
      blocks: [
        {
          kind: "p",
          text: "Under the modern CBA, the biggest winners of the February buyout market used to be top-payroll contenders stacking discounted veterans onto already expensive rosters. That loophole is now closed.",
        },
        {
          kind: "table",
          head: ["Signing team cap tier", "2026-27 payroll threshold", "Can sign a waived player?"],
          rows: [
            ["Below first apron", "Under $209.015M", "Yes — any waived player, regardless of prior salary"],
            [
              "Above first apron",
              "$209.015M – $221.686M",
              "Blocked if player's prior salary exceeded the non-taxpayer MLE",
            ],
            [
              "Above second apron",
              "Over $221.686M",
              "Blocked if player's prior salary exceeded the non-taxpayer MLE",
            ],
          ],
        },
        {
          kind: "note",
          title: "Why teams stay just under $209.015M",
          text: "Staying even $1M below the $209.015M first apron preserves access to the entire buyout market after the trade deadline — one reason fringe playoff clubs sometimes dump a small expiring salary in February rather than sitting marginally into the first apron.",
        },
      ],
    },
    {
      id: "dead-money-stretch",
      heading: "Dead money and the stretch provision formula",
      blocks: [
        {
          kind: "p",
          text: "When a waived player clears waivers without a buyout give-back, 100% of his guaranteed salary remains on his former team's cap sheet as dead money. That dead money still counts toward the $164.961M cap, the $200.428M luxury tax line, and both aprons.",
        },
        {
          kind: "p",
          text: "To relieve short-term pressure, a front office can apply the stretch provision to future guaranteed seasons using the CBA formula: (2 × remaining years after the current season) + 1.",
        },
        {
          kind: "ul",
          items: [
            "1 future season left ($18.0M): stretched over (2 × 1) + 1 = 3 seasons at $6.0M per year.",
            "2 future seasons left ($30.0M total): stretched over (2 × 2) + 1 = 5 seasons at $6.0M per year.",
            "Timing cutoff: players waived on or before August 31 can have their upcoming season stretched immediately; players waived after September 1 keep the current season's full hit and only stretch future years.",
          ],
        },
      ],
    },
    {
      id: "march-1-cutoff",
      heading: "The March 1 playoff eligibility deadline",
      blocks: [
        {
          kind: "p",
          text: "A player must be waived on or before March 1 to be eligible for another team's postseason roster. Being signed after March 1 is completely fine as long as the waiver itself happened before the March 1 cutoff — which is why late-February buyout negotiations intensify right after the trade deadline.",
        },
        {
          kind: "p",
          text: "If a veteran is traded and then waived by his new team before March 1, he can sign with any non-apron contender (except returning to the team that just traded him until one year passes or the next July 1 offseason).",
        },
      ],
    },
    {
      id: "set-off-rights",
      heading: "Set-off rights when a waived player signs elsewhere",
      blocks: [
        {
          kind: "p",
          text: "If a player is waived outright (without a negotiated buyout waiving set-off) and signs a new NBA contract above the rookie minimum, his original team receives a partial salary offset equal to 50% of the difference between his new salary and the one-year veteran minimum. In most veteran buyouts, both sides negotiate a fixed give-back up front instead of relying on set-off math.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Does waiving a player clear his salary off the NBA salary cap?",
      a: "No, unless another team claims him off waivers. Guaranteed money stays on the original team's cap sheet as dead money (minus any agreed buyout give-back).",
    },
    {
      q: "Why couldn't a first- or second-apron team sign a high-profile buyout player?",
      a: "Teams above the $209.015M first apron or $221.686M second apron are barred by the CBA from signing any player waived during the season whose previous salary was higher than the non-taxpayer Mid-Level Exception.",
    },
    {
      q: "How does the stretch provision save money?",
      a: "It does not reduce total cash paid unless combined with a buyout give-back, but it spreads future guaranteed cap hits over (2 × remaining years + 1) seasons to create immediate cap room or duck the tax line.",
    },
    {
      q: "What is the difference between March 1 and the trade deadline?",
      a: "The trade deadline in early February ends trades between teams; March 1 is the deadline by which a player must be waived to stay eligible for another club's playoff roster.",
    },
  ],
};
