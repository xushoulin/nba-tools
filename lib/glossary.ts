export type GlossaryLink = { label: string; href: string };

export type GlossaryTerm = {
  id: string;
  term: string;
  definition: string;
  related?: GlossaryLink;
};

export type GlossaryGroup = {
  id: string;
  title: string;
  intro: string;
  terms: GlossaryTerm[];
};

export const GLOSSARY_GROUPS: GlossaryGroup[] = [
  {
    id: "cap-tax",
    title: "Salary cap & tax",
    intro: "The payroll lines every front office works against, using the published 2026-27 figures.",
    terms: [
      {
        id: "salary-cap",
        term: "Salary cap",
        definition:
          "A soft ceiling on team payroll, set at $164.961M for 2026-27. Teams can go over it by using exceptions such as Bird rights, the mid-level exception or minimum contracts, but the further they go, the fewer tools they keep.",
        related: { label: "How the salary cap works", href: "/guides/how-nba-salary-cap-works" },
      },
      {
        id: "cap-space",
        term: "Cap space",
        definition:
          "The gap between a team's salary cap figure and the salary cap. A team with $10M in cap space can sign free agents or absorb salary up to that amount without using an exception.",
        related: { label: "Cap space tracker", href: "/cap-space" },
      },
      {
        id: "luxury-tax",
        term: "Luxury tax",
        definition:
          "A progressive bill on payroll above the tax line, $200.428M in 2026-27. The rate rises in brackets, and repeat taxpayers pay a higher rate from the first dollar over the line.",
        related: { label: "Luxury tax guide", href: "/guides/nba-luxury-tax-explained" },
      },
      {
        id: "first-apron",
        term: "First apron",
        definition:
          "The first hard-cap line above the tax, set at $209.015M for 2026-27. Crossing it removes tools such as the full mid-level exception and limits how much salary a team can take back in a trade.",
        related: { label: "Apron rules explained", href: "/guides/nba-apron-rules-explained" },
      },
      {
        id: "second-apron",
        term: "Second apron",
        definition:
          "The strictest payroll line, $221.686M for 2026-27. Second-apron teams lose salary aggregation, cash in trades and access to most mid-level exceptions, and face draft-pick restrictions.",
        related: { label: "Apron rules explained", href: "/guides/nba-apron-rules-explained" },
      },
      {
        id: "hard-cap",
        term: "Hard cap",
        definition:
          "A payroll level a team cannot exceed for the rest of the league year after using certain exceptions or making certain trades. The aprons act as hard caps for teams that cross them.",
      },
      {
        id: "salary-cap-circumvention",
        term: "Salary cap circumvention",
        definition:
          "Any attempt to hide compensation or sidestep the salary cap rules — for example, paying a player through undisclosed side deals, inflate-free-agent contracts or other off-book benefits. The CBA gives the commissioner broad power to investigate and penalize teams and players involved.",
        related: { label: "How the salary cap works", href: "/guides/how-nba-salary-cap-works" },
      },
      {
        id: "taxpayer-mle",
        term: "Taxpayer mid-level exception",
        definition:
          "A smaller version of the mid-level exception available to teams above the tax line. It can be used to sign free agents but cannot be combined with certain other tools.",
      },
      {
        id: "repeater-tax",
        term: "Repeater tax",
        definition:
          "A higher luxury-tax rate for teams that have paid the tax in at least three of the previous four seasons. The surcharge applies from the first dollar over the tax line.",
      },
      {
        id: "minimum-team-salary",
        term: "Minimum team salary",
        definition:
          "The floor a team must reach, $148.465M for 2026-27. Falling short at season's end triggers a payment to the players' union rather than a direct fine.",
      },
      {
        id: "cap-hold",
        term: "Cap hold",
        definition:
          "A placeholder charge that stays on a team's cap for its own free agents until they sign, renounce their rights or leave. Cap holds can shrink a team's room even before any new contract is signed.",
        related: { label: "Bird rights guide", href: "/guides/nba-free-agency-bird-rights" },
      },
    ],
  },
  {
    id: "contracts",
    title: "Contracts & free agency",
    intro: "How players get paid, how teams keep them, and the clauses that shape a deal.",
    terms: [
      {
        id: "bird-rights",
        term: "Bird rights",
        definition:
          "A set of exceptions that lets a team re-sign its own free agent above the cap. Full Bird rights generally require three seasons with the same team; Early Bird rights require two.",
        related: { label: "Bird rights guide", href: "/guides/nba-free-agency-bird-rights" },
      },
      {
        id: "early-bird-rights",
        term: "Early Bird rights",
        definition:
          "A two-season version of Bird rights. It allows a raise above the minimum but is more limited than full Bird rights, and the player must not have cleared waivers or changed teams as a free agent.",
      },
      {
        id: "non-bird-rights",
        term: "Non-Bird rights",
        definition:
          "The smallest own-team exception, available after one season. It generally allows a modest raise over the previous salary rather than a market-rate deal above the cap.",
      },
      {
        id: "restricted-free-agent",
        term: "Restricted free agent",
        definition:
          "A free agent whose team can match an offer sheet from another club. Restricted status usually follows a first-round rookie scale contract or a qualifying offer.",
      },
      {
        id: "qualifying-offer",
        term: "Qualifying offer",
        definition:
          "A one-year contract a team must offer to make a player a restricted free agent. If the player signs it, he plays the season and becomes unrestricted the following summer.",
      },
      {
        id: "maximum-contract",
        term: "Maximum contract",
        definition:
          "A deal paying the largest salary the CBA allows for a player's service time and salary-cap percentage. The exact maximum depends on the cap, the player's experience and the type of extension.",
        related: { label: "Max contract rules", href: "/guides/nba-max-contract-supermax-rules" },
      },
      {
        id: "supermax",
        term: "Supermax contract",
        definition:
          "A larger maximum available to certain veterans who qualify through All-NBA or award criteria. It is designed to help teams keep homegrown stars.",
        related: { label: "Max contract rules", href: "/guides/nba-max-contract-supermax-rules" },
      },
      {
        id: "rookie-scale",
        term: "Rookie scale",
        definition:
          "The fixed two-year salary structure for first-round picks, followed by team options for the third and fourth seasons. Rookie-scale deals are cheap relative to production, which makes them valuable trade assets.",
        related: { label: "Contract types explained", href: "/guides/nba-contract-types-explained" },
      },
      {
        id: "two-way-contract",
        term: "Two-way contract",
        definition:
          "A deal that lets a player split time between an NBA team and its G League affiliate. Two-way players count differently against the roster and have a limited number of NBA days.",
        related: { label: "Contract types explained", href: "/guides/nba-contract-types-explained" },
      },
      {
        id: "ten-day-contract",
        term: "10-day contract",
        definition:
          "A short-term deal covering ten days or three games, used to fill roster gaps. Teams can sign the same player to a limited number of 10-day contracts before a longer deal is required.",
      },
      {
        id: "exhibit-10",
        term: "Exhibit 10",
        definition:
          "A training-camp attachment that can turn into a modest bonus if the player is waived and then joins the team's G League affiliate. It is not a guaranteed NBA contract.",
      },
      {
        id: "buyout",
        term: "Buyout",
        definition:
          "A negotiated exit in which a player gives back part of his remaining salary to become a free agent. The team still carries dead money for the amount it pays.",
        related: { label: "Buyout market guide", href: "/guides/nba-buyout-market-waivers-explained" },
      },
      {
        id: "stretch-provision",
        term: "Stretch provision",
        definition:
          "A rule that lets a team waive a player and spread the remaining guaranteed money over more seasons — generally twice the remaining years plus one — to lower the annual cap hit.",
        related: { label: "Buyout market guide", href: "/guides/nba-buyout-market-waivers-explained" },
      },
      {
        id: "dead-money",
        term: "Dead money",
        definition:
          "Salary a team still owes a player who is no longer on the roster. It counts against the cap and tax even though the player cannot play for the team.",
      },
      {
        id: "sign-and-trade",
        term: "Sign-and-trade",
        definition:
          "A transaction where a team re-signs its own free agent and immediately trades him to another team. It lets the player get a bigger raise than an outside signing would allow, while the original team receives assets.",
      },
    ],
  },
  {
    id: "trades",
    title: "Trades & roster rules",
    intro: "The matching rules, exceptions and limits that decide whether a trade is legal.",
    terms: [
      {
        id: "salary-matching",
        term: "Salary matching",
        definition:
          "The rule requiring a team to send out enough salary to absorb the salary it takes back. The allowed return depends on payroll level: standard teams get a cushion, while apron teams are limited to roughly dollar-for-dollar.",
        related: { label: "Trade simulator", href: "/team-salary-trade-simulator" },
      },
      {
        id: "trade-exception",
        term: "Trade exception",
        definition:
          "A credit created when a team trades away more salary than it takes back. The exception can be used later to absorb a player's salary without matching it dollar-for-dollar, within its size and expiry.",
      },
      {
        id: "aggregation",
        term: "Salary aggregation",
        definition:
          "Combining two or more outgoing salaries to match one larger incoming salary. Second-apron teams cannot aggregate salaries in a trade.",
      },
      {
        id: "base-year-compensation",
        term: "Base-year compensation",
        definition:
          "A rule that changes how a recently re-signed player's salary counts when he is traded. Only part of the new salary may count as outgoing matching salary for the original team.",
      },
      {
        id: "poison-pill",
        term: "Poison pill",
        definition:
          "A nickname for the uneven cap treatment of a player traded shortly after an extension. His outgoing salary can count differently for each team involved, making matching harder.",
      },
      {
        id: "stepien-rule",
        term: "Stepien rule",
        definition:
          "A rule preventing a team from trading first-round picks in consecutive future drafts. It is meant to stop teams from mortgaging every draft asset at once.",
        related: { label: "Draft pick trade rules", href: "/guides/nba-draft-pick-trade-rules" },
      },
      {
        id: "pick-swap",
        term: "Pick swap",
        definition:
          "A trade where one team gets the right to exchange its draft pick for another team's pick in a future year, usually keeping the better of the two.",
      },
      {
        id: "draft-rights",
        term: "Draft rights",
        definition:
          "The exclusive right to sign a drafted player who has not yet signed an NBA contract. Draft rights can be traded even when the player is still overseas or in college.",
      },
      {
        id: "trade-kicker",
        term: "Trade kicker",
        definition:
          "A contract clause that pays the player a bonus if he is traded. The bonus can increase his cap hit and complicate salary matching.",
      },
      {
        id: "trade-deadline",
        term: "Trade deadline",
        definition:
          "The date after which teams cannot make trades for the rest of the regular season. Teams can still sign free agents and make waiver claims after the deadline.",
        related: { label: "Trade deadline guide", href: "/guides/nba-trade-deadline-2027-guide" },
      },
      {
        id: "waiver",
        term: "Waiver",
        definition:
          "The process of making a player available to other teams before releasing him. A team claiming the player takes on his contract; if nobody claims him, he clears waivers and can sign elsewhere.",
        related: { label: "Buyout market guide", href: "/guides/nba-buyout-market-waivers-explained" },
      },
      {
        id: "roster-count",
        term: "Roster count",
        definition:
          "The number of players on a team's active roster. The league sets minimum and maximum limits, and a trade that leaves a team too thin or too full can be rejected.",
      },
    ],
  },
  {
    id: "stats",
    title: "Stats & fantasy",
    intro: "The metrics and scoring formats that show up next to players all season.",
    terms: [
      {
        id: "per",
        term: "PER",
        definition:
          "Player Efficiency Rating, a per-minute summary that weights positives such as scoring and rebounds against negatives such as missed shots and turnovers. League average is set to 15.",
        related: { label: "Advanced stats calculator", href: "/advanced-stats-calculator" },
      },
      {
        id: "true-shooting",
        term: "True Shooting %",
        definition:
          "A shooting efficiency metric that accounts for two-pointers, three-pointers and free throws. It is usually a better efficiency read than raw field-goal percentage.",
        related: { label: "Advanced stats guide", href: "/guides/nba-advanced-stats-explained" },
      },
      {
        id: "usage-rate",
        term: "Usage rate",
        definition:
          "The share of a team's possessions a player ends with a shot, free throw or turnover while on the floor. High usage with efficient shooting is the mark of a primary option.",
      },
      {
        id: "pace",
        term: "Pace",
        definition:
          "An estimate of possessions per 48 minutes. Faster teams create more counting stats for everyone, which matters when comparing raw per-game numbers across eras or systems.",
      },
      {
        id: "net-rating",
        term: "Net rating",
        definition:
          "Point differential per 100 possessions. It is a better team-strength signal than raw scoring margin because it adjusts for pace.",
      },
      {
        id: "nine-category",
        term: "9-category",
        definition:
          "A head-to-head fantasy format scored across points, rebounds, assists, steals, blocks, threes, field-goal percentage, free-throw percentage and turnovers.",
        related: { label: "Fantasy scoring guide", href: "/guides/fantasy-basketball-scoring-systems" },
      },
      {
        id: "points-league",
        term: "Points league",
        definition:
          "A fantasy format where each stat is worth a set number of points and the highest total wins. Scoring weights vary by platform and league settings.",
        related: { label: "Fantasy points calculator", href: "/fantasy-points-calculator" },
      },
      {
        id: "punt-build",
        term: "Punt build",
        definition:
          "A fantasy strategy that deliberately concedes one or two categories to strengthen the rest of the roster. It works best in 9-category leagues with weekly head-to-head matchups.",
      },
    ],
  },
];

export const GLOSSARY_TERMS = GLOSSARY_GROUPS.flatMap((group) => group.terms);
export const GLOSSARY_COUNT = GLOSSARY_TERMS.length;
