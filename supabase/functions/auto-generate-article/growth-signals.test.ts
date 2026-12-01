import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { discoveryPhrases, growthSignals } from "./growth-signals.ts";

const now = new Date("2026-12-07T04:00:00Z");
const source = (date: string, title = "New pharma plant expansion in Vapi GIDC") => ({ title, url: "https://news.example.com/vapi-plant", date, source: "news.example.com", summary: "Factory capacity expansion announced in Vapi", provider: "perplexity" });

Deno.test("job-seeker and brand searches never steer the weekly article", () => {
  const s = growthSignals({ week: "2026-12-07", metrics: { topQueries: [{ query: "manpower supplier vapi" }, { query: "labour jobs vapi" }, { query: "shivraj enterprise" }] }, opportunities: [] }, now);
  assertEquals(s.searchQueries, ["manpower supplier vapi"]);
});

Deno.test("Google, Bing and Semrush phrases are merged, near-page-one searches first", () => {
  const s = growthSignals({ metrics: { topQueries: [{ query: "labour contractor gujarat" }], bing: { topQueries: [{ query: "industrial housekeeping vapi" }] }, semrush: { keywords: [{ keyword: "manpower agency" }], questions: ["what is labour contract licence"] } }, opportunities: [{ type: "near_page_one", query: "gidc labour rates" }] }, now);
  assertEquals(discoveryPhrases(s, 5), ["gidc labour rates", "labour contractor gujarat", "industrial housekeeping vapi", "what is labour contract licence", "manpower agency"]);
});

Deno.test("stored local demand evidence older than seven days is dropped", () => {
  const s = growthSignals({ metrics: { demandResearch: { sources: [source("2026-12-05T00:00:00Z"), { ...source("2026-11-20T00:00:00Z"), url: "https://news.example.com/old" }] } } }, now);
  assertEquals(s.demandSources.map(d => d.url), ["https://news.example.com/vapi-plant"]);
});

Deno.test("no stored report means no signals", () => {
  assertEquals(growthSignals(null, now).searchQueries, []);
});
