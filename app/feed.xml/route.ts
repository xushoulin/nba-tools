import { NEWS_GENERATED_AT, NEWS_ITEMS, NEWS_SOURCE, kindMeta } from "@/lib/news";
import { SITE_NAME, SITE_URL } from "@/lib/tools";

export const dynamic = "force-static";

const FEED_LIMIT = 50;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function isoToRfc822(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? new Date(0).toUTCString() : date.toUTCString();
}

const items = NEWS_ITEMS.slice(0, FEED_LIMIT)
  .map((item) => {
    const link = `${SITE_URL}/news/${item.slug}`;
    const description = `${item.summary} — originally published on ${NEWS_SOURCE.name}.`;
    return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${isoToRfc822(item.published)}</pubDate>
      <description>${escapeXml(description)}</description>
      <category>${escapeXml(kindMeta(item.kind).label)}</category>
      <source url="${escapeXml(NEWS_SOURCE.url)}">${escapeXml(NEWS_SOURCE.name)}</source>
    </item>`;
  })
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_NAME} — NBA news`)}</title>
    <link>${SITE_URL}/news</link>
    <description>Daily NBA headlines, reports and game recaps, each credited to its original source.</description>
    <language>en-us</language>
    <lastBuildDate>${isoToRfc822(NEWS_GENERATED_AT)}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

export function GET() {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
