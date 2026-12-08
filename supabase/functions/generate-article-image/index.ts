import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const BUCKET = "article-images";

type Aspect =
  | "1:1"
  | "2:3"
  | "3:2"
  | "3:4"
  | "4:3"
  | "4:5"
  | "5:4"
  | "9:16"
  | "16:9"
  | "21:9";

interface Body {
  slug: string;
  section_key: string;
  prompt: string;
  aspect_ratio?: Aspect;
}

function slugSafe(s: string) {
  return s.replace(/[^a-z0-9-_]/gi, "-").toLowerCase().slice(0, 80);
}

const MODEL_CANDIDATES = [
  "google/nano-banana-2-lite",
  "@cf/black-forest-labs/flux-1-schnell",
];

async function callCloudflare(prompt: string, aspect_ratio: Aspect) {
  const accountId = Deno.env.get("CLOUDFLARE_ACCOUNT_ID");
  const token = Deno.env.get("CLOUDFLARE_API_TOKEN");
  if (!accountId || !token) throw new Error("Cloudflare credentials missing");

  let lastErr = "";
  for (const model of MODEL_CANDIDATES) {
    const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`;
    const body: Record<string, unknown> = { prompt };
    if (model.startsWith("google/")) {
      body.aspect_ratio = aspect_ratio;
      body.output_format = "jpg";
    } else {
      // flux-1-schnell params
      body.steps = 4;
    }
    console.log(`[cf] trying model=${model}`);
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const t = await res.text();
      lastErr = `${model} -> ${res.status}: ${t.slice(0, 400)}`;
      console.warn(`[cf] ${lastErr}`);
      continue;
    }
    const json = await res.json();
    // Workers AI wraps model output in { result, success }
    const image: string | undefined = json?.result?.image ?? json?.image;
    if (!image) {
      lastErr = `${model} -> no image field: ${JSON.stringify(json).slice(0, 300)}`;
      console.warn(`[cf] ${lastErr}`);
      continue;
    }
    console.log(`[cf] success with model=${model}, image len=${image.length}`);
    return image;
  }
  throw new Error(`All Cloudflare models failed. Last: ${lastErr}`);
}

function imageStringToBytes(image: string): { bytes: Uint8Array; contentType: string } {
  // Handle data URI, plain base64, or (unlikely) hex.
  let contentType = "image/jpeg";
  let b64 = image;
  const dataMatch = image.match(/^data:(image\/[a-z+.-]+);base64,(.+)$/i);
  if (dataMatch) {
    contentType = dataMatch[1];
    b64 = dataMatch[2];
  }
  // Strip whitespace/newlines
  b64 = b64.replace(/\s+/g, "");
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return { bytes, contentType };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = (await req.json()) as Body;
    const slug = slugSafe(body.slug || "");
    const section_key = slugSafe(body.section_key || "");
    const prompt = (body.prompt || "").trim();
    const aspect_ratio: Aspect = body.aspect_ratio ?? "16:9";

    // Only allow the fixed set of section identifiers the site actually renders.
    // This bounds the number of paid generations per article.
    const SECTION_KEY_RE = /^figure-([1-9]|10)(-[a-z0-9-]{1,40})?$/;
    if (!SECTION_KEY_RE.test(section_key)) {
      return new Response(
        JSON.stringify({ error: "invalid section_key" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    if (!slug || !section_key || !prompt) {
      return new Response(
        JSON.stringify({ error: "slug, section_key and prompt are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Guardrails: bound prompt size to prevent cost abuse
    if (prompt.length > 600) {
      return new Response(
        JSON.stringify({ error: "prompt too long" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    // Validate slug: must match a real static article or a published blog post
    const STATIC_SLUGS = new Set([
      "gst-tds-manpower-supply-guide",
      "hr-compliance-checklist-vapi-gidc",
      "manpower-outsourcing-vs-in-house-hiring",
      "statutory-compliance-manpower-supply-guide",
    ]);
    if (!STATIC_SLUGS.has(slug)) {
      const { data: post } = await supabase
        .from("blog_posts")
        .select("slug")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();
      if (!post) {
        return new Response(
          JSON.stringify({ error: "unknown slug" }),
          { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
    }


    // 1) Cache lookup
    const { data: existing } = await supabase
      .from("article_images")
      .select("storage_path, image_url, url_expires_at")
      .eq("slug", slug)
      .eq("section_key", section_key)
      .maybeSingle();

    // Pictures are served by blog-image, which re-checks publication on every request.
    const publicUrl = `${Deno.env.get("SUPABASE_URL")}/functions/v1/blog-image?slug=${encodeURIComponent(slug)}&section=${encodeURIComponent(section_key)}`;
    if (existing?.storage_path) {
      if (existing.image_url !== publicUrl) {
        await supabase.from("article_images").update({ image_url: publicUrl, url_expires_at: null })
          .eq("slug", slug).eq("section_key", section_key);
      }
      return new Response(JSON.stringify({ url: publicUrl, cached: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // New (paid) generations are admin-only. Visitors only receive cached images.
    const authHeader = req.headers.get("Authorization") ?? "";
    const token = authHeader.replace(/^Bearer\s+/i, "");
    let isAdmin = false;
    if (token) {
      const { data: userData } = await supabase.auth.getUser(token);
      const uid = userData?.user?.id;
      if (uid && !userData.user.is_anonymous) {
        const { data: ok } = await supabase.rpc("has_role", { _user_id: uid, _role: "admin" });
        isAdmin = ok === true;
      }
    }
    if (!isAdmin) {
      return new Response(JSON.stringify({ url: null, cached: false }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Hard cap on distinct generated images per article (cost guardrail)
    const { count } = await supabase
      .from("article_images")
      .select("id", { count: "exact", head: true })
      .eq("slug", slug);
    if ((count ?? 0) >= 6) {
      return new Response(
        JSON.stringify({ error: "image limit reached for this article" }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // 2) Generate via Cloudflare
    const image = await callCloudflare(prompt, aspect_ratio);
    const { bytes, contentType } = imageStringToBytes(image);

    const ext = contentType.includes("png") ? "png" : "jpg";
    const storage_path = `${slug}/${section_key}-${Date.now()}.${ext}`;

    // 3) Upload
    const { error: upErr } = await supabase.storage
      .from(BUCKET)
      .upload(storage_path, bytes, { contentType, upsert: true });
    if (upErr) throw new Error(`Upload failed: ${upErr.message}`);

    // 5) Cache row
    await supabase.from("article_images").upsert(
      {
        slug,
        section_key,
        prompt,
        aspect_ratio,
        storage_path,
        image_url: publicUrl,
        url_expires_at: null,
      },
      { onConflict: "slug,section_key" },
    );

    return new Response(JSON.stringify({ url: publicUrl, cached: false }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("generate-article-image error:", message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
