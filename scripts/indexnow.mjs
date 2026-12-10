// Submits the site's sitemap URLs to IndexNow (Bing/Yandex/etc.).
// Run after deploy so the key file on the origin is reachable.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KEY = "ff46a18a-a343-44db-bfa1-b123b018c8da";
const HOST = "nba.shoulin.shop";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITEMAP = path.join(__dirname, "../.next-export/sitemap.xml");

async function main() {
  const xml = fs.readFileSync(SITEMAP, "utf8");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!urls.length) throw new Error("No URLs found in sitemap");

  const body = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  console.log(`Submitting ${urls.length} URLs to IndexNow...`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  console.log("Status:", res.status);
  console.log("Response:", text || "(empty)");
}

main().catch((e) => {
  console.error("IndexNow submission failed:", e.message);
  process.exit(1);
});
