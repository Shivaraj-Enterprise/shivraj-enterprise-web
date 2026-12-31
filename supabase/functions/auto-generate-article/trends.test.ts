import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { pickBest, type Topic } from "./trends.ts";

const topic: Topic = { keyword: "Gujarat factory compliance checklist", angle: "Internal document checks", category: "Compliance",
  tags: [], scope: "local", kind: "trending", sources: [] };
const now = new Date("2026-12-31T04:00:00Z");

Deno.test("single eligible topic needs no AI or news-volume call", async () => {
  const result = await pickBest([topic], [], now);
  assertEquals(result.chosen?.keyword, topic.keyword);
  assertEquals(result.all.length, 1);
});
Deno.test("single-topic shortcut still rejects duplicate and wrong-scope topics", async () => {
  assertEquals((await pickBest([topic], [topic.keyword], now)).chosen, null);
  assertEquals((await pickBest([{ ...topic, scope: "global" }], [], now)).chosen, null);
});