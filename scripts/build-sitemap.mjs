import { execSync } from "node:child_process";
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const skip = new Set([
  "aviso-legal/index.html",
  "privacidad/index.html",
  "cookies/index.html"
]);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === "dist" || name === "public" || name === "scripts") continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (name === "index.html") out.push(full);
  }
  return out;
}

function lastmod(file) {
  try {
    const date = execSync(`git log -1 --format=%cs -- "${file}"`, { encoding: "utf8" }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  } catch {
  }
  return new Date().toISOString().slice(0, 10);
}

const urls = walk(root)
  .map((file) => relative(root, file).split("\\").join("/"))
  .filter((file) => !skip.has(file))
  .map((file) => {
    const loc = file === "index.html"
      ? "https://tuwebazo.com/"
      : `https://tuwebazo.com/${file.replace(/index\.html$/, "")}`;
    return { loc, lastmod: lastmod(file) };
  })
  .sort((a, b) => (a.loc === "https://tuwebazo.com/" ? -1 : b.loc === "https://tuwebazo.com/" ? 1 : a.loc.localeCompare(b.loc)));

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((url) => `  <url><loc>${url.loc}</loc><lastmod>${url.lastmod}</lastmod></url>`),
  "</urlset>",
  ""
].join("\n");

writeFileSync(join(root, "public/sitemap.xml"), xml);
console.log(`sitemap ${urls.length} urls`);
