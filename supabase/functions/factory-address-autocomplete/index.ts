import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.23.8";
import { autocompleteRequestBody, parseAutocompleteSuggestions } from "./autocomplete.ts";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_maps";

const BodySchema = z.object({
  input: z.string().trim().min(3).max(100),
  sessionToken: z.string().uuid(),
});

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const parsed = BodySchema.safeParse(await req.json());
    if (!parsed.success) {
      return json({ error: "Enter at least 3 characters and a valid address session.", fields: parsed.error.flatten().fieldErrors }, 400);
    }

    const lovableKey = Deno.env.get("LOVABLE_API_KEY");
    const mapsKey = Deno.env.get("GOOGLE_MAPS_API_KEY");
    if (!lovableKey || !mapsKey) {
      console.error("Missing Google Maps connector credentials");
      return json({ error: "Address suggestions are not configured." }, 503);
    }

    // Autocomplete only: no Details, Geocoding or Routes call is made for an anonymous visitor.
    const response = await fetch(`${GATEWAY_URL}/places/v1/places:autocomplete`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": mapsKey,
        "Content-Type": "application/json",
        "X-Goog-FieldMask": "suggestions.placePrediction.placeId,suggestions.placePrediction.text.text",
      },
      body: JSON.stringify(autocompleteRequestBody(parsed.data.input, parsed.data.sessionToken)),
    });

    if (!response.ok) {
      const details = (await response.text()).slice(0, 4000);
      console.error(`Address suggestions failed [${response.status}]: ${details}`);
      if (response.status === 403) {
        let reason = "";
        try {
          reason = JSON.parse(details)?.error?.details?.find((item: { reason?: string }) => item.reason)?.reason ?? "";
        } catch { /* The provider's original body is returned below. */ }
        if (reason === "API_KEY_HTTP_REFERRER_BLOCKED") {
          return json({ error: "The Google Maps server key is referrer-restricted; set its application restrictions to None or IP addresses.", status: 403, details }, 403);
        }
        if (reason === "API_KEY_SERVICE_BLOCKED") {
          return json({ error: "The Google Maps server key does not allow Places API (New).", status: 403, details }, 403);
        }
      }
      return json({ error: "Address suggestions are temporarily unavailable.", status: response.status, details }, response.status);
    }

    const body = await response.json();
    return json({ suggestions: parseAutocompleteSuggestions(body) });
  } catch (error) {
    console.error("Address suggestion request failed:", error);
    return json({ error: "Invalid request. You can still type the full address." }, 400);
  }
});
