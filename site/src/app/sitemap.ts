import fs from "fs";
import path from "path";
import { MetadataRoute } from "next";
import { getAllContentPages } from "@/lib/content";

export const dynamic = "force-static";

function collectManualPaths(publicDir: string): string[] {
  const manualDir = path.join(publicDir, "docs", "manual");
  const urls: string[] = [];
  if (!fs.existsSync(manualDir)) return urls;

  const skipDirs = new Set(["_sources", "_static", "_downloads", "_images", "_sphinx_design_static"]);
  const skipFiles = new Set(["genindex.html", "search.html"]);

  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!skipDirs.has(entry.name)) walk(path.join(dir, entry.name));
      } else if (entry.isFile() && entry.name.endsWith(".html") && !skipFiles.has(entry.name)) {
        const rel = path.relative(publicDir, path.join(dir, entry.name)).replace(/\\/g, "/");
        urls.push(`/${rel}`);
      }
    }
  };

  walk(manualDir);
  if (fs.existsSync(path.join(publicDir, "docs", "beatbox-assembly-tutorial.html"))) {
    urls.push("/docs/beatbox-assembly-tutorial.html");
  }
  return urls.sort();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await getAllContentPages();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  const publicDir = path.join(process.cwd(), "public");
  const manualPaths = collectManualPaths(publicDir);

  const pageEntries: MetadataRoute.Sitemap = pages.map((page) => ({
    url: siteUrl ? `${siteUrl}${page.path}` : page.path,
    lastModified: new Date(),
    changeFrequency: "weekly",
  }));

  const manualEntries: MetadataRoute.Sitemap = manualPaths.map((p) => ({
    url: siteUrl ? `${siteUrl}${p}` : p,
    lastModified: new Date(),
    changeFrequency: "weekly",
  }));

  return [...pageEntries, ...manualEntries];
}
