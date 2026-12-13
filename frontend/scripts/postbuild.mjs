import assert from "node:assert/strict";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { COLLECTIONS, photos as pictures } from "../src/photos.mjs";
import { renderPage } from "./prerender.mjs";
import { gallery, home, llms, pageSchema } from "./seo.mjs";

// The two pages share a small stylesheet. Inline the production CSS to avoid
// a render-blocking round trip and keep the hashes of the deferred JS intact.
const template = readFileSync("build/index.html", "utf8").replace(
  /<link href="(\/static\/css\/[^"]+\.css)" rel="stylesheet"\s*\/?>/g,
  (_, href) => {
    const css = readFileSync("build" + href, "utf8").replace(/\/\*# sourceMappingURL=.*?\*\//g, "");
    return `<style>${css}</style>`;
  }
);

const homeTitle = template.match(/<title>([^<]+)<\/title>/)[1];
const homeDescription = template.match(/<meta name="description" content="([^"]+)"/)[1];
const hero = [
  '<link rel="preload" as="image" media="(max-width: 639.98px)" href="/responsive/beachfront-mobile.webp" fetchpriority="high">',
  `<link rel="preload" as="image" media="(min-width: 640px)" href="${pictures.beachfront.src}" fetchpriority="high">`,
].join("");

function writePage(url, title, description) {
  const { pathname } = new URL(url);
  const { body, preloads } = renderPage(pathname);
  const schema = pageSchema(url, title.replaceAll("&amp;", "&"), description);
  const metadata = [
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<script type="application/ld+json">${schema}</script>`,
  ].join("");
  const html = template
    .replaceAll(`"${home}"`, `"${url}"`)
    .replace(homeTitle, title)
    .replace(homeDescription, description)
    .replace("<style>", () => (url === home ? hero : "") + preloads + metadata + "<style>")
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);

  // Catch template changes or missing media before Netlify publishes a build.
  assert(html.includes(body) && html.includes(schema), `Missing static content or schema for ${url}`);
  assert(html.includes(`rel="canonical" href="${url}"`), `Missing canonical for ${url}`);
  assert(!/<[a-z][^>]*\sstyle=/i.test(body), `Unexpected inline style attribute on ${url}`);
  const levels = Array.from(body.matchAll(/<h([1-6])\b/g), match => Number(match[1]));
  assert.equal(levels.filter(level => level === 1).length, 1, `Expected one H1 for ${url}`);
  assert(levels.every((level, i) => level <= (levels[i - 1] ?? 0) + 1), `Skipped heading on ${url}`);
  for (const [tag] of body.matchAll(/<img\b[^>]+>/g)) {
    assert(/ alt="[^"]+"/.test(tag), `Missing image description for ${tag}`);
  }
  for (const [, path] of html.matchAll(/ (?:src|href)="(\/[^"#?]+\.[a-z0-9]+)"/gi)) {
    assert(existsSync("build" + path), `Missing file ${path} on ${url}`);
  }
  mkdirSync("build" + pathname, { recursive: true });
  writeFileSync("build" + pathname + "index.html", html);
}

writePage(home, homeTitle, homeDescription);
writePage(gallery, "Wedding Decor Gallery in Mangaluru | Golden Decor Photos",
  "Explore Golden Decor’s wedding photos from Mangaluru, including floral mandaps, Haldi and Mehndi decor, reception stages, entrances and lounges.");
writeFileSync("build/llms.txt", llms);

// Category filters use fragments on the same page. List each full-size photo once.
const photos = new Set(COLLECTIONS.flatMap(group => group.photos.map(photo => photo.src)));
// Cache the full-size photos without caching the HTML at /gallery/.
const galleryHeaders = [...photos].filter(src => src.startsWith("/gallery/"))
  .map(src => `${src}\n  Cache-Control: public, max-age=2592000\n`);
appendFileSync("build/_headers", "\n" + galleryHeaders.join(""));

const images = [...photos].map(src => {
  const url = new URL(src, home).href.replaceAll("&", "&amp;");
  return `    <image:image><image:loc>${url}</image:loc></image:image>`;
});

writeFileSync("build/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${home}</loc>
  </url>
  <url>
    <loc>${gallery}</loc>
${images.join("\n")}
  </url>
</urlset>
`);
