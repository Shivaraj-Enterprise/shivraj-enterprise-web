import { assertEquals, assertRejects } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { cleanEditorialText, editorialPasses, EditorialQualityError, runEditorialLoop } from "./editorial-quality.ts";
import { ReviewOutput } from "./editorial-reviewer.ts";

const good = { score: 85, revision_notes: [], unsupported_claims: [] };
const seo = (score = 80) => ({ score, report: { checks: [{ pass: score >= 80, label: "SEO", detail: "Improve structure" }] } });

Deno.test("publication requires 85 editorial and 80 SEO inclusive", () => {
  assertEquals(editorialPasses(80, good), true);
  assertEquals(editorialPasses(79, good), false);
  assertEquals(editorialPasses(100, { ...good, score: 84 }), false);
});
Deno.test("unsupported claims block even a perfect score", () => {
  assertEquals(editorialPasses(100, { ...good, score: 100, unsupported_claims: ["Invented factory visit"] }), false);
});
Deno.test("long reviewer feedback remains usable and every unsupported claim still blocks publication", () => {
  const review = { ...good, score: 100, revision_notes: Array(13).fill("Remove the unsupported assertion"),
    unsupported_claims: Array(13).fill("Unverified legal requirement") };
  assertEquals(ReviewOutput.safeParse(review).success, true);
  assertEquals(editorialPasses(100, review), false);
});
Deno.test("malformed scores cannot pass reviewer validation", () => {
  for (const score of [101, -1, 85.5, "95"]) assertEquals(ReviewOutput.safeParse({ ...good, score }).success, false);
  assertEquals(ReviewOutput.safeParse({ score: 90 }).success, false);
});
Deno.test("cleaning preserves Indian script joiners and normal punctuation", () => {
  assertEquals(cleanEditorialText("A\u200BB\uFEFF— क्\u200Dष क्\u200Cष"), "AB— क्\u200Dष क्\u200Cष");
});
Deno.test("passing first draft returns an auditable review without rewrite", async () => {
  let writes = 0;
  const result = await runEditorialLoop({ write: async () => ++writes, seo: () => seo(), review: async () => good });
  assertEquals(writes, 1);
  assertEquals(result.report.editorial.passed, true);
  assertEquals(result.report.rewrite_history.length, 1);
  assertEquals(result.report.rewrite_history[0].score, 80);
});
Deno.test("weak draft sends specific feedback and previous draft to writer then rechecks", async () => {
  let writes = 0;
  const result = await runEditorialLoop({
    write: async (previous, feedback) => {
      if (writes) { assertEquals(previous, 1); assertEquals(feedback?.includes("Replace generic introduction"), true); }
      return ++writes;
    }, seo: () => seo(), review: async draft => draft === 1
      ? { ...good, score: 70, revision_notes: ["Replace generic introduction"] } : good,
  });
  assertEquals(result.article, 2);
  assertEquals(result.report.rewrite_history.length, 2);
});
Deno.test("three failed drafts are withheld after exactly two rewrites", async () => {
  let writes = 0;
  await assertRejects(() => runEditorialLoop({ write: async () => ++writes, seo: () => seo(),
    review: async () => ({ ...good, score: 84 }) }), EditorialQualityError);
  assertEquals(writes, 3);
});
Deno.test("SEO failure cannot publish despite excellent style", async () => {
  await assertRejects(() => runEditorialLoop({ write: async () => "draft", seo: () => seo(79),
    review: async () => ({ ...good, score: 100 }) }), EditorialQualityError);
});
Deno.test("reviewer failure stops immediately without automatic inference retries", async () => {
  let writes = 0;
  await assertRejects(() => runEditorialLoop({ write: async () => ++writes, seo: () => seo(),
    review: async () => { throw new Error("Review unavailable"); } }), Error, "Review unavailable");
  assertEquals(writes, 1);
});