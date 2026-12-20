// Dynamic sitemap.xml — always reflects the latest published blog posts.
// Also serves an RSS feed when path ends in /rss.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { SITE, buildSitemap, xmlEscape } from "./sitemap.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const supabase = createClient(SUPABASE_URL, SERVICE_ROLE);

async function fetchPosts() {
  const posts: Array<{slug: string; title: string; excerpt: string | null; published_at: string | null; updated_at: string | null}> = [];
  for (;;) {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("slug,title,excerpt,published_at,updated_at")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .order("slug")
      .range(posts.length, posts.length + 499);
    if (error) throw error;
    if (!data?.length) break;
    posts.push(...data);
  }
  return posts;
}

function buildRss(posts: Awaited<ReturnType<typeof fetchPosts>>) {
  const items = posts.slice(0, 50).map((p) => {
    const pub = new Date(p.published_at ?? Date.now()).toUTCString();
    return `    <item>
      <title>${xmlEscape(p.title)}</title>
      <link>${SITE}/blog/${xmlEscape(p.slug)}</link>
      <guid isPermaLink="true">${SITE}/blog/${xmlEscape(p.slug)}</guid>
      <description>${xmlEscape(p.excerpt ?? "")}</description>
      <pubDate>${pub}</pubDate>
    </item>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Shivraj Enterprise — Blog</title>
  <link>${SITE}/blog</link>
  <description>Manpower supply, housekeeping and compliance insights from Vapi GIDC.</description>
  <language>en-in</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
</channel></rss>
`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "GET" && req.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  try {
  const url = new URL(req.url);
  const isRss = url.pathname.endsWith("/rss") || url.searchParams.get("format") === "rss";
  const posts = await fetchPosts();
  const body = isRss ? buildRss(posts) : buildSitemap(posts);
  return new Response(req.method === "HEAD" ? null : body, {
    headers: {
      ...corsHeaders,
      "Content-Type": isRss ? "application/rss+xml; charset=utf-8" : "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
  } catch (error) {
    console.error("Sitemap fetch failed", error);
    return new Response("Sitemap temporarily unavailable", { status: 503, headers: { ...corsHeaders, "Cache-Control": "no-store" } });
  }
});
