import Link from "next/link";
import type { ReactNode } from "react";
import { relatedTools, SITE_URL } from "@/lib/tools";
import { guidesForTool } from "@/lib/guides";
import type { WorkedExample } from "@/lib/tool-content";
import { DATA_META, SOURCE_URLS } from "@/lib/salary-data";

type Faq = { q: string; a: string };
type Step = { title: string; body: string };

type Props = {
  title: string;
  description: string;
  icon: string;
  slug: string;
  children: ReactNode;
  steps: Step[];
  overview: string[];
  workedExample: WorkedExample;
  faqs: Faq[];
};

export default function ToolShell({
  title,
  description,
  icon,
  slug,
  children,
  steps,
  overview,
  workedExample,
  faqs,
}: Props) {
  const related = relatedTools(slug);
  const guides = guidesForTool(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: title,
        description,
        url: `${SITE_URL}/${slug}`,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
          { "@type": "ListItem", position: 3, name: title, item: `${SITE_URL}/${slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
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
        <Link href="/tools" className="hover:text-court">Tools</Link>
        <span aria-hidden>/</span>
        <span className="text-gray-700">{title}</span>
      </nav>
      {/* Hero */}
      <div className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          <span>{icon}</span> Free tool · No signup
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">{description}</p>
      </div>

      {/* Tool */}
      <section className="card p-5 sm:p-7">{children}</section>

      {/* How it works */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-ink">How it works</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="card p-5">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-court text-sm font-bold text-white">
                {i + 1}
              </div>
              <h3 className="font-bold text-ink">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why it matters & worked example */}
      <section className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">Why this matters in 2026–27</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-600">
            {overview.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
        <div className="card border-orange-100 bg-orange-50/40 p-6">
          <h2 className="text-xl font-bold text-ink">{workedExample.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">{workedExample.summary}</p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-gray-700">
            {workedExample.points.map((point) => (
              <li key={point} className="flex gap-2">
                <span aria-hidden className="font-bold text-court">▸</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mt-12">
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

      <section className="mt-10 border-t border-gray-200 pt-6">
        <h2 className="text-lg font-bold text-ink">Sources and methodology</h2>
        <p className="mt-2 text-xs leading-relaxed text-gray-500">
          Where this tool uses league thresholds, those figures come from the{" "}
          <a href={DATA_META.leagueSourceUrl} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
            NBA&apos;s official 2026-27 salary cap release
          </a>{" "}
          (July 1, 2026). Salary snapshots come from{" "}
          <a href={DATA_META.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
            HoopsHype
          </a>{" "}
          (retrieved November 19, 2026). Player, news and box-score data come from{" "}
          <a href={SOURCE_URLS.espnNba} target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
            ESPN
          </a>
          . Every calculation runs locally in your browser; results are estimates, not official figures. Built by the
          independent developer{" "}
          <a href="https://github.com/xushoulin" target="_blank" rel="noopener noreferrer" className="text-court hover:underline">
            xushoulin
          </a>
          ; see our{" "}
          <Link href="/editorial" className="text-court hover:underline">editorial standards</Link> for sources, update cadence and
          how to report a correction.
        </p>
      </section>

      {/* Related guides */}
      {guides.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-ink">The rules behind this tool</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="card flex items-start gap-3 border-orange-100 bg-orange-50/40 p-4 transition hover:border-court hover:shadow-md"
              >
                <span className="text-2xl">{guide.icon}</span>
                <div>
                  <div className="font-bold text-ink">{guide.title}</div>
                  <div className="mt-1 text-xs text-gray-500">{guide.readingMinutes} min read · updated 2026</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related tools */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-ink">More free tools</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {related.map((tool) => (
            <Link
              key={tool.slug}
              href={`/${tool.slug}`}
              className="card flex items-center gap-3 p-4 transition hover:border-court hover:shadow-md"
            >
              <span className="text-2xl">{tool.icon}</span>
              <div>
                <div className="font-bold text-ink">{tool.title}</div>
                <div className="text-xs text-gray-500">{tool.category}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
