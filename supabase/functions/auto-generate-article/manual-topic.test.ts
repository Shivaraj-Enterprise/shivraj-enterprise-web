import { assertEquals, assertThrows } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { prepareManualTopic, type ManualTopic } from "./manual-topic.ts";

const now = new Date("2026-12-21T09:00:00Z");
const topic: ManualTopic = { keyword: "multilingual manufacturing safety", angle: "International factory communication", category: "Safety", tags: ["Factory Safety"], scope: "global", sources: [{ title: "Manufacturing survey", url: "https://example.com/survey", date: "2026-12-15", description: "A survey of manufacturing workers." }] };
Deno.test("manual international recovery retains dated evidence and source attribution", () => {
  const result = prepareManualTopic(topic, [], now);
  assertEquals(result.scope, "global");
  assertEquals(result.sources[0].provider, "websearch");
});
Deno.test("manual recovery cannot substitute national coverage", () => {
  assertThrows(() => prepareManualTopic({ ...topic, scope: "india" }, [], now));
});
Deno.test("manual recovery cannot publish stale, future, or undated evidence", () => {
  for (const date of ["2026-12-01", "2026-12-22", ""]) assertThrows(() => prepareManualTopic({ ...topic, sources: [{ ...topic.sources[0], date }] }, [], now));
});
Deno.test("manual recovery cannot repeat an existing topic", () => {
  assertThrows(() => prepareManualTopic(topic, [topic.keyword], now));
});