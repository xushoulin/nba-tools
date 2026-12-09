import type { Metadata } from "next";
import Link from "next/link";
import { INITIAL_TEAMS, LEAGUE, SOURCE_URLS } from "@/lib/salary-data";
import { teamSummary } from "@/lib/team-view";
import { OG_IMAGE, SITE_NAME, SITE_URL, trimDescription } from "@/lib/tools";

const DESCRIPTION = trimDescription(
  `NBA salary cap for ${LEAGUE.season}: the official $${LEAGUE.salaryCap}M cap, $${LEAGUE.luxuryTax}M tax line, first and second aprons, and how each threshold works.`,
  155,
);

export const metadata: Metadata = {
  title: `NBA Salary Cap ${LEAGUE.season} — Cap, Tax & Apron Thresholds`,
  description: DESCRIPTION,
  alternates: { canonical: "/salary-cap-2026-27" },
  openGraph: {
    title: `NBA Salary Cap ${LEAGUE.season} — Cap, Tax & Apron Thresholds | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/salary-cap-2026-27",
    images: OG_IMAGE,
  },
};

const THRESHOLDS = [
  {
    label: "Salary cap",
    value: LEAGUE.salaryCap,
    tone: "bg-gray-50 text-gray-700",
    detail: "The soft ceiling on team payroll. Teams can go over it using exceptions.",
  },
  {
    label: "Luxury tax line",
    value: LEAGUE.luxuryTax,
    tone: "bg-amber-50 text-amber-800",
    detail: "Payroll above this line triggers a progressive luxury tax bill.",
  },
  {
    label: "First apron",
    value: LEAGUE.firstApron,
    tone: "bg-orange-50 text-orange-800",
    detail: "Crossing it limits trade matching and removes the full mid-level exception.",
  },
  {
    label: "Second apron",
    value: LEAGUE.secondApron,
    tone: "bg-red-50 text-red-800",
    detail: "The hardest line: no aggregating salaries, no cash in trades, frozen picks.",
  },
];

export default function SalaryCap2027Page() {
  const teams = [...INITIAL_TEAMS]
    .map((t) => ({ team: t, s: teamSummary(t) }))
    .sort((a, b) => b.s.capDelta - a.s.capDelta);

  const underCap = teams.filter((x) => x.s.capDelta <= 0).length;

  const faqs = [
    {
      q: `What is the NBA salary cap for ${LEAGUE.season}?`,
      a: `The ${LEAGUE.season} NBA salary cap is $${LEAGUE.salaryCap}M per team, announced by the league on July 1, 2026. It is a soft cap: teams can exceed it by using exceptions such as Bird rights, the mid-level exception and minimum contracts.`,
    },
    {
      q: `What is the luxury tax line and the first and second aprons in ${LEAGUE.season}?`,
      a: `For ${LEAGUE.season}, the luxury tax line is $${LEAGUE.luxuryTax}M, the first apron is $${LEAGUE.firstApron}M, and the second apron is $${LEAGUE.secondApron}M. The aprons sit above the tax line and carry progressively stricter roster-building restrictions.`,
    },
    {
      q: "Is the NBA salary cap the same as the luxury tax?",
      a: "No. The salary cap is the spending baseline; the luxury tax is a penalty on payroll above the tax line, which sits well above the cap. Teams can go over the cap without paying tax until they cross the tax line.",
    },
    {
      q: "How many NBA teams are under the cap?",
      a: `In the current ${LEAGUE.season} snapshot, ${underCap} of ${INITIAL_TEAMS.length} teams have payroll at or below the $${LEAGUE.salaryCap}M cap. See the full ranked tracker for each team's exact cap space.`,
    },
  ];

  const pageUrl = `${SITE_URL}/salary-cap-2026-27`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: `NBA Salary Cap ${LEAGUE.season}`,
        url: pageUrl,
        description: DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: `Salary Cap ${LEAGUE.season}`, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-court">Home</Link>
        <span aria-hidden>/</span>
        <span className="text-gray-700">Salary Cap {LEAGUE.season}</span>
      </nav>

      <header className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          🏀 Official {LEAGUE.season} thresholds · announced July 1, 2026
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          NBA salary cap {LEAGUE.season}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          The official {LEAGUE.season} NBA salary cap is ${LEAGUE.salaryCap}M, with a ${LEAGUE.luxuryTax}M luxury tax line
          and two hard apron levels. Here is every threshold, what each one means, and where all 30 teams stand.
        </p>
      </header>

      {/* Threshold cards */}
      <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {THRESHOLDS.map((t) => (
          <div key={t.label} className={`card p-5 ${t.tone}`}>
            <div className="text-[11px] font-bold uppercase tracking-wide opacity-70">{t.label}</div>
            <div className="mt-1 text-2xl font-extrabold tabular-nums">${t.value.toFixed(3)}M</div>
            <p className="mt-2 text-xs leading-relaxed opacity-80">{t.detail}</p>
          </div>
        ))}
      </section>

      {/* Threshold table */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-ink">{LEAGUE.season} league thresholds</h2>
        <div className="card mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">Threshold</th>
                  <th className="px-4 py-3 text-right font-semibold">{LEAGUE.season} amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ["Salary cap", LEAGUE.salaryCap],
                  ["Luxury tax line", LEAGUE.luxuryTax],
                  ["First apron", LEAGUE.firstApron],
                  ["Second apron", LEAGUE.secondApron],
                  ["Minimum team salary", LEAGUE.minimumTeamSalary],
                ].map(([label, value]) => (
                  <tr key={label as string} className="transition hover:bg-gray-50">
                    <td className="px-4 py-3 font-semibold text-ink">{label as string}</td>
                    <td className="px-4 py-3 text-right font-bold tabular-nums text-ink">
                      ${(value as number).toFixed(3)}M
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-gray-500">
          Source:{" "}
          <a href={SOURCE_URLS.nbaCapRelease} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
            the NBA&apos;s official {LEAGUE.season} cap release
          </a>{" "}
          (July 1, 2026). thresholds apply to the {LEAGUE.season} league year.
        </p>
      </section>

      {/* How it works */}
      <section className="card mt-10 p-6">
        <h2 className="text-xl font-bold text-ink">How the salary cap works</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-600">
          <p>
            The NBA uses a soft salary cap. Teams may exceed the ${LEAGUE.salaryCap}M cap, but only through specific
            exceptions — Bird rights to re-sign their own players, the mid-level exception, the bi-annual exception,
            minimum-salary contracts and trade exceptions. Each exception has its own rules and limits.
          </p>
          <p>
            Above the cap, the next line is the luxury tax at ${LEAGUE.luxuryTax}M. Payroll beyond that point triggers a
            progressive tax bill. The two apron levels — ${LEAGUE.firstApron}M and ${LEAGUE.secondApron}M — then impose
            increasingly strict restrictions on trades, exceptions and future draft picks.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
            <Link href="/guides/how-nba-salary-cap-works" className="text-court hover:underline">
              Full salary cap guide →
            </Link>
            <Link href="/salary-cap-calculator" className="text-court hover:underline">
              Salary cap calculator →
            </Link>
            <Link href="/luxury-tax-calculator" className="text-court hover:underline">
              Luxury tax calculator →
            </Link>
          </div>
        </div>
      </section>

      {/* Team cap space snapshot */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-ink">Where the 30 teams stand</h2>
            <p className="mt-1 text-sm text-gray-500">
              Ranked by room under the ${LEAGUE.salaryCap}M cap. {underCap} teams are at or below the cap.
            </p>
          </div>
          <Link href="/cap-space" className="btn-ghost text-xs">
            Full cap space tracker →
          </Link>
        </div>
        <div className="card grid gap-px overflow-hidden bg-gray-200 sm:grid-cols-2 lg:grid-cols-3">
          {teams.slice(0, 12).map(({ team, s }) => (
            <Link
              key={team.id}
              href={`/teams/${team.id}`}
              className="flex items-center justify-between gap-2 bg-white px-4 py-3 transition hover:bg-orange-50/40"
            >
              <span className="truncate text-sm font-semibold text-ink">{team.city} {team.name}</span>
              <span className={`shrink-0 text-sm font-bold tabular-nums ${s.capDelta <= 0 ? "text-green-600" : "text-gray-500"}`}>
                {s.capDelta <= 0 ? `$${Math.abs(s.capDelta).toFixed(1)}M room` : `$${s.capDelta.toFixed(1)}M over`}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-ink">Frequently asked questions</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="card group p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-ink">
                {faq.q}
                <span className="text-gray-400 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="mt-8 text-xs leading-relaxed text-gray-500">
        League thresholds from the{" "}
        <a href={SOURCE_URLS.nbaCapRelease} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          NBA&apos;s official {LEAGUE.season} release
        </a>
        . Team payroll snapshots from{" "}
        <a href={SOURCE_URLS.hoopshypeTeams} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
          HoopsHype
        </a>
        . NBA Tools is an independent fan project, not affiliated with the NBA.
      </p>
    </main>
  );
}
