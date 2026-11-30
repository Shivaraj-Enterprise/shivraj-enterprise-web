import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { parseTopicOutput } from "./topic-output.ts";

Deno.test("invalid upcoming scope cannot discard valid fresh topic suggestions", () => {
  const topic = { keyword: "Factory workforce compliance", angle: "New employer compliance announcement", category: "Compliance", tags: [], scope: "india", kind: "upcoming", sources: [{ url: "https://example.com/news" }] };
  assertEquals<unknown>(parseTopicOutput({ topics: [topic, { ...topic, scope: "upcoming" }] }), [topic]);
});
Deno.test("topics without publisher links remain rejected", () => {
  assertEquals(parseTopicOutput({ topics: [{ keyword: "Factory staffing", angle: "Fresh employer news", category: "Compliance", tags: [], scope: "local", kind: "trending", sources: [] }] }), []);
});