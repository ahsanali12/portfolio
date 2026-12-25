// Notify IndexNow (Bing, Yandex, Seznam, Naver...) about changed pages after a production build.
// Sends URLs whose sitemap lastModified date is within the last 7 days.
// Run manually with INDEXNOW_ALL=1 to send every URL, or INDEXNOW_DRY=1 to print without sending.
import { readFileSync } from "node:fs";

const KEY = "53501921160cdd2899bb5547560dab01";
const HOST = "muhammadahsanali.vercel.app";
const SITE = `https://${HOST}`;

// Automatic runs (postbuild) only ping from Vercel production deploys; `npm run indexnow` always runs.
const isPostbuild = process.env.npm_lifecycle_event === "postbuild";
if (isPostbuild && !(process.env.VERCEL && process.env.VERCEL_ENV === "production")) {
  console.log("[indexnow] skipped: not a Vercel production deploy");
  process.exit(0);
}

const src = readFileSync(new URL("../lib/page-dates.js", import.meta.url), "utf8");
const routes = [...src.matchAll(/path:\s*"([^"]*)",\s*lastModified:\s*"([^"]+)"/g)].map(([, path, lastModified]) => ({ path, lastModified }));
if (!routes.length) {
  // The dates file moved or changed format: say so instead of reporting "nothing changed".
  console.error("[indexnow] ERROR: no page dates found in lib/page-dates.js, nothing sent");
  process.exit(isPostbuild ? 0 : 1);
}
const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
const sendAll = process.env.INDEXNOW_ALL === "1";
const urls = routes
  .filter((r) => sendAll || new Date(r.lastModified).getTime() >= cutoff)
  .map((r) => `${SITE}${r.path || "/"}`);

if (!urls.length) {
  console.log("[indexnow] nothing changed in the last 7 days");
  process.exit(0);
}

const body = { host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls };
if (process.env.INDEXNOW_DRY === "1") {
  console.log("[indexnow] dry run:", JSON.stringify(body, null, 2));
  process.exit(0);
}

try {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  console.log(`[indexnow] sent ${urls.length} URLs: HTTP ${res.status}`);
} catch (err) {
  // Never fail the build because of a ping.
  console.log("[indexnow] ping failed:", err.message);
}
