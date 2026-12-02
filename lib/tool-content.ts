type Faq = { q: string; a: string };
type Step = { title: string; body: string };
export type WorkedExample = {
  title: string;
  summary: string;
  points: string[];
};
export type ToolContent = {
  steps: Step[];
  overview: string[];
  workedExample: WorkedExample;
  faqs: Faq[];
};

export const TOOL_CONTENT: Record<string, ToolContent> = {
  "salary-cap-calculator": {
    steps: [
      { title: "Enter contracts", body: "Add each player's annual salary. You can add or remove rows as needed." },
      { title: "Set the cap", body: "The official 2026–27 cap is preset. Adjust it any time to model future seasons." },
      { title: "Read the results", body: "See total payroll, remaining cap space, and your luxury tax position instantly." },
    ],
    overview: [
      "The NBA operates under a soft salary cap, which means teams can exceed the $164.961M baseline through Bird rights, the mid-level exception, rookie scale signings, and trades. What actually limits front offices is practical cap space before free agency and whether a move pushes payroll over the $200.428M luxury tax line or either CBA apron ($209.015M first apron, $221.686M second apron).",
      "When projecting off-season cap room, remember that official cap space is smaller than simply subtracting guaranteed contracts from $164.961M. Free-agent cap holds, incomplete roster charges for fewer than 12 players, and dead money from waived contracts all count against available room until renounced or filled.",
    ],
    workedExample: {
      title: "Example: Modeling a 2026–27 free-agency payroll",
      summary:
        "Suppose a team carries $128.5M in guaranteed salaries across 9 players before free agency opens under the $164.961M cap.",
      points: [
        "Raw salary total: $128.50M, leaving $36.46M before roster charges.",
        "If the team keeps a $18.0M Bird-rights cap hold on its starting forward, usable cap space drops to $18.46M.",
        "Renouncing that free agent frees the full hold so the front office can sign an outside free agent, then fill the remaining slots using the Room Mid-Level Exception and minimum deals.",
      ],
    },
    faqs: [
      { q: "What is the NBA salary cap?", a: "The salary cap is the limit on how much a team can spend on player salaries in a season. For 2026–27 the cap is $164.961 million, the luxury tax line is $200.428 million, and the minimum team salary is $148.465 million." },
      { q: "Can a team go over the cap?", a: "Yes. Teams can exceed the cap using exceptions such as the Bird exception, mid-level exception, and by re-signing their own players. Going over the first apron ($209.015M) and second apron ($221.686M) triggers increasingly strict roster restrictions." },
      { q: "Is this calculator official?", a: "No. NBA Tools is independent and not affiliated with the NBA. Figures are for estimation and entertainment purposes." },
      { q: "Does my data leave my browser?", a: "No. All calculations happen locally in your browser. Calculator inputs are not stored or transmitted." },
    ],
  },
  "luxury-tax-calculator": {
    steps: [
      { title: "Enter team salary", body: "Input your team's total payroll for the season." },
      { title: "Set the tax line", body: "The official 2026–27 luxury tax threshold is preset at $200.428 million." },
      { title: "Pick taxpayer status", body: "Repeat taxpayers pay higher rates. Choose your status to see the correct bill." },
    ],
    overview: [
      "The NBA luxury tax is calculated progressively across $5M increments above the $200.428M tax threshold, much like marginal income tax brackets. Only the dollars above the line are taxed, and the rate escalates sharply as payroll climbs into higher brackets.",
      "Repeater status makes a massive difference to ownership budgets: teams that paid the luxury tax in at least three of the previous four seasons pay steeper rates starting from the very first dollar over the tax line. Checking both non-repeater and repeater bills helps explain why contenders aggressively shed $5M–$10M of salary at the trade deadline.",
    ],
    workedExample: {
      title: "Example: $212.4M contender payroll in 2026–27",
      summary:
        "A team sitting at $212.428M is exactly $12.0M over the $200.428M luxury tax line — spanning two full $5M brackets plus $2.0M into the third.",
      points: [
        "First $5.0M overage ($200.428M–$205.428M) is taxed at the lowest tier rate.",
        "Second $5.0M overage ($205.428M–$210.428M) steps up to the next bracket rate — and crossing $209.015M also triggers first-apron team-building limits.",
        "The remaining $2.0M falls into the third bracket, illustrating why trimming just $4M in salary saves far more in tax than the player's base cap hit.",
      ],
    },
    faqs: [
      { q: "How is NBA luxury tax calculated?", a: "Luxury tax uses progressive brackets. For each $5 million a team is over the tax line, the per-dollar rate increases — starting at $1.50 per dollar and climbing for large overages. Repeat taxpayers pay a steep surcharge per bracket." },
      { q: "What is the first and second apron?", a: "The aprons are thresholds above the tax line that trigger roster-building restrictions. The first apron ($209.015M) limits certain transactions; the second apron ($221.686M) imposes much harsher limits including frozen draft picks." },
      { q: "Who receives luxury tax money?", a: "Tax revenue is distributed among teams that stay below the tax line, and a portion goes to the league." },
    ],
  },
  "fantasy-trade-analyzer": {
    steps: [
      { title: "Add players per side", body: "List the players each team is sending, with an approximate fantasy value (0–10) for each." },
      { title: "Compare totals", body: "See combined value, per-category strength, and which side wins on paper." },
      { title: "Adjust and re-run", body: "Tweak values based on your league's scoring to pressure-test the deal." },
    ],
    overview: [
      "Evaluating a fantasy basketball trade is rarely as simple as adding up raw season rankings. A two-for-one offer almost always tilts the raw sum toward the side receiving two players, yet the manager giving up the single best player also gains a free streaming spot on the waiver wire — which can add 3 to 4 extra games every scoring week.",
      "Context matters just as much as total value: punting free-throw percentage or turnovers in a 9-category league dramatically changes a player's real contribution to your roster. Enter values calibrated to your punt build or points-league scoring before pulling the trigger.",
    ],
    workedExample: {
      title: "Example: Avoiding the 2-for-1 value trap",
      summary:
        "Suppose Team A trades a 9.0-value star for two solid starters rated 5.2 and 4.8 (10.0 combined).",
      points: [
        "Raw total favors the two-player side (10.0 vs 9.0) by +1.0 on paper.",
        "However, Team A must drop a 3.5-value bench player or loses a streaming slot worth ~3.0–3.5 in weekly value.",
        "Once you include the open roster spot (9.0 + 3.2 = 12.2 effective value), the manager acquiring the top-end star usually wins the trade.",
      ],
    },
    faqs: [
      { q: "How is trade value determined?", a: "You assign each player a 0–10 value based on your own ranking or league format. The analyzer sums each side and compares total and average value, factoring in player counts." },
      { q: "Does this work for all fantasy formats?", a: "Yes. It is format-agnostic — you supply the values, so it works for 9-cat, 8-cat, points leagues, or dynasty formats." },
      { q: "Should I trust the winner label?", a: "It is a starting point, not gospel. Consider roster needs, playoff schedule, waiver-wire replacement value, and injuries before accepting any trade." },
    ],
  },
  "fantasy-points-calculator": {
    steps: [
      { title: "Choose a scoring format", body: "Pick standard presets or enter your own custom category weights." },
      { title: "Enter a box score", body: "Fill in the player's stats — points, rebounds, assists, steals, blocks, turnovers, threes, and shooting." },
      { title: "Get the fantasy score", body: "See the projected fantasy points for that line, updated as you type." },
    ],
    overview: [
      "Different fantasy platforms reward very different box-score profiles. Standard Yahoo or ESPN default points leagues place heavy emphasis on stocks (steals and blocks) and double-digit rebounds, whereas leagues that penalize missed field goals or turnovers heavily downgrade high-volume, low-efficiency scorers.",
      "Using custom weights lets you test your exact commissioner settings before draft night or when comparing two waiver-wire pickups. You can plug in a player's per-game averages to compare weekly ceilings across any scoring rules.",
    ],
    workedExample: {
      title: "Example: Comparing a scorer vs. an all-around wing",
      summary:
        "Compare 26 PTS, 3 REB, 3 AST, 0 STL, 0 BLK, 3 TOV against 17 PTS, 8 REB, 6 AST, 2 STL, 1 BLK, 2 TOV under typical +1 PTS / +1.2 REB / +1.5 AST / +3 STL / +3 BLK / -1 TOV weights.",
      points: [
        "Pure scorer: 26 + 3.6 + 4.5 − 3 = 31.1 fantasy points.",
        "All-around wing: 17 + 9.6 + 9.0 + 6.0 + 3.0 − 2 = 42.6 fantasy points.",
        "Even though the first player scored 9 more real points, defensive stocks and playmaking generate an 11.5-point fantasy advantage.",
      ],
    },
    faqs: [
      { q: "What is a points league?", a: "A fantasy format where each statistical category is worth a set number of points — for example, 1 point per real point, 1.2 per rebound, 1.5 per assist, and 3 per steal or block." },
      { q: "What is 9-category fantasy basketball?", a: "A format where teams compete each week in nine categories: points, rebounds, assists, steals, blocks, three-pointers, field goal %, free throw %, and turnovers." },
      { q: "Can I use custom scoring?", a: "Yes. Switch to custom mode and set your own weight for every category to match your league's exact rules." },
    ],
  },
  "advanced-stats-calculator": {
    steps: [
      { title: "Enter basic box score stats", body: "Fill in field goals, free throws, points, assists, turnovers, minutes, and rebounds." },
      { title: "Add team context", body: "Team pace and possessions improve the accuracy of rate stats like usage." },
      { title: "Read advanced metrics", body: "Get PER, True Shooting %, Effective FG %, Usage Rate, and more, explained in plain English." },
    ],
    overview: [
      "Raw field-goal percentage treats a two-point jumper and a three-pointer equally and ignores trips to the free-throw line altogether. True Shooting Percentage (TS%) and Effective Field Goal Percentage (eFG%) fix that blind spot by weighting three-pointers at 1.5× and factoring in free-throw efficiency.",
      "Usage Rate (USG%) estimates what share of team plays a player finishes while on the court through shot attempts, free-throw trips, or turnovers. Pairing USG% with TS% gives you a clear efficiency-versus-volume snapshot for any single game or season line.",
    ],
    workedExample: {
      title: "Example: Why 8-for-18 shooting can still be elite efficiency",
      summary:
        "Take a guard who scores 25 points on 8-of-18 field goals (44.4% FG), including 4 three-pointers and 5-of-6 free throws.",
      points: [
        "Effective FG% = (8 + 0.5 × 4) / 18 = 55.6%, showing the three-point boost over raw 44.4% FG%.",
        "True Shooting Attempts = 18 + 0.44 × 6 = 20.64.",
        "True Shooting % = 25 / (2 × 20.64) = 60.6% — well above typical league-average scoring efficiency.",
      ],
    },
    faqs: [
      { q: "What is PER?", a: "Player Efficiency Rating is a per-minute measure of statistical production normalized around a league average of 15. It rewards efficient scoring, rebounding, playmaking, and defensive counting stats." },
      { q: "What is True Shooting percentage?", a: "TS% measures total scoring efficiency by accounting for two-pointers, three-pointers, and free throws. It is calculated as Points / (2 × (FGA + 0.44 × FTA))." },
      { q: "How accurate is this calculator?", a: "It uses standard published basketball analytics formulas for eFG%, TS%, Usage Rate, and box-score efficiency." },
    ],
  },
  "record-predictor": {
    steps: [
      { title: "Enter points for and against", body: "Input the team's total points scored and allowed over the sample." },
      { title: "See expected win percentage", body: "The Pythagorean formula converts scoring margin into an expected winning percentage." },
      { title: "Project the record", body: "Multiply by the number of games to get a projected win-loss record." },
    ],
    overview: [
      "Actual win-loss records early in an NBA season are heavily skewed by luck in close clutch games and strength of schedule. Point differential — how many points a team scores versus allows per game — historically predicts second-half winning percentage and playoff viability far more reliably than current standings alone.",
      "Bill James's Pythagorean expectation adapts cleanly to basketball using an exponent around 13.91 (popularized by Daryl Morey). Teams outperforming their Pythagorean projection by 4 or more wins frequently regress toward their net rating over the rest of the 82-game schedule.",
    ],
    workedExample: {
      title: "Example: Net rating vs. 82-game win pace",
      summary:
        "Compare a team averaging 117.0 points scored and 111.0 points allowed (+6.0 net margin) over 82 games.",
      points: [
        "Using the basketball Pythagorean formula: 117^13.91 / (117^13.91 + 111^13.91) ≈ 67.6% expected win rate.",
        "Over an 82-game regular season, 67.6% projects to roughly 55 wins and 27 losses.",
        "If that same team is currently 18–15 (54.5%) after 33 games, its scoring margin suggests it is stronger than its current record.",
      ],
    },
    faqs: [
      { q: "What is Pythagorean expectation?", a: "A formula originally developed by Bill James that estimates expected winning percentage from points scored and points allowed. For NBA basketball the exponent is typically around 13.9." },
      { q: "Why does point differential matter?", a: "A team's scoring margin is a much larger sample of possessions than final game outcomes and is less noisy than close-game luck." },
      { q: "Can I model a partial season?", a: "Yes. Enter points scored and allowed so far, or per-game averages, and project across any game count up to 82." },
    ],
  },
  "playoff-bracket-simulator": {
    steps: [
      { title: "Set the bracket", body: "Choose an 8- or 16-team field and review the conference matchups." },
      { title: "Pick or simulate", body: "Manually choose each series winner, or simulate rounds weighted by seed strength." },
      { title: "See your champion", body: "Advance through the four best-of-seven rounds to reveal your NBA Finals winner." },
    ],
    overview: [
      "The NBA postseason runs as a 16-team, four-round bracket — First Round, Conference Semifinals, Conference Finals, and the NBA Finals — with every series played as a best-of-seven format. Top seeds enjoy home-court advantage (games 1, 2, 5, and 7 at home), which historically tilts seven-game series sharply toward the 1- and 2-seeds.",
      "Even so, matchup styles, injuries, and Play-In upsets regularly reshape the bracket. Use manual picks to map out your real postseason predictions or run weighted simulations to see how often lower seeds break through to the Finals.",
    ],
    workedExample: {
      title: "Example: Tracking a 16-game championship path",
      summary:
        "Any team lifting the Larry O'Brien Trophy must win four consecutive best-of-seven series without losing four times in any round.",
      points: [
        "Round 1 pits 1 vs 8, 4 vs 5, 3 vs 6, and 2 vs 7 in each conference.",
        "Conference Semifinals and Conference Finals reward depth and playoff net rating over regular-season seeding.",
        "In the NBA Finals, home-court advantage goes to the finalist with the better regular-season record rather than conference seed.",
      ],
    },
    faqs: [
      { q: "How does the simulator pick winners?", a: "By default it weights the higher seed as more likely to win while leaving realistic room for lower-seed upsets." },
      { q: "Can I run my own picks?", a: "Yes. Click any team to advance them manually, or mix manual picks with simulated rounds." },
      { q: "Is this connected to live NBA playoff data?", a: "No. It is an interactive generic bracket simulator for fans and is not affiliated with the NBA." },
    ],
  },
  "team-salary-trade-simulator": {
    steps: [
      { title: "Explore payrolls", body: "Browse all 30 teams, expand contracts, and edit any salary or year to model custom scenarios." },
      { title: "Build a trade", body: "Pick two teams, then select players, cash, and draft picks each side sends." },
      { title: "Check CBA legality", body: "Read rule-by-rule checks: salary matching, roster size, apron hard caps, cash limits, no-trade clauses, and pick inventory." },
    ],
    overview: [
      "NBA trades are governed by strict Collective Bargaining Agreement salary-matching bands rather than simple dollar-for-dollar swaps. Under 2026–27 rules, teams below the first apron ($209.015M) can absorb up to 200% + $250K on small outgoing deals, outgoing + $7.5M in the mid band, or 125% + $250K on large packages.",
      "Once a franchise crosses the first apron ($209.015M), incoming salary is capped at 100% of outgoing salary. Crossing the second apron ($221.686M) adds even harsher bans: no aggregating multiple player contracts to match a star's salary, no cash included in trades, and frozen future first-round picks.",
    ],
    workedExample: {
      title: "Example: Trading a $30.0M star from a second-apron team",
      summary:
        "Suppose a second-apron club tries to combine a $20.0M starter and a $10.0M bench wing to acquire one $30.0M player.",
      points: [
        "Even though $20.0M + $10.0M equals $30.0M (100% match), the trade is ILLEGAL for a second-apron team because salary aggregation is prohibited.",
        "If the receiving team is below the first apron and sends out a single $24.0M player, it can legally take back up to $30.25M (125% + $250K = $30.25M).",
        "Always check whether a trade leaves either team above $209.015M or $221.686M post-trade, because ending payroll determines which apron band applies.",
      ],
    },
    faqs: [
      { q: "How does salary matching work?", a: "Teams below the first apron can take back 200% + $250K of outgoing salary under $7.5M, outgoing + $7.5M between $7.5M and $29M, or 125% + $250K above $29M. Apron teams are limited to 100% matching." },
      { q: "What are the first and second aprons?", a: "For 2026–27, the first apron is $209.015M and the second apron is $221.686M. Second-apron teams face the harshest limits, including no cash in trades and no salary aggregation." },
      { q: "Can I add my own rules?", a: "Yes. The rule engine is a registry of pure TypeScript functions that developers can inspect and extend on GitHub." },
      { q: "Is the data real?", a: "Player salaries are 2026–27 cap figures sourced from HoopsHype (retrieved November 19, 2026); league thresholds are the official NBA 2026–27 numbers. Only top listed contracts per team are included, and every value is editable." },
      { q: "Does this cover every CBA edge case?", a: "No. It models the major headline CBA rules. Real deals can also involve Base Year Compensation, trade exceptions, poison-pill contracts, and the Stepien rule." },
    ],
  },
  "player-comparison": {
    steps: [
      { title: "Enter two players", body: "Label both players you want to compare side by side." },
      { title: "Fill in their stats", body: "Enter per-game averages — points, rebounds, assists, steals, blocks, threes, and shooting splits." },
      { title: "Review the breakdown", body: "Compare category by category with visual bars and an overall summary." },
    ],
    overview: [
      "Comparing players across different team contexts requires looking beyond points per game. A secondary scorer shooting 48% from the field and 39% from three with low turnovers often creates more winning possessions than a primary option putting up 24 points on heavy volume and 41% shooting.",
      "Side-by-side normalization makes weaknesses obvious — whether it is free-throw volume, assist-to-turnover ratio, or defensive playmaking (steals plus blocks). You can also enter per-36-minute numbers to compare a high-minute starter fairly against an emerging sixth man.",
    ],
    workedExample: {
      title: "Example: Comparing starter volume vs. per-36 efficiency",
      summary:
        "Compare Player A (22.0 PPG, 4.5 RPG, 5.0 APG, 45% FG, 36% 3P in 35 MPG) with Player B (18.5 PPG, 6.2 RPG, 3.8 APG, 51% FG, 41% 3P in 29 MPG).",
      points: [
        "Raw per-game points favor Player A (+3.5 PPG) and assists (+1.2 APG).",
        "Shooting efficiency (+6% FG, +5% 3P) and rebounding (+1.7 RPG) lean strongly toward Player B.",
        "Adjusting both lines to per-36 minutes reveals Player B actually scores at a virtually identical pace with far better efficiency.",
      ],
    },
    faqs: [
      { q: "Where do I find the stats?", a: "You can grab per-game averages directly from our 355 NBA player pages, ESPN, or NBA.com." },
      { q: "How is the overall edge calculated?", a: "Each statistical category is compared directly and weighted across scoring, rebounding, playmaking, defense, and efficiency." },
      { q: "Does it account for minutes played?", a: "Enter raw per-game lines to compare actual nightly output, or enter per-36 figures for a pace- and minutes-adjusted comparison." },
    ],
  },
  "trade-proposal-generator": {
    steps: [
      { title: "Pick your team and goal", body: "Choose one of 30 teams, then select balanced deal, payroll relief, or star target." },
      { title: "Review legal packages", body: "Each proposal lists outgoing and incoming players, salary deltas, and post-trade cap status." },
      { title: "Test in full simulator", body: "Send any proposal to the full trade simulator to add draft picks, cash, or extra players." },
    ],
    overview: [
      "Building a legal NBA trade by hand is tedious because both franchises must simultaneously pass salary-matching bands, roster-size limits, no-trade clauses, and apron hard caps. Most fan trade proposals fail simply because a second-apron team cannot aggregate contracts or a taxpayer takes back 126% instead of 100%.",
      "This generator scans 1-for-1, 2-for-1, and 1-for-2 contract combinations across real 2026–27 payrolls and surfaces only deals that pass our CBA engine on both sides. From there, you can sort by cap relief or target a specific player you want to acquire.",
    ],
    workedExample: {
      title: "Example: Finding payroll relief for an apron team",
      summary:
        "Suppose a team sitting $5M over the $209.015M first apron wants to drop below the apron before the trade deadline.",
      points: [
        "Choosing 'Payroll relief' prioritizes outgoing-heavy packages where the partner team has cap space or a smaller matching contract.",
        "Because the first-apron team cannot take back more than 100% of outgoing salary, every returned proposal automatically obeys the 100% ceiling.",
        "Opening the top match in the Trade Simulator shows the exact dollar drop below $209.015M and restores the non-taxpayer mid-level exception.",
      ],
    },
    faqs: [
      { q: "How is a proposal generated?", a: "The tool tests 1-for-1, 2-for-1 and 1-for-2 packages from listed contracts. A deal appears only if both teams pass salary matching, roster size, apron hard caps and no-trade checks." },
      { q: "What does 'balanced deal' mean?", a: "Proposals are ranked by how closely the salaries match and how few players are involved, so the cleanest cap-compliant swaps appear first." },
      { q: "Can I search for a specific player?", a: "Yes. Use the target player selector to filter for legal deals that bring that player to your chosen franchise." },
      { q: "Why are some deals missing?", a: "Only the top 10–12 contracts per team are listed, and the generator checks three package shapes. Deals relying on minimum contracts, exceptions, or three teams require the full simulator." },
      { q: "Are these real trade rumours?", a: "No. They are cap-compliance exercises built from public 2026–27 salary snapshots and CBA rules." },
    ],
  },
  "honours-comparison": {
    steps: [
      { title: "Pick your players", body: "Search 355 players on 2026–27 rosters and add two to four of them side by side." },
      { title: "Filter and sort", body: "Filter by MVP, Finals MVP, All-NBA, All-Defensive, NBA Cup, or college awards, and hide shared honours." },
      { title: "Read the verdict", body: "Spot category leaders and read the automated summary of exclusive wins and timeline spans." },
    ],
    overview: [
      "Career debates often compare players across different positions and eras without separating regular-season accolades from postseason hardware or defensive recognition. Grouping 31 recorded award types into clean categories lets you see at a glance whether a player's resume is driven by All-NBA peak selections, Finals MVPs, or two-way All-Defensive teams.",
      "Because all counts and years come from the same verified ESPN athlete snapshot used on our player pages, you can stack up to four stars — or compare teammates and draft-class peers — without manually cross-checking dozens of seasons.",
    ],
    workedExample: {
      title: "Example: Comparing All-NBA peak vs. defensive hardware",
      summary:
        "Stacking two perennial All-Stars side by side highlights differences that total award counts hide.",
      points: [
        "Filtering to All-NBA teams separates First-Team selections from Third-Team appearances by exact season.",
        "Toggling 'Hide shared honours' removes awards both players have won so unique accolades (like DPOY or Finals MVP) stand out.",
        "College national honours (Wooden, Naismith, All-American) appear in their own section so NCAA and NBA resumes stay clearly separated.",
      ],
    },
    faqs: [
      { q: "What counts as an honour?", a: "All-NBA, All-Defensive and All-Rookie teams, MVP, Finals MVP, All-Star Game MVP, Conference Finals MVP, annual awards (ROY, DPOY, 6MOY, MIP, Clutch Player), NBA Cup honours and college national awards. Team championship rings and All-Star selections are not included in the source feed." },
      { q: "Where does the data come from?", a: "ESPN's public athlete records, retrieved on November 19, 2026 and matched to 2026–27 rosters. 168 of the 355 listed players have at least one honour on record." },
      { q: "Why do championship rings not appear?", a: "Team championships and All-Star selections are not part of this ESPN individual-honours endpoint; only recorded individual award selections are counted." },
      { q: "Can I compare more than two players?", a: "Yes — up to four players side by side, with horizontal scrolling on smaller screens." },
      { q: "Does this settle who is the better player?", a: "No. It compares recorded individual honours only; era, team context, and efficiency stats are not weighted." },
    ],
  },
};
