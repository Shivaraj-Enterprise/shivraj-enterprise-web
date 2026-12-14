import { describe, expect, test } from "bun:test";
import { MAX_AGE_MS, ZONES, resolveZones } from "./zones.ts";
import { ENQUIRY_AREAS } from "../../../src/lib/enquiryLinks";
import { areas } from "../../../src/data/industrialAreas";

const now = Date.parse("2026-12-14T00:00:00Z");
const pins = [{ name: "Vapi GIDC", lat: 20.37, lng: 72.93 }];

async function run(cache) {
  let lookups = 0;
  let saved = null;
  const zones = await resolveZones({
    now,
    readCache: async () => cache,
    writeCache: async (next) => { saved = next; },
    geocode: async () => { lookups++; return { lat: 20.3, lng: 72.9 }; },
  });
  return { zones, lookups, saved };
}

describe("service zone pins", () => {
  test("map pins, area cards and the enquiry picker list the same areas", () => {
    expect(ZONES.map((z) => z.name)).toEqual([...ENQUIRY_AREAS]);
    expect(areas.map(([name]) => name)).toEqual([...ENQUIRY_AREAS]);
  });
  test("saved positions are reused without a new lookup while fresh", async () => {
    const result = await run({ fetchedAt: new Date(now - MAX_AGE_MS + 1000).toISOString(), zones: pins });
    expect(result.zones).toEqual(pins);
    expect(result.lookups).toBe(0);
    expect(result.saved).toBeNull();
  });
  test("positions older than 25 days are looked up again and saved, never returned stale", async () => {
    const result = await run({ fetchedAt: new Date(now - MAX_AGE_MS).toISOString(), zones: pins });
    expect(result.lookups).toBe(ZONES.length);
    expect(result.zones.map((z) => z.name)).toEqual(ZONES.map((z) => z.name));
    expect(result.saved.zones).toEqual(result.zones);
  });
  test("a failed lookup leaves that area without a pin and saves nothing when all fail", async () => {
    let saved = false;
    const zones = await resolveZones({
      now,
      readCache: async () => null,
      writeCache: async () => { saved = true; },
      geocode: async () => null,
    });
    expect(zones).toEqual([]);
    expect(saved).toBe(false);
  });
});
