import { GUIDES } from "@/lib/guides";
import { SITE_NAME, SITE_URL, TOOLS } from "@/lib/tools";
import { INITIAL_TEAMS, SOURCE_URLS } from "@/lib/salary-data";
import { allPlayerSlugs } from "@/lib/player-profiles";

export const dynamic = "force-static";

const body = `# ${SITE_NAME}

> Free, browser-based NBA calculators, trade simulators, and CBA rules guides.
> No account required — calculator inputs stay in the visitor's browser.

This site publishes ${TOOLS.length} interactive tool pages, ${GUIDES.length} long-form explainer
guides, ${INITIAL_TEAMS.length} team payroll pages and ${allPlayerSlugs().length} player career
pages. It is an independent project and is not affiliated with the NBA, its teams
or ESPN.

## What you can do here

- Calculate NBA salary cap space, luxury tax and apron positions for the 2026-27 season.
- Simulate trades with 30 real team payrolls and CBA salary-matching checks.
- Generate legal trade proposals across 1-for-1, 2-for-1 and 1-for-2 packages.
- Compare players head to head, including a 2-4 player honours comparison with awards, counts and seasons.
- Look up a player's jersey number, bio, career timeline, honours and season-by-season statistics.
- Read plain-English explainers on the cap, the luxury tax, trade matching and contract types.

## 2026-27 league figures used across the site

- Salary cap: $164.961M
- Luxury tax line: $200.428M
- First apron: $209.015M
- Second apron: $221.686M
- Minimum payroll: $148.465M

## Tools

${TOOLS.map((t) => `- ${t.title}: ${SITE_URL}/${t.slug}`).join("\n")}

## Guides

${GUIDES.map((g) => `- ${g.title}: ${SITE_URL}/guides/${g.slug}`).join("\n")}

## Key pages

- Home: ${SITE_URL}/
- All free tools: ${SITE_URL}/tools
- All guides: ${SITE_URL}/guides
- NBA glossary: ${SITE_URL}/glossary
- Team index: ${SITE_URL}/teams
- 2026-27 NBA Cap Space Tracker (30 teams): ${SITE_URL}/cap-space
- 2026-27 Highest-Paid Players (Top 100): ${SITE_URL}/salaries
- 2027 Expiring Contracts & Free Agents: ${SITE_URL}/expiring-contracts
- 2026-27 Luxury Tax Bills (30 teams): ${SITE_URL}/tax-bills
- All player profiles: ${SITE_URL}/players
- NBA schedule hub: ${SITE_URL}/schedule
- About: ${SITE_URL}/about
- Editorial standards and data policy: ${SITE_URL}/editorial
- Privacy: ${SITE_URL}/privacy
- Contact: ${SITE_URL}/contact
- Sitemap: ${SITE_URL}/sitemap.xml

## Data sources

League salary cap, tax, minimum salary and apron thresholds for 2026-27 are from
the NBA official release published July 1, 2026:
${SOURCE_URLS.nbaCapRelease}
Player salaries are point-in-time 2026-27 snapshots retrieved November 19, 2026
from HoopsHype team payrolls:
${SOURCE_URLS.hoopshypeTeams}
Player bios, jersey numbers, awards and career stats come from ESPN public athlete
endpoints: ${SOURCE_URLS.espnNba}
Figures change with transactions and are estimates, not official transactions.
Verify thresholds and salaries against the three sources above before reuse.

## Contact

Bug reports, data corrections and inquiries:
${SITE_URL}/contact
https://github.com/xushoulin/nba-tools/issues
`;

export function GET() {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
