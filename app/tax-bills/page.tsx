import type { Metadata } from "next";
import Link from "next/link";
import TeamLogo from "@/components/teams/TeamLogo";
import {
  INITIAL_TEAMS,
  LEAGUE,
  STATUS_COLOR,
  STATUS_LABEL,
  type ApronStatus,
} from "@/lib/salary-data";
import { luxuryTaxForPayroll } from "@/lib/luxury-tax";
import { teamSummary } from "@/lib/team-view";
import { OG_IMAGE, SITE_NAME, SITE_URL, trimDescription } from "@/lib/tools";

const PAGE_DESCRIPTION = trimDescription(
  `NBA luxury tax bills for ${LEAGUE.season}: all 30 teams ranked by estimated tax payments, using the $${LEAGUE.luxuryTax}M tax line and progressive first-time and repeater rates.`,
  155,
);

export const metadata: Metadata = {
  title: `NBA Luxury Tax Bills ${LEAGUE.season} — All 30 Teams Ranked`,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/tax-bills" },
  openGraph: {
    title: `NBA Luxury Tax Bills ${LEAGUE.season} — All 30 Teams Ranked`,
    description: PAGE_DESCRIPTION,
    url: "/tax-bills",
    images: OG_IMAGE,
  },
};

const money = (value: number, digits = 1) => `$${value.toFixed(digits)}M`;

