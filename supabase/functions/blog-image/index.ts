// Serves blog pictures from private storage without handing out long-lived links:
// every request re-checks that the article is still published.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.25.76";

const STATIC_SLUGS = new Set([
  "gst-tds-manpower-supply-guide",
  "hr-compliance-checklist-vapi-gidc",
  "manpower-outsourcing-vs-in-house-hiring",
  "statutory-compliance-manpower-supply-guide",
]);

const Query = z.union([
  z.object({ cover: z.string().regex(/^covers\/[A-Za-z0-9._-]{1,200}$/) }),
  z.object({ slug: z.string().min(1).max(200), section: z.string().min(1).max(200) }),
]);

const fail = (status: number, error: unknown) =>
  new Response(JSON.stringify({ error }), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET") return fail(405, "Method not allowed");

  const parsed = Query.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!parsed.success) return fail(400, parsed.error.flatten());
  const q = parsed.data;

  const base = Deno.env.get("SUPABASE_URL")!;
  const supabase = createClient(base, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  let bucket: string, path: string;
  if ("cover" in q) {
    const { data: post } = await supabase.from("blog_posts").select("id")
      .eq("published", true)
      .eq("cover_image_url", `${base}/functions/v1/blog-image?cover=${q.cover}`)
      .limit(1).maybeSingle();
    if (!post) return fail(404, "Not found");
    bucket = "blog-assets"; path = q.cover;
  } else {
    if (!STATIC_SLUGS.has(q.slug)) {
      const { data: post } = await supabase.from("blog_posts").select("id")
        .eq("slug", q.slug).eq("published", true).maybeSingle();
      if (!post) return fail(404, "Not found");
    }
    const { data: img } = await supabase.from("article_images").select("storage_path")
      .eq("slug", q.slug).eq("section_key", q.section).maybeSingle();
    if (!img?.storage_path) return fail(404, "Not found");
    bucket = "article-images"; path = img.storage_path;
  }

  const { data: file, error } = await supabase.storage.from(bucket).download(path);
  if (error || !file) return fail(404, "Not found");
  if (!file.type.startsWith("image/")) return fail(415, "Not an image");

  return new Response(file, {
    headers: {
      ...corsHeaders,
      "Content-Type": file.type,
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
});
