import { freshSources } from "../_shared/news-rules.ts";
import { isDuplicate, preferredScope, type Scope } from "./topics.ts";

export interface ManualTopic {
  keyword: string;
  angle: string;
  category: string;
  tags: string[];
  scope: Scope;
  sources: Array<{ title: string; url: string; date: string; description: string }>;
}

// Authenticated editorial recovery still obeys rotation, freshness and deduplication.
export function prepareManualTopic(input: ManualTopic, existing: string[], now = new Date()) {
  if (input.scope !== preferredScope(now)) throw new Error("Manual topic does not match this week's geographic rotation");
  if (isDuplicate(input.keyword, existing)) throw new Error("Manual topic duplicates an existing article");
  const sources = freshSources(input.sources, "websearch", now, 5);
  if (!sources.length || sources.length !== input.sources.length) throw new Error("Manual topic requires dated publisher evidence from the last seven days");
  return { ...input, sources, kind: "trending", reason: "Editorial recovery using freshly researched publisher evidence" };
}