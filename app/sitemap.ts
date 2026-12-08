import type { MetadataRoute } from "next";
import { SITE_UPDATED, SITE_URL, TOOLS } from "@/lib/tools";
import { DATA_META, INITIAL_TEAMS } from "@/lib/salary-data";
import { PLAYER_PROFILES, allPlayerSlugs } from "@/lib/player-profiles";
import { GUIDES, GUIDES_UPDATED } from "@/lib/guides";
import { SCHEDULE_DAYS, SCHEDULE_GENERATED_AT } from "@/lib/schedule";
import { NEWS_GENERATED_AT, newsSlugs } from "@/lib/news";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdated = new Date(`${SITE_UPDATED}T00:00:00Z`);
  const dataRetrieved = new Date(`${DATA_META.retrieved}T00:00:00Z`);

  const home = {
    url: `${SITE_URL}/`,
    lastModified: siteUpdated,
    changeFrequency: "weekly" as const,
    priority: 1,
  };

  const infoPages = ["/about", "/editorial"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const legalPages = ["/contact", "/privacy", "/terms", "/disclaimer"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.3,
  }));

  const toolsIndex = {
    url: `${SITE_URL}/tools`,
    lastModified: siteUpdated,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  };
  const tools = TOOLS.map((tool) => ({
    url: `${SITE_URL}/${tool.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const teamsIndex = {
    url: `${SITE_URL}/teams`,
    lastModified: dataRetrieved,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  };
  const capSpacePage = {
    url: `${SITE_URL}/cap-space`,
    lastModified: dataRetrieved,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  };
  const teamPages = INITIAL_TEAMS.map((t) => ({
    url: `${SITE_URL}/teams/${t.id}`,
    lastModified: dataRetrieved,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const playersIndex = {
    url: `${SITE_URL}/players`,
    lastModified: dataRetrieved,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  };
  const salariesPage = {
    url: `${SITE_URL}/salaries`,
    lastModified: dataRetrieved,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  };
  const expiringPage = {
    url: `${SITE_URL}/expiring-contracts`,
    lastModified: dataRetrieved,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  };
  const freeAgentsPage = {
    url: `${SITE_URL}/free-agents-2027`,
    lastModified: dataRetrieved,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  };
  const pointGuardsPage = {
    url: `${SITE_URL}/point-guards-by-salary`,
    lastModified: dataRetrieved,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  };
  const maxContractsPage = {
    url: `${SITE_URL}/max-contracts-2027`,
    lastModified: dataRetrieved,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  };
  const taxBillsPage = {
    url: `${SITE_URL}/tax-bills`,
    lastModified: dataRetrieved,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  };
  const playerPages = allPlayerSlugs()
    .filter((slug) => (PLAYER_PROFILES[slug]?.seasons.length ?? 0) > 0)
    .map((slug) => ({
      url: `${SITE_URL}/players/${slug}`,
      lastModified: dataRetrieved,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const guidesUpdated = new Date(`${GUIDES_UPDATED}T00:00:00Z`);
  const guidesIndex = {
    url: `${SITE_URL}/guides`,
    lastModified: guidesUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  };
  const glossaryPage = {
    url: `${SITE_URL}/glossary`,
    lastModified: siteUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  };
  const guidePages = GUIDES.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: new Date(`${g.updated}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const scheduleBuilt = new Date(SCHEDULE_GENERATED_AT);
  const scheduleIndex = {
    url: `${SITE_URL}/schedule`,
    lastModified: scheduleBuilt,
    changeFrequency: "daily" as const,
    priority: 0.7,
  };
  const scheduleDayPages = SCHEDULE_DAYS.map((day) => ({
    url: `${SITE_URL}/schedule/${day.key}`,
    lastModified: scheduleBuilt,
    changeFrequency: "daily" as const,
    priority: 0.5,
  }));

  const newsBuilt = new Date(NEWS_GENERATED_AT);
  const newsIndex = {
    url: `${SITE_URL}/news`,
    lastModified: newsBuilt,
    changeFrequency: "daily" as const,
    priority: 0.7,
  };
  const newsArchive = {
    url: `${SITE_URL}/news/archive`,
    lastModified: newsBuilt,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  };
  const newsArticlePages = newsSlugs().map((slug) => ({
    url: `${SITE_URL}/news/${slug}`,
    lastModified: newsBuilt,
    changeFrequency: "daily" as const,
    priority: 0.6,
  }));

  return [
    home,
    toolsIndex,
    ...tools,
    guidesIndex,
    glossaryPage,
    ...guidePages,
    teamsIndex,
    capSpacePage,
    salariesPage,
    expiringPage,
    freeAgentsPage,
    pointGuardsPage,
    maxContractsPage,
    taxBillsPage,
    ...teamPages,
    playersIndex,
    ...playerPages,
    scheduleIndex,
    ...scheduleDayPages,
    newsIndex,
    newsArchive,
    ...newsArticlePages,
    ...infoPages,
    ...legalPages,
  ];
}
