import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { COLLECTIONS } from "../src/photos.mjs";

const home = "https://www.goldendecorwedding.com/";
const gallery = new URL("gallery/", home).href;

// Serve the gallery's own title and canonical URL even before React loads.
const html = readFileSync("build/index.html", "utf8");
const galleryHtml = html
  .replaceAll(`"${home}"`, `"${gallery}"`)
  .replace(/<title>.*?<\/title>/, "<title>Photo Gallery | Golden Decor</title>")
  .replace(/<meta name="description" content="[^"]*"/,
    '<meta name="description" content="Explore Golden Decor wedding photos from Mangaluru, including mandaps, Haldi and Mehndi decor, reception stages, floral entrances and lounges."');
mkdirSync("build/gallery", { recursive: true });
writeFileSync("build/gallery/index.html", galleryHtml);

// Category filters use fragments on the same page. List each full-size photo once.
const photos = new Set(COLLECTIONS.flatMap(group => group.photos.map(photo => photo.src)));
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
