import type { Metadata } from "next";
import Link from "next/link";
import { OG_IMAGE, SITE_NAME, SITE_URL, TOOLS, type Tool } from "@/lib/tools";
import { TOOL_CONTENT } from "@/lib/tool-content";
import { guidesForTool } from "@/lib/guides";
import { LEAGUE } from "@/lib/salary-data";

export const metadata: Metadata = {
  title: "Free NBA Tools & Calculators",
  description: `${TOOLS.length} free NBA calculators and simulators for salary cap, luxury tax, trades, fantasy scoring, player comparison and season simulation. No signup — everything runs in your browser.`,
  alternates: { canonical: "/tools" },
  openGraph: {
    title: `Free NBA Tools & Calculators | ${SITE_NAME}`,
    description: "Every NBA calculator and simulator, in one place. Free, private and browser-only.",
    url: "/tools",
    images: OG_IMAGE,
  },
};

const GROUPS: { name: string; blurb: string; tools: Tool[] }[] = [
  {
    name: "Salary cap & CBA",
    blurb: `Model payrolls against the official ${LEAGUE.season} thresholds, then see what a trade does to cap space and tax exposure.`,
    tools: TOOLS.filter((t) =>
      ["salary-cap-calculator", "luxury-tax-calculator", "team-salary-trade-simulator", "trade-proposal-generator"].includes(t.slug),
    ),
  },
  {
    name: "Fantasy basketball",
    blurb: "Check a trade, score a box score, or compare two players before you set your lineup.",
    tools: TOOLS.filter((t) =>
      ["fantasy-trade-analyzer", "fantasy-points-calculator", "player-comparison", "honours-comparison"].includes(t.slug),
    ),
  },
  {
    name: "Season simulators",
    blurb: "Project a win-loss record from point differential or build a bracket the way you think it plays out.",
    tools: TOOLS.filter((t) =>
      ["record-predictor", "advanced-stats-calculator", "playoff-bracket-simulator"].includes(t.slug),
    ),
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Free NBA Tools & Calculators",
      url: `${SITE_URL}/tools`,
      description: "All free NBA calculators and simulators, grouped by salary, fantasy and season tools.",
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: TOOLS.length,
        itemListElement: TOOLS.map((tool, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: tool.title,
          url: `${SITE_URL}/${tool.slug}`,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
      ],
    },
  ],
};

export default function ToolsIndexPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-court">
          Home
        </Link>
        <span aria-hidden>/</span>
        <span className="text-gray-700">Tools</span>
      </nav>

      <div className="mb-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          🏀 {TOOLS.length} free tools · No signup
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Free NBA tools &amp; calculators
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
          Every tool here runs entirely in your browser: enter a number, get an answer, and nothing you type is
          stored on a server. Start with the salary cap calculator for payroll and tax, the trade simulator for
          two-team deals, or the fantasy tools for your next lineup decision. All figures use the{" "}
          {LEAGUE.season} season thresholds and public data sources linked on each tool page.
        </p>
      </div>

      {GROUPS.map((group) => (
        <section key={group.name} className="mb-12">
          <h2 className="text-2xl font-bold text-ink">{group.name}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">{group.blurb}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {group.tools.map((tool) => {
              const content = TOOL_CONTENT[tool.slug];
              const guides = guidesForTool(tool.slug);
              return (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}`}
                  className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-court hover:shadow-lg"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{tool.icon}</span>
                    <div>
                      <h3 className="font-bold text-ink group-hover:text-court">{tool.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{tool.description}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
                    <span>{tool.category}</span>
                    <span>·</span>
                    <span>{content?.steps.length ?? 0} steps</span>
                    <span>·</span>
                    <span>{content?.faqs.length ?? 0} FAQs</span>
                    {guides[0] && (
                      <>
                        <span>·</span>
                        <span>Guide: {guides[0].shortTitle}</span>
                      </>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      <section className="card mt-4 bg-orange-50/40 p-6">
        <h2 className="text-lg font-bold text-ink">More ways to explore the data</h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-court">
          <Link href="/teams" className="hover:underline">
            All 30 team payrolls →
          </Link>
          <Link href="/players" className="hover:underline">
            All player profiles →
          </Link>
          <Link href="/guides" className="hover:underline">
            Cap &amp; contract guides →
          </Link>
          <Link href="/tax-bills" className="hover:underline">
            2026-27 tax bills →
          </Link>
          <Link href="/glossary" className="hover:underline">
            NBA glossary →
          </Link>
          <Link href="/news" className="hover:underline">
            Daily NBA news →
          </Link>
        </div>
      </section>
    </main>
  );
}
