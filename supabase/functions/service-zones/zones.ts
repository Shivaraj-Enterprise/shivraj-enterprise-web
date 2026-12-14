// Map pins for the enquiry areas. Names must match ENQUIRY_AREAS in src/lib/enquiryLinks.ts.
export const ZONES = [
  { name: "Vapi GIDC", query: "Vapi GIDC, Vapi, Gujarat, India" },
  { name: "Sarigam GIDC", query: "Sarigam GIDC, Gujarat, India" },
  { name: "Umbergaon", query: "Umbergaon GIDC, Gujarat, India" },
  { name: "Silvassa", query: "Silvassa, Dadra and Nagar Haveli, India" },
  { name: "Daman", query: "Daman, Daman and Diu, India" },
] as const;

export type ZonePin = { name: string; lat: number; lng: number };
export type ZoneCache = { fetchedAt: string; zones: ZonePin[] };

// Looked-up positions may be kept for at most 30 days; refresh a little earlier.
export const MAX_AGE_MS = 25 * 24 * 60 * 60 * 1000;

export const isFresh = (cache: ZoneCache | null, now: number) => {
  if (!cache || !Array.isArray(cache.zones) || cache.zones.length === 0) return false;
  const age = now - Date.parse(cache.fetchedAt);
  return Number.isFinite(age) && age >= 0 && age < MAX_AGE_MS;
};

type Deps = {
  readCache: () => Promise<ZoneCache | null>;
  writeCache: (cache: ZoneCache) => Promise<void>;
  geocode: (query: string) => Promise<{ lat: number; lng: number } | null>;
  now: number;
};

/** Returns saved pins while fresh; otherwise looks each area up once and saves the result. Expired pins are never returned. */
export async function resolveZones({ readCache, writeCache, geocode, now }: Deps): Promise<ZonePin[]> {
  const cache = await readCache().catch(() => null);
  if (isFresh(cache, now)) return cache!.zones;
  const zones: ZonePin[] = [];
  for (const zone of ZONES) {
    const point = await geocode(zone.query).catch(() => null);
    if (point) zones.push({ name: zone.name, lat: point.lat, lng: point.lng });
  }
  if (zones.length > 0) await writeCache({ fetchedAt: new Date(now).toISOString(), zones }).catch(() => undefined);
  return zones;
}
