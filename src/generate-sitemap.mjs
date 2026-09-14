import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "..");
const routesFile = join(projectRoot, "src", "app", "routes.ts");
const distDir = join(projectRoot, "dist");
const siteOrigin = "https://axiomerp.co";

/**
 * Read public route paths from PAGE_ROUTES in routes.ts — same source as routes.tsx.
 * @returns {string[]}
 */
function readPrerenderedPaths() {
  const source = readFileSync(routesFile, "utf8");
  const blockMatch = source.match(
    /export const PAGE_ROUTES = \{([\s\S]*?)\} as const/,
  );
  if (!blockMatch) {
    throw new Error("Could not parse PAGE_ROUTES from src/app/routes.ts");
  }

  const paths = [...blockMatch[1].matchAll(/:\s*"([^"]+)"/g)].map(
    (match) => match[1],
  );

  if (paths.length === 0) {
    throw new Error("No paths found in PAGE_ROUTES");
  }

  return paths;
}

/**
 * Build sitemap.xml for all pre-rendered public routes.
 */
function generateSitemap() {
  const paths = readPrerenderedPaths();
  const lastmod = new Date().toISOString().split("T")[0];
  const urlEntries = paths
    .map((path) => {
      const loc = path === "/" ? `${siteOrigin}/` : `${siteOrigin}${path}`;
      return [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    "</urlset>",
    "",
  ].join("\n");

  writeFileSync(join(distDir, "sitemap.xml"), xml, "utf8");
  console.log(`Generated sitemap.xml with ${paths.length} URLs`);
}

generateSitemap();
