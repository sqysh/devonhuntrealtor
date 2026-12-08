/**
 * Tells Bing (which ChatGPT search relies on) and the other IndexNow
 * engines about every URL in the live sitemap, instead of waiting for a
 * recrawl. Run after a deploy that adds pages or changes canonicals:
 *
 *   npm run indexnow
 *
 * The key file is public/56899b6c1ca3e20952cc871c04532e57.txt and must be live first.
 */
const SITE_URL = "https://www.devonhuntrealtor.com";
const KEY = "56899b6c1ca3e20952cc871c04532e57";

const sitemap = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => url,
);

const keyFile = await fetch(`${SITE_URL}/${KEY}.txt`);
if (!keyFile.ok) {
  console.error(`Key file isn't live yet (${keyFile.status}). Deploy first.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
if (!res.ok) process.exit(1);
