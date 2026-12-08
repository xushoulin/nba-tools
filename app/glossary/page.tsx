import type { Metadata } from "next";
import Link from "next/link";
import { GLOSSARY_COUNT, GLOSSARY_GROUPS } from "@/lib/glossary";
import { LEAGUE } from "@/lib/salary-data";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/tools";

export const metadata: Metadata = {
  title: `NBA Glossary ${LEAGUE.season} — Salary Cap, Contract & Trade Terms`,
  description:
    "Plain-English NBA glossary: salary cap, apron, Bird rights, trade rules, contract types and fantasy terms, with 2026-27 thresholds and links to deeper guides.",
  alternates: { canonical: "/glossary" },
  openGraph: {
    title: `NBA Glossary | ${SITE_NAME}`,
    description: "Every NBA cap, contract, trade and fantasy term, explained without the legalese.",
    url: "/glossary",
    images: OG_IMAGE,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "DefinedTermSet",
      name: "NBA Glossary",
      url: `${SITE_URL}/glossary`,
      description: `Salary cap, contract, trade and fantasy terms for the ${LEAGUE.season} NBA season.`,
      hasDefinedTerm: GLOSSARY_GROUPS.flatMap((group) =>
        group.terms.map((term) => ({
          "@type": "DefinedTerm",
          name: term.term,
          description: term.definition,
          identifier: term.id,
          inDefinedTermSet: `${SITE_URL}/glossary`,
        })),
      ),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Glossary", item: `${SITE_URL}/glossary` },
      ],
    },
  ],
};

export default function GlossaryPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-court">Home</Link>
        <span aria-hidden>/</span>
        <span className="text-gray-700">Glossary</span>
      </nav>

      <div className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          📚 {GLOSSARY_COUNT} terms · {LEAGUE.season}
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">NBA glossary</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
          The salary-cap, contract, trade and fantasy terms that show up in every NBA conversation, written in plain
          English. Each entry uses the official {LEAGUE.season} figures where a number applies, and links to the guide or
          tool that goes deeper. This is reference material for fans, not legal advice.
        </p>
        <p className="mt-2 text-xs text-gray-500">
          2026-27 lines used throughout: cap ${LEAGUE.salaryCap}M · tax ${LEAGUE.luxuryTax}M · first apron $
          {LEAGUE.firstApron}M · second apron ${LEAGUE.secondApron}M.
        </p>
      </div>

      <nav aria-label="Glossary sections" className="mb-8 flex flex-wrap gap-2">
        {GLOSSARY_GROUPS.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 transition hover:border-court hover:text-court"
          >
            {group.title}
          </a>
        ))}
      </nav>

      {GLOSSARY_GROUPS.map((group) => (
        <section key={group.id} id={group.id} className="mb-12 scroll-mt-24">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-ink">{group.title}</h2>
            <p className="mt-1 text-sm text-gray-500">{group.intro}</p>
          </div>
          <dl className="grid gap-3 sm:grid-cols-2">
            {group.terms.map((term) => (
              <div key={term.id} id={term.id} className="card scroll-mt-24 p-4">
                <dt className="font-bold text-ink">{term.term}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-gray-600">
                  {term.definition}
                  {term.related && (
                    <Link href={term.related.href} className="mt-2 block text-sm font-semibold text-court hover:underline">
                      {term.related.label} →
                    </Link>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <section className="card bg-orange-50/40 p-6">
        <h2 className="text-lg font-bold text-ink">Put the terms to work</h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-court">
          <Link href="/salary-cap-calculator" className="hover:underline">Salary cap calculator →</Link>
          <Link href="/team-salary-trade-simulator" className="hover:underline">Trade simulator →</Link>
          <Link href="/trade-proposal-generator" className="hover:underline">Trade proposal generator →</Link>
          <Link href="/guides" className="hover:underline">All cap guides →</Link>
        </div>
      </section>

      <p className="mt-6 text-xs leading-relaxed text-gray-400">
        Definitions follow the NBA&apos;s published 2026-27 thresholds and the CBA concepts covered in our guides. They are
        simplified for fans; real transactions can involve base-year compensation, trade exceptions, poison pills and
        other clauses that change the math.
      </p>
    </main>
  );
}
