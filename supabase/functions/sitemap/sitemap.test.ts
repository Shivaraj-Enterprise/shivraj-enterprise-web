import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildSitemap, STATIC_URLS } from "./sitemap.ts";

test("includes all nine service pages, calculator, careers and built-in guides", () => {
  const serviceSource = readFileSync("src/data/servicePages.ts", "utf8");
  const appSource = readFileSync("src/App.tsx", "utf8");
  const expected = [
    ...[...serviceSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => `/services/${m[1]}`),
    ...[...appSource.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1])
      .filter((p) => !p.startsWith("/admin") && !p.includes(":") && !["*", "/review", "/review-card"].includes(p)),
  ];
  for (const path of expected) assert.ok(STATIC_URLS.some((u) => u.loc === path), path);
});

test("deduplicates articles and leaves admin and review utilities out", () => {
  const xml = buildSitemap([{ slug: "new-article" }, { slug: "new-article" }, { slug: "gst-tds-manpower-supply-guide" }]);
  assert.equal((xml.match(/<loc>/g) || []).length, STATIC_URLS.length + 1);
  assert.ok(!xml.includes("/admin") && !xml.includes("/review"));
});

test("never uses generation time or metadata updates as a lastmod fallback", () => {
  const xml = buildSitemap([{ slug: "dated", published_at: "2026-12-14T03:31:16Z", updated_at: "2026-12-20T00:00:00Z" }, { slug: "undated", updated_at: "2026-12-20T00:00:00Z" }]);
  assert.equal((xml.match(/<lastmod>/g) || []).length, 1);
  assert.ok(xml.includes("<lastmod>2026-12-14</lastmod>"));
  assert.ok(!xml.includes("2026-12-20"));
});

test("escapes XML in article slugs", () => {
  assert.ok(buildSitemap([{ slug: "a&b" }]).includes("/blog/a&amp;b</loc>"));
});