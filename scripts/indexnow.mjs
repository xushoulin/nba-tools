// Submits the live site's sitemap URLs to IndexNow (Bing/Yandex/etc.).
// Reads the sitemap from the origin so it works in CI without a local build.
// Configure the key via INDEXNOW_KEY env var, or use the committed default.
const KEY = process.env.INDEXNOW_KEY || "ff46a18a-a343-44db-bfa1-b123b018c8da";
const HOST = process.env.INDEXNOW_HOST || "nba.shoulin.shop";
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

async function main() {
  const res = await fetch(SITEMAP_URL, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch sitemap: HTTP ${res.status}`);
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!urls.length) throw new Error("No URLs found in sitemap");

  const body = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  console.log(`Submitting ${urls.length} URLs to IndexNow...`);
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  console.log("Status:", response.status);
  console.log("Response:", text || "(empty)");
  if (!response.ok) throw new Error(`IndexNow rejected the submission: HTTP ${response.status}`);
}

main().catch((e) => {
  console.error("IndexNow submission failed:", e.message);
  process.exit(1);
});
