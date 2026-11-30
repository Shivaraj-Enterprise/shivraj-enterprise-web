import { z } from "npm:zod@3.25.76";

const TopicSchema = z.object({
  keyword: z.string().min(3).max(200), angle: z.string().min(5).max(500), category: z.string().max(60),
  tags: z.array(z.string().max(60)).max(5), scope: z.enum(["local", "india", "global"]), kind: z.enum(["trending", "upcoming", "wider"]),
  sources: z.array(z.object({ url: z.string().url() })).min(1),
});

/** Reject malformed suggestions individually without inventing their geographic reach. */
export function parseTopicOutput(value: unknown) {
  const output = z.object({ topics: z.array(z.unknown()).max(10) }).parse(value);
  return output.topics.flatMap(topic => {
    const result = TopicSchema.safeParse(topic);
    return result.success ? [result.data] : [];
  });
}