export default function TaxBillsPage() {
  const rows = INITIAL_TEAMS.map((team) => {
    const summary = teamSummary(team);
    const over = Math.max(0, summary.official - LEAGUE.luxuryTax);
    return {
      team,
      summary,
      over,
      firstTime: luxuryTaxForPayroll(summary.official, false),
      repeater: luxuryTaxForPayroll(summary.official, true),
    };
  }).sort((a, b) => b.firstTime - a.firstTime || b.summary.official - a.summary.official);

  const taxpayers = rows.filter((row) => row.firstTime > 0);
  const totalFirstTime = taxpayers.reduce((sum, row) => sum + row.firstTime, 0);
  const totalRepeater = taxpayers.reduce((sum, row) => sum + row.repeater, 0);
  const highest = taxpayers[0];

  const countByStatus = (status: ApronStatus) => rows.filter((row) => row.summary.status === status).length;
  const secondApronCount = countByStatus("second_apron");
  const firstApronCount = countByStatus("first_apron");

  const faqs = [
    {
      q: "How are these NBA luxury tax bills calculated?",
      a: `Each bill starts with the team's published 2026-27 cap hit and taxes only the amount above the $${LEAGUE.luxuryTax}M tax line. The model uses five progressive brackets, from $1.50 per dollar to $3.75 per dollar for a first-time taxpayer, with the repeater surcharge added in the second column.`,
    },
    {
      q: "Which team has the highest NBA luxury tax bill in 2026-27?",
      a: highest
        ? `On this snapshot, the ${highest.team.city} ${highest.team.name} carry the largest estimated first-time bill at ${money(
            highest.firstTime,
            2,
          )}, on a ${money(highest.summary.official)} cap hit and ${money(highest.over)} above the tax line.`
        : "No team is above the tax line in the current snapshot.",
    },
    {
      q: "Why is my team's real tax bill different?",
      a: "The real luxury-tax payroll includes adjustments such as unlikely bonuses, dead money and cap holds, and the CBA adds more brackets and rules than this simplified model. Treat these figures as directional estimates, not official invoices.",
    },
    {
      q: "What is the difference between the first-time and repeater columns?",
      a: "The repeater rate applies to teams that paid the tax in at least three of the previous four seasons. The first-time column uses the standard rate for every bracket; the repeater column adds the surcharge. This page shows both because repeat-taxpayer status is not part of the salary snapshot.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dataset",
        name: "2026-27 NBA luxury tax bill estimates",
        description: PAGE_DESCRIPTION,
        url: `${SITE_URL}/tax-bills`,
        creator: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        variableMeasured: ["Team payroll", "Amount over tax line", "Estimated luxury tax bill"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Tax bills", item: `${SITE_URL}/tax-bills` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-court">Home</Link>
        <span aria-hidden>/</span>
        <span className="text-gray-700">Tax bills</span>
      </nav>

      <div className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          🧾 {taxpayers.length} taxpayers · {LEAGUE.season}
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">NBA luxury tax bills</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
          Every team&apos;s estimated 2026-27 luxury tax bill, based on the published cap hit and the ${LEAGUE.luxuryTax}M
          tax line. The first column uses standard rates; the second shows the repeater-tax surcharge for teams that paid
          in three of the past four seasons.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Teams over the tax</p>
          <p className="mt-1 text-3xl font-extrabold text-ink">{taxpayers.length}</p>
          <p className="mt-1 text-xs text-gray-500">{firstApronCount} above the first apron · {secondApronCount} above the second</p>
        </div>
        <div className="card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Combined first-time bill</p>
          <p className="mt-1 text-3xl font-extrabold text-ink">{money(totalFirstTime, 2)}</p>
          <p className="mt-1 text-xs text-gray-500">Repeater scenario: {money(totalRepeater, 2)}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Largest bill</p>
          <p className="mt-1 text-3xl font-extrabold text-ink">{highest ? money(highest.firstTime, 2) : "—"}</p>
          <p className="mt-1 text-xs text-gray-500">{highest ? `${highest.team.city} ${highest.team.name}` : "No taxpayers"}</p>
        </div>
      </div>

      <section className="mt-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-bold text-ink">All 30 teams</h2>
          <Link href="/luxury-tax-calculator" className="text-sm font-semibold text-court hover:underline">
            Calculate a custom bill →
          </Link>
        </div>
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">Team</th>
                  <th className="px-3 py-3 text-right font-semibold">Cap hit</th>
                  <th className="px-3 py-3 text-right font-semibold">Over tax</th>
                  <th className="px-3 py-3 text-right font-semibold">First-time bill</th>
                  <th className="px-4 py-3 text-right font-semibold">Repeater bill</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map(({ team, summary, over, firstTime, repeater }) => (
                  <tr key={team.id} className="transition hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <Link href={`/teams/${team.id}`} className="flex items-center gap-2.5 font-semibold text-ink hover:text-court">
                        <TeamLogo abbr={team.id} size={24} label={`${team.city} ${team.name} logo`} />
                        <span>{team.city} {team.name}</span>
                      </Link>
                      <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${STATUS_COLOR[summary.status]}`}>
                        {STATUS_LABEL[summary.status]}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-gray-600">{money(summary.official)}</td>
                    <td className="px-3 py-3 text-right tabular-nums text-gray-600">
                      {over > 0 ? money(over) : "—"}
                    </td>
                    <td className="px-3 py-3 text-right font-bold tabular-nums text-ink">
                      {firstTime > 0 ? money(firstTime, 2) : "—"}
                    </td>
                    <td className={`px-4 py-3 text-right tabular-nums ${repeater > 0 ? "font-bold text-orange-700" : "text-gray-400"}`}>
                      {repeater > 0 ? money(repeater, 2) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-gray-400">
          Cap hit is the published 2026-27 team figure from HoopsHype; the official tax payroll can differ. Bills use the
          five-bracket model in our calculator, so payrolls far above the line can carry a higher real bill. Repeater
          status is not asserted for any team — the second column is a scenario.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-ink">Frequently asked questions</h2>
        <div className="mt-5 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="card group p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-ink">
                {faq.q}
                <span className="text-gray-400 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="card mt-10 bg-orange-50/40 p-6">
        <h2 className="text-lg font-bold text-ink">Related tools</h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-court">
          <Link href="/luxury-tax-calculator" className="hover:underline">Luxury tax calculator →</Link>
          <Link href="/cap-space" className="hover:underline">Cap space tracker →</Link>
          <Link href="/salaries" className="hover:underline">Top salaries →</Link>
          <Link href="/expiring-contracts" className="hover:underline">Expiring contracts →</Link>
        </div>
      </section>
    </main>
  );
}
