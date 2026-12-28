import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { isDuplicate, preferredScope, scopeCandidates, isoWeek, jaccard, weeklyPublicationState, publishedTopicKeywords } from "./topics.ts";

Deno.test("failed drafts do not reserve topics but published topics remain duplicates", () => {
  const keywords = publishedTopicKeywords([{ keyword: "Gujarat compliance checklist", post_id: null },
    { keyword: "Factory wage audit", post_id: "published-post" }]);
  assertEquals(isDuplicate("Gujarat compliance checklist", keywords), false);
  assertEquals(isDuplicate("Factory wage audit", keywords), true);
});

Deno.test("near-identical topics are rejected as duplicates", () => {
  assertEquals(isDuplicate("Minimum wages Gujarat 2026 update", ["Minimum Wages in Gujarat 2026"]), true);
});
Deno.test("different topics are allowed", () => {
  assertEquals(isDuplicate("Heatwave safety rules for factory workers", ["GST on manpower supply services"]), false);
});
Deno.test("similarity at 0.5 counts as duplicate", () => {
  assertEquals(jaccard("alpha beta", "alpha gamma beta delta") >= 0.5, true);
});
Deno.test("strict Local National Local International calendar rotation repeats across months", () => {
  const dates = ["2026-11-30", "2026-12-07", "2026-12-14", "2026-12-21", "2026-12-28", "2027-01-04"];
  assertEquals(dates.map(date => preferredScope(new Date(`${date}T03:30:00Z`))), ["local", "india", "local", "global", "local", "india"]);
});
Deno.test("rotation changes at Monday midnight Indian time", () => {
  assertEquals(preferredScope(new Date("2026-12-06T18:29:59Z")), "local");
  assertEquals(preferredScope(new Date("2026-12-06T18:30:00Z")), "india");
});
Deno.test("wrong scopes cannot win or substitute when this week's scope has no fresh candidate", () => {
  const candidates = [{ scope: "local" as const, score: 100 }, { scope: "india" as const, score: 30 }];
  assertEquals(scopeCandidates(candidates, "india"), [{ scope: "india", score: 30 }]);
  assertEquals(scopeCandidates(candidates, "global"), []);
});
Deno.test("iso week label", () => {
  assertEquals(isoWeek(new Date("2026-11-16T03:30:00Z")), "2026-W47");
});

for (const status of [402, 403]) {
  Deno.test(`successful manual publication clears an AI ${status} pause for next week's cron`, () => {
    const paused = { paused_reason: `AI ${status}: credits or permission problem`, last_week: "2026-W45" };
    const recovered = { ...paused, ...weeklyPublicationState("2026-W46") };
    assertEquals(recovered.paused_reason, null);
    assertEquals(recovered.last_week, "2026-W46");
    const nextWeek = isoWeek(new Date("2026-11-16T03:30:00Z"));
    assertEquals(Boolean(recovered.paused_reason) || recovered.last_week === nextWeek, false);
    // Cron still skips the week that was already published manually.
    assertEquals(recovered.last_week === "2026-W46", true);
  });
}
