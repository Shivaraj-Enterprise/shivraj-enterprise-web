export const SITE = "https://shivraj-enterprise.lovable.app";

// Indexable built-in pages only. Review utilities and admin pages stay excluded.
export const STATIC_URLS = [
  "/", "/about", "/services", "/locations", "/locations/vapi-gidc-phase-1",
  "/locations/vapi-gidc-phase-2", "/locations/vapi-gidc-phase-3",
  "/locations/vapi-gidc-phase-4", "/locations/chanod-vapi", "/blog", "/contact",
  "/locations/vapi-gidc-phases-1-4",
  "/terms", "/careers", "/labour-cost-calculator",
  "/services/manpower-supply-services",
  "/services/manpower-outsourcing-services",
  "/services/industrial-housekeeping-services",
  "/services/loading-unloading-material-handling",
  "/services/skilled-operator-labour",
  "/services/semi-skilled-labour",
  "/services/unskilled-labour",
  "/services/supervisor-manpower",
  "/services/fitter-labour",
  "/blog/gst-tds-manpower-supply-guide",
  "/blog/manpower-outsourcing-vs-in-house-hiring",
  "/blog/hr-compliance-checklist-vapi-gidc",
  "/blog/statutory-compliance-manpower-supply-guide",
].map((loc) => ({
  loc,
  changefreq: ["/", "/blog", "/careers"].includes(loc) ? "weekly" : loc === "/terms" ? "yearly" : "monthly",
  priority: loc === "/" ? "1.0" : loc.startsWith("/blog") ? "0.7" : loc === "/terms" ? "0.5" : "0.8",
}));

export function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export type SitemapPost = { slug: string; published_at?: string | null; updated_at?: string | null };

export function buildSitemap(posts: SitemapPost[]) {
  const seen = new Set<string>();
  const urls = STATIC_URLS.map((u) => {
    seen.add(u.loc);
    return `  <url><loc>${SITE}${u.loc}</loc><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`;
  });
  for (const p of posts) {
    const path = `/blog/${p.slug}`;
    if (seen.has(path)) continue;
    seen.add(path);
    // Publication is authoritative; metadata-only edits must not imply content changes.
    const date = p.published_at && /^\d{4}-\d{2}-\d{2}(?:T|$)/.test(p.published_at)
      ? p.published_at.slice(0, 10) : null;
    urls.push(`  <url><loc>${SITE}/blog/${xmlEscape(p.slug)}</loc>${date ? `<lastmod>${date}</lastmod>` : ""}<changefreq>monthly</changefreq><priority>0.6</priority></url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}