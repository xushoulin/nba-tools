import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ToolShell from "@/components/ToolShell";
import { OG_IMAGE, SITE_URL, TOOLS, getTool, trimDescription } from "@/lib/tools";
import { TOOL_CONTENT } from "@/lib/tool-content";
import SalaryCapCalculator from "@/components/tools/SalaryCapCalculator";
import LuxuryTaxCalculator from "@/components/tools/LuxuryTaxCalculator";
import FantasyTradeAnalyzer from "@/components/tools/FantasyTradeAnalyzer";
import FantasyPointsCalculator from "@/components/tools/FantasyPointsCalculator";
import AdvancedStatsCalculator from "@/components/tools/AdvancedStatsCalculator";
import RecordPredictor from "@/components/tools/RecordPredictor";
import PlayoffBracketSimulator from "@/components/tools/PlayoffBracketSimulator";
import PlayerComparison from "@/components/tools/PlayerComparison";
import TeamSalaryTradeSimulator from "@/components/tools/TeamSalaryTradeSimulator";
import HonoursComparison from "@/components/tools/HonoursComparison";
import TradeProposalGenerator from "@/components/tools/TradeProposalGenerator";

const COMPONENTS: Record<string, React.ComponentType> = {
  "salary-cap-calculator": SalaryCapCalculator,
  "luxury-tax-calculator": LuxuryTaxCalculator,
  "fantasy-trade-analyzer": FantasyTradeAnalyzer,
  "fantasy-points-calculator": FantasyPointsCalculator,
  "advanced-stats-calculator": AdvancedStatsCalculator,
  "record-predictor": RecordPredictor,
  "playoff-bracket-simulator": PlayoffBracketSimulator,
  "player-comparison": PlayerComparison,
  "team-salary-trade-simulator": TeamSalaryTradeSimulator,
  "honours-comparison": HonoursComparison,
  "trade-proposal-generator": TradeProposalGenerator,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

const SEASONAL_SLUGS = new Set([
  "salary-cap-calculator",
  "luxury-tax-calculator",
  "team-salary-trade-simulator",
  "trade-proposal-generator",
]);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  const seoTitle = SEASONAL_SLUGS.has(slug) ? `${tool.title} (2026-27)` : tool.title;
  // Tool descriptions are full on-page copy; search snippets only show ~155
  // characters, so trim the metadata without touching the visible text.
  const description = trimDescription(tool.description, 155);
  return {
    title: seoTitle,
    description,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: seoTitle,
      description,
      url: `/${slug}`,
      type: "website" ,
      images: OG_IMAGE,
    },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  const content = TOOL_CONTENT[slug];
  const ToolComponent = COMPONENTS[slug];
  if (!tool || !content || !ToolComponent) notFound();

  return (
    <ToolShell
      title={tool.title}
      description={tool.description}
      icon={tool.icon}
      slug={tool.slug}
      steps={content.steps}
      overview={content.overview}
      workedExample={content.workedExample}
      faqs={content.faqs}
    >
      <ToolComponent />
    </ToolShell>
  );
}
