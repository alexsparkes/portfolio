import type { APIRoute } from "astro";
import projects from "@/data/projects.json";
import experience from "@/data/experience.json";

const SITE_URL = "https://alexspark.es";

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString();

  const entries = [
    { url: SITE_URL, changefreq: "monthly", priority: "1.0" },
    { url: `${SITE_URL}/work`, changefreq: "monthly", priority: "0.9" },
    { url: `${SITE_URL}/gallery`, changefreq: "monthly", priority: "0.8" },
    ...projects.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      changefreq: "monthly",
      priority: "0.8",
    })),
    ...experience.map((c) => ({
      url: `${SITE_URL}/work/company/${c.slug}`,
      changefreq: "monthly",
      priority: "0.7",
    })),
  ];

  const urls = entries
    .map(
      ({ url, changefreq, priority }) => `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
