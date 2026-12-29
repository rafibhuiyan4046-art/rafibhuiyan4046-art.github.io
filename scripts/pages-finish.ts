// GitHub Pages-এর build-এর শেষ ধাপ: 404 page বানায় ও phone app-এর নাম profile থেকে বসায়।
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

import { profile } from "../src/lib/profile";

const out = "dist/client";
copyFileSync(`${out}/index.html`, `${out}/404.html`);

const file = `${out}/manifest.webmanifest`;
const manifest = JSON.parse(readFileSync(file, "utf8"));
manifest.name = `${profile.name} — Portfolio`;
manifest.short_name = profile.firstName;
writeFileSync(file, JSON.stringify(manifest));

// Google-এর জন্য page-এর তালিকা। নতুন page যোগ করলে এখানেও নাম দাও।
const pages = ["/", "/about/", "/services/", "/projects/", "/contact/"];
const urls = pages.map((page) => `  <url><loc>${profile.siteUrl}${page}</loc></url>`).join("\n");
writeFileSync(
  `${out}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
