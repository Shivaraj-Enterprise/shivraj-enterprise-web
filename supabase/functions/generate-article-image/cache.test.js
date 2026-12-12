import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

// Exercise the actual Deno handler with a read-only database double.
const source = readFileSync(new URL("./index.ts", import.meta.url), "utf8")
  .replace('import { createClient } from "npm:@supabase/supabase-js@2";', "");
const code = new Bun.Transpiler({ loader: "ts" }).transformSync(source);

async function requestImage(existing) {
  let handler;
  let writes = 0;
  const client = {
    from(table) {
      const query = {
        select() { return query; },
        eq() { return query; },
        async maybeSingle() {
          return { data: table === "blog_posts" ? { slug: "published-guide" } : existing };
        },
        update() { writes++; throw new Error("Public request attempted an update"); },
        upsert() { writes++; throw new Error("Public request attempted an upsert"); },
      };
      return query;
    },
  };
  const deno = {
    env: { get: () => "https://example.invalid" },
    serve(fn) { handler = fn; },
  };
  new Function("Deno", "createClient", code)(deno, () => client);
  const response = await handler(new Request("https://example.invalid", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug: "published-guide", section_key: "figure-1", prompt: "Industrial plant" }),
  }));
  return { response, body: await response.json(), writes };
}

describe("public article image requests", () => {
  test("cached images return the publication-checked link without rewriting saved metadata", async () => {
    const existing = {
      storage_path: "published-guide/custom.jpg",
      image_url: "https://example.invalid/admin-custom-link",
      url_expires_at: "2027-01-01T00:00:00Z",
    };
    const before = structuredClone(existing);
    const result = await requestImage(existing);
    expect(result.response.status).toBe(200);
    expect(result.body).toEqual({
      url: "https://example.invalid/functions/v1/blog-image?slug=published-guide&section=figure-1",
      cached: true,
    });
    expect(result.writes).toBe(0);
    expect(existing).toEqual(before);
  });

  test("a public cache miss cannot generate or save an image", async () => {
    const result = await requestImage(null);
    expect(result.response.status).toBe(200);
    expect(result.body).toEqual({ url: null, cached: false });
    expect(result.writes).toBe(0);
  });
});