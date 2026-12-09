export type Tool = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: "Calculator" | "Simulator" | "Analyzer" | "Generator";
  icon: string;
};

export const TOOLS: Tool[] = [
  {
    slug: "salary-cap-calculator",
    title: "NBA Salary Cap Calculator",
    shortTitle: "Salary Cap",
    description:
      "Free NBA salary cap calculator. Add player contracts and instantly see your total payroll, cap space, and luxury tax position.",
    category: "Calculator",
    icon: "💰",
  },
  {
    slug: "luxury-tax-calculator",
    title: "NBA Luxury Tax Calculator",
    shortTitle: "Luxury Tax",
    description:
      "Calculate your NBA luxury tax bill with the league's progressive tax brackets. See first-timer and repeat-taxpayer rates.",
    category: "Calculator",
    icon: "🧾",
  },
  {
    slug: "fantasy-trade-analyzer",
    title: "Fantasy Basketball Trade Analyzer & Trade Calculator",
    shortTitle: "Trade Analyzer",
    description:
      "Free fantasy basketball trade calculator and analyzer. Compare player values, category impact, and see which side wins the deal.",
    category: "Analyzer",
    icon: "🔄",
  },
  {
    slug: "fantasy-points-calculator",
    title: "Fantasy Basketball Points Calculator",
    shortTitle: "Points Calculator",
    description:
      "Calculate fantasy basketball points for any scoring format — standard 9-cat, points leagues, or custom weights.",
    category: "Calculator",
    icon: "🏀",
  },
  {
    slug: "advanced-stats-calculator",
    title: "Basketball Advanced Stats Calculator",
    shortTitle: "Advanced Stats",
    description:
      "Compute PER, True Shooting %, Usage Rate, and more advanced basketball stats from basic box score numbers.",
    category: "Calculator",
    icon: "📊",
  },
  {
    slug: "record-predictor",
    title: "NBA Record Predictor",
    shortTitle: "Record Predictor",
    description:
      "Predict a team's win-loss record from points scored and allowed using the Pythagorean expectation formula.",
    category: "Simulator",
    icon: "📈",
  },
  {
    slug: "playoff-bracket-simulator",
    title: "NBA Playoff Bracket Simulator",
    shortTitle: "Bracket Simulator",
    description:
      "Build and simulate an NBA playoff bracket. Pick winners round by round and see your championship matchup.",
    category: "Simulator",
    icon: "🏆",
  },
  {
    slug: "player-comparison",
    title: "NBA Player Comparison Tool",
    shortTitle: "Player Comparison",
    description:
      "Compare two NBA players side by side across every stat. See who has the edge in points, rebounds, assists, and more.",
    category: "Analyzer",
    icon: "⚔️",
  },
  {
    slug: "team-salary-trade-simulator",
    title: "NBA Salary & Trade Simulator",
    shortTitle: "Salary & Trade Simulator",
    description:
      "Explore every team's payroll, cap space and tax status, then simulate trades between two teams with real-time salary-cap and CBA rule validation.",
    category: "Simulator",
    icon: "💼",
  },
  {
    slug: "trade-proposal-generator",
    title: "NBA Trade Proposal Generator",
    shortTitle: "Trade Proposal Generator",
    description:
      "Pick a team and get legal trade proposals built from real 2026-27 salaries and CBA salary-matching rules. Choose a goal or target a specific player.",
    category: "Generator",
    icon: "🤝",
  },
  {
    slug: "honours-comparison",
    title: "NBA Player Honours Comparison",
    shortTitle: "Honours Comparison",
    description:
      "Compare the trophy cases of up to four NBA players side by side — MVP awards, Finals MVPs, All-NBA and All-Defensive teams, All-Star MVPs and college honours, with counts, years and a full written report.",
    category: "Analyzer",
    icon: "🏅",
  },
];

const RELATED_TOOL_SLUGS: Record<string, string[]> = {
  "salary-cap-calculator": [
    "luxury-tax-calculator",
    "team-salary-trade-simulator",
    "trade-proposal-generator",
    "record-predictor",
  ],
  "luxury-tax-calculator": [
    "salary-cap-calculator",
    "team-salary-trade-simulator",
    "trade-proposal-generator",
    "playoff-bracket-simulator",
  ],
  "team-salary-trade-simulator": [
    "trade-proposal-generator",
    "salary-cap-calculator",
    "luxury-tax-calculator",
    "player-comparison",
  ],
  "trade-proposal-generator": [
    "team-salary-trade-simulator",
    "salary-cap-calculator",
    "luxury-tax-calculator",
    "honours-comparison",
  ],
  "fantasy-trade-analyzer": [
    "fantasy-points-calculator",
    "player-comparison",
    "advanced-stats-calculator",
    "honours-comparison",
  ],
  "fantasy-points-calculator": [
    "fantasy-trade-analyzer",
    "advanced-stats-calculator",
    "player-comparison",
    "record-predictor",
  ],
  "advanced-stats-calculator": [
    "player-comparison",
    "fantasy-points-calculator",
    "record-predictor",
    "honours-comparison",
  ],
  "record-predictor": [
    "playoff-bracket-simulator",
    "advanced-stats-calculator",
    "salary-cap-calculator",
    "team-salary-trade-simulator",
  ],
  "playoff-bracket-simulator": [
    "record-predictor",
    "honours-comparison",
    "team-salary-trade-simulator",
    "trade-proposal-generator",
  ],
  "player-comparison": [
    "honours-comparison",
    "advanced-stats-calculator",
    "fantasy-trade-analyzer",
    "fantasy-points-calculator",
  ],
  "honours-comparison": [
    "player-comparison",
    "playoff-bracket-simulator",
    "trade-proposal-generator",
    "advanced-stats-calculator",
  ],
};

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function relatedTools(slug: string, count = 4): Tool[] {
  const mapped = (RELATED_TOOL_SLUGS[slug] ?? [])
    .map((s) => getTool(s))
    .filter((t): t is Tool => Boolean(t));
  if (mapped.length >= count) return mapped.slice(0, count);
  const seen = new Set([slug, ...mapped.map((t) => t.slug)]);
  return [...mapped, ...TOOLS.filter((t) => !seen.has(t.slug))].slice(0, count);
}

const DEFAULT_SITE_URL = "https://nba.shoulin.shop";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "");
export const SITE_NAME = "NBA Tools";
export const SITE_UPDATED = "2026-12-02";

/** Trim a meta description on a clean word boundary instead of mid-word. */
export function trimDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\-—\s]+$/, "")}…`;
}

// Next.js does not deep-merge openGraph objects between layouts and pages: a
// page that defines its own openGraph drops the layout's images. Every page
// that sets openGraph must spread OG_IMAGE so the share card is not blank.
export const OG_IMAGE = [
  {
    url: "/og-card.png",
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} — Free 2026-27 NBA Salary Cap, Trade & Fantasy Calculators`,
  },
];
