import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { resolveZones, type ZoneCache } from "./zones.ts";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_maps";
const BUCKET = "company-assets";
const CACHE_PATH = "cache/service-zones.json";

// Public and input-free: it only ever looks up the fixed list of service areas, at most once per refresh period.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const lovableKey = Deno.env.get("LOVABLE_API_KEY");
  const mapsKey = Deno.env.get("GOOGLE_MAPS_API_KEY");

  const zones = await resolveZones({
    now: Date.now(),
    readCache: async () => {
      const { data, error } = await admin.storage.from(BUCKET).download(CACHE_PATH);
      if (error || !data) return null;
      return JSON.parse(await data.text()) as ZoneCache;
    },
    writeCache: async (cache) => {
      const { error } = await admin.storage.from(BUCKET).upload(CACHE_PATH, JSON.stringify(cache), {
        contentType: "application/json",
        upsert: true,
      });
      if (error) console.error("Could not save service zone pins:", error.message);
    },
    geocode: async (query) => {
      if (!lovableKey || !mapsKey) {
        console.error("Missing Google Maps connector credentials");
        return null;
      }
      const response = await fetch(`${GATEWAY_URL}/maps/api/geocode/json?region=in&address=${encodeURIComponent(query)}`, {
        headers: { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": mapsKey },
      });
      if (!response.ok) {
        console.error(`Geocoding failed [${response.status}]: ${await response.text()}`);
        return null;
      }
      const body = await response.json();
      const location = body?.results?.[0]?.geometry?.location;
      if (body?.status !== "OK" || typeof location?.lat !== "number" || typeof location?.lng !== "number") {
        console.error(`Geocoding returned no position for "${query}": ${body?.status}`);
        return null;
      }
      return { lat: location.lat, lng: location.lng };
    },
  });

  // Always 200: without pins the page still shows the office map and the area list.
  return new Response(JSON.stringify({ zones }), {
    status: 200,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
