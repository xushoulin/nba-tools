type Faq = { q: string; a: string };
type Step = { title: string; body: string };

export const TOOL_CONTENT: Record<string, { steps: Step[]; faqs: Faq[] }> = {
  "salary-cap-calculator": {
    steps: [
      { title: "Enter contracts", body: "Add each player's annual salary. You can add or remove rows as needed." },
      { title: "Set the cap", body: "The official 2026–27 cap is preset. Adjust it any time to model future seasons." },
      { title: "Read the results", body: "See total payroll, remaining cap space, and your luxury tax position instantly." },
    ],
    faqs: [
      { q: "What is the NBA salary cap?", a: "The salary cap is the limit on how much a team can spend on player salaries in a season. For 2026–27 the cap is $164.961 million, the luxury tax line is $200.428 million, and the minimum team salary is $148.465 million." },
      { q: "Can a team go over the cap?", a: "Yes. Teams can exceed the cap using exceptions such as the Bird exception, mid-level exception, and by re-signing their own players. Going over the first apron ($209.015M) and second apron ($221.686M) triggers increasingly strict roster restrictions." },
      { q: "Is this calculator official?", a: "No. NBA Tools is independent and not affiliated with the NBA. Figures are for estimation and entertainment purposes." },
      { q: "Does my data leave my browser?", a: "No. All calculations happen locally in your browser. Nothing is stored or transmitted." },
    ],
  },
  "luxury-tax-calculator": {
    steps: [
      { title: "Enter team salary", body: "Input your team's total payroll for the season." },
      { title: "Set the tax line", body: "The official 2026–27 luxury tax threshold is preset at $200.428 million." },
      { title: "Pick taxpayer status", body: "Repeat taxpayers pay higher rates. Choose your status to see the correct bill." },
    ],
    faqs: [
      { q: "How is NBA luxury tax calculated?", a: "Luxury tax uses progressive brackets. For each $5 million a team is over the tax line, the per-dollar rate increases — starting at $1.50 per dollar and climbing to $3.75 or more for large overages. Repeat taxpayers pay a $0.50 surcharge per bracket." },
      { q: "What is the first and second apron?", a: "The aprons are thresholds above the tax line that trigger roster-building restrictions. The first apron limits certain transactions; the second apron imposes much harsher limits including frozen draft picks." },
      { q: "Who receives luxury tax money?", a: "Tax revenue is distributed among teams that stay below the tax line, and a portion goes to the league." },
    ],
  },
  "fantasy-trade-analyzer": {
    steps: [
      { title: "Add players per side", body: "List the players each team is sending, with an approximate fantasy value (0–10) for each." },
      { title: "Compare totals", body: "See combined value, per-category strength, and which side wins on paper." },
      { title: "Adjust and re-run", body: "Tweak values based on your league's scoring to pressure-test the deal." },
    ],
    faqs: [
      { q: "How is trade value determined?", a: "You assign each player a 0–10 value based on your own ranking or a site Like FantasyPros. The analyzer sums each side and compares, factoring in the number of players." },
      { q: "Does this work for all fantasy formats?", a: "Yes. It is format-agnostic — you supply the values, so it works for 9-cat, points leagues, or keeper formats." },
      { q: "Should I trust the winner label?", a: "It is a starting point, not gospel. Consider roster needs, schedule, and injuries before accepting any trade." },
    ],
  },
  "fantasy-points-calculator": {
    steps: [
      { title: "Choose a scoring format", body: "Pick standard 9-category, points league, or enter your own custom weights." },
      { title: "Enter a box score", body: "Fill in the player's stats — points, rebounds, assists, steals, blocks, turnovers, threes, and shooting percentages." },
      { title: "Get the fantasy score", body: "See the projected fantasy points for that line, updated as you type." },
    ],
    faqs: [
      { q: "What is a points league?", a: "A fantasy format where each statistical category is worth a set number of points. For example 1 point per actual point, 1.2 per rebound, and so on." },
      { q: "What is 9-category fantasy basketball?", a: "A format where teams compete each week in nine categories: points, rebounds, assists, steals, blocks, three-pointers, field goal %, free throw %, and turnovers." },
      { q: "Can I use custom scoring?", a: "Yes. Switch to custom mode and set your own weight for every category to match your league's rules." },
    ],
  },
  "advanced-stats-calculator": {
    steps: [
      { title: "Enter basic box score stats", body: "Fill in field goals, free throws, points, assists, turnovers, minutes, and rebounds." },
      { title: "Add team context", body: "Team pace and possessions improve the accuracy of rate stats like usage." },
      { title: "Read advanced metrics", body: "Get PER, True Shooting %, Effective FG %, Usage Rate, and more, explained in plain English." },
    ],
    faqs: [
      { q: "What is PER?", a: "Player Efficiency Rating is a per-minute measure of a player's statistical production, normalized so the league average is 15. It rewards efficient scoring, rebounding, playmaking, and defense." },
      { q: "What is True Shooting percentage?", a: "TS% measures shooting efficiency accounting for three-pointers and free throws. It is calculated as points divided by twice the true shooting attempts." },
      { q: "How accurate is this calculator?", a: "It uses the standard published formulas. Results match Basketball-Reference style metrics closely for single-game or season totals." },
    ],
  },
  "record-predictor": {
    steps: [
      { title: "Enter points for and against", body: "Input the team's total points scored and allowed over the sample." },
      { title: "See expected win percentage", body: "The Pythagorean formula converts scoring margin into an expected winning percentage." },
      { title: "Project the record", body: "Multiply by the number of games to get a projected win-loss record." },
    ],
    faqs: [
      { q: "What is Pythagorean expectation?", a: "A formula by Bill James that estimates a team's expected winning percentage from points scored and points allowed. For basketball the exponent is typically around 13.9." },
      { q: "Why does it matter?", a: "A team's point differential is often a better predictor of future performance than its actual record, which can be skewed by close games." },
      { q: "Can I model a full season?", a: "Yes. Enter full-season totals for a complete projection, or partial-season totals to see the current pace." },
    ],
  },
  "playoff-bracket-simulator": {
    steps: [
      { title: "Set the bracket", body: "Choose an 8- or 16-team field and see the matchups." },
      { title: "Pick or simulate", body: "Manually choose each series winner, or let the simulator pick based on seed strength plus randomness." },
      { title: "See your champion", body: "Advance through the rounds to reveal your predicted NBA champion." },
    ],
    faqs: [
      { q: "How does the simulator pick winners?", a: "By default it weights the higher seed as more likely to win, but adds randomness so upsets happen — just like real playoffs." },
      { q: "Can I run my own picks?", a: "Yes. Click any team to advance them. You can mix manual picks with simulated rounds." },
      { q: "Is this a real playoff bracket?", a: "It is a generic simulator. It does not use live NBA playoff data and is not affiliated with the NBA." },
    ],
  },
  "team-salary-trade-simulator": {
    steps: [
      { title: "Explore payrolls", body: "Browse all 30 teams. Expand a team to see every contract's salary, years and total value. Edit any figure to model your own scenario." },
      { title: "Build a trade", body: "Switch to the Trade Simulator, pick two teams, then select players, cash and draft picks each side sends." },
      { title: "Check legality", body: "See a verdict and rule-by-rule breakdown: salary matching, roster size, apron hard caps, cash limits, no-trade clauses and pick inventory." },
    ],
    faqs: [
      { q: "How does salary matching work?", a: "Teams below the first apron can take back 200% + $250K of outgoing salary under $7.5M, outgoing + $7.5M between $7.5M and $29M, or 125% + $250K above $29M. Apron teams are limited to roughly 100% matching." },
      { q: "What are the first and second aprons?", a: "Thresholds above the tax line that trigger roster restrictions. For 2026–27 the first apron is $209.015M and the second apron is $221.686M. Second-apron teams face the harshest limits, including no cash trades and no salary aggregation." },
      { q: "Can I add my own rules?", a: "Yes. The rule engine is a registry of pure functions. Developers can call registerRule() with a custom evaluate function — see the developer note at the bottom of the tool." },
      { q: "Is the data real?", a: "The player salaries are real 2026–27 cap figures sourced from HoopsHype and pulled on 19 Nov 2026; league thresholds are the official NBA 2026–27 numbers. Only the top 10–12 contracts per team are listed, so a team's editable roster total runs a little below its official cap hit — both figures are shown. Every value can be edited." },
      { q: "Does this cover every CBA rule?", a: "No. It models the major headline rules. Real trades also involve BYC, trade exceptions, poison-pill contracts, the Stepien rule and more. Always consult official sources." },
    ],
  },
  "player-comparison": {
    steps: [
      { title: "Pick two players", body: "Enter names for the two players you want to compare." },
      { title: "Fill in their stats", body: "Enter per-game numbers — points, rebounds, assists, steals, blocks, threes, and shooting percentages." },
      { title: "See the edge", body: "Compare category by category with visual bars and an overall score." },
    ],
    faqs: [
      { q: "Where do I find the stats?", a: "Any box score source works — Basketball-Reference, ESPN, or NBA.com. Enter per-game averages for a fair comparison." },
      { q: "How is the overall edge calculated?", a: "Each category is normalized and averaged into a single score so you can see which player has the stronger all-around line." },
      { q: "Does it account for minutes?", a: "You can compare raw per-game numbers or enter per-36 figures yourself for a minutes-adjusted comparison." },
    ],
  },
  "trade-proposal-generator": {
    steps: [
      { title: "Pick your team and goal", body: "Choose one of 30 teams, then tell the generator whether you want a balanced deal, payroll relief or the biggest name coming back." },
      { title: "Review the proposals", body: "Each card shows the players going out and coming back, the salary totals, and what happens to both teams' payrolls." },
      { title: "Verify before you post it", body: "Open any proposal in the full trade simulator to read every CBA check, add picks or cash, and adjust the terms." },
    ],
    faqs: [
      { q: "How is a proposal generated?", a: "The tool tests 1-for-1, 2-for-1 and 1-for-2 packages from the listed top contracts. A deal only appears if both sides pass salary matching, roster size, apron hard caps and the rest of the headline rule engine." },
      { q: "What does 'balanced deal' mean?", a: "Proposals are ranked by how closely the salaries match and how few players are involved, so the simplest cap-compliant trades appear first." },
      { q: "Can I search for a specific player?", a: "Yes. Use the target player selector and the generator only returns deals where your team receives that player." },
      { q: "Why are some deals missing?", a: "Only the top 10–12 contracts per team are in the dataset, and the generator searches three package shapes. Trades using smaller salaries, exceptions, third teams, cash or draft picks need the full simulator." },
      { q: "Are these real trade rumours?", a: "No. They are salary-cap exercises built from public figures and CBA rules, not reports of talks between teams." },
    ],
  },
  "honours-comparison": {
    steps: [
      { title: "Pick your players", body: "Search the 355 players on 2026–27 rosters and add two to four of them to the comparison — like stacking laptops side by side." },
      { title: "Filter and sort", body: "Narrow the table to one award category — MVP, Finals MVP, All-NBA, All-Defensive, NBA Cup, college national and more — hide the honours everyone shares, and sort by wins, name or recency." },
      { title: "Read the verdict", body: "Rows where the players differ are highlighted and the leader in each row is tagged. The report underneath sums up shared honours, exclusive wins and the year-by-year distribution." },
    ],
    faqs: [
      { q: "What counts as an honour?", a: "All-NBA, All-Defensive and All-Rookie teams, regular-season MVP, Finals MVP, All-Star Game MVP, Conference Finals MVP, the annual awards (Rookie of the Year, Defensive Player of the Year, Sixth Man, Most Improved, Clutch Player, Teammate of the Year), NBA Cup honours and college national awards such as the Wooden and Naismith Awards, All-American teams and Final Four MOP. Championship rings, All-Star selections and Hall of Fame induction are not in the source feed." },
      { q: "Where does the data come from?", a: "ESPN's public athlete records, retrieved on 19 November 2026 and matched to the 2026–27 rosters used across this site. 168 of the 355 listed players have at least one honour on record." },
      { q: "Why do the totals sometimes look low?", a: "Counts are award selections, not seasons, and only what the source records is counted. A four-time champion still shows zero rings here because team titles are not part of the dataset, and older honours can be missing entirely." },
      { q: "Can I compare more than two players?", a: "Yes — up to four side by side. On a phone the comparison table scrolls sideways while the honour names stay pinned to the left edge." },
      { q: "Does this settle who is the better player?", a: "No. It compares recorded honours only. Role, era, minutes, team success and playoff context are not weighted, so treat the result as reference material rather than a ranking." },
    ],
  },
};
