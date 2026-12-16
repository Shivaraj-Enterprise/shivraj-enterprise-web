import { expect, it } from "bun:test";
import { cleanFactoryAddress, withFactoryAddress, routeFromOffice, MAX_FACTORY_ADDRESS } from "./factory-address.ts";

it("saves the factory address with the enquiry text", () => {
  const address = cleanFactoryAddress("  Plot 12,\n Phase 2,  Sarigam GIDC ", "quote");
  expect(address).toBe("Plot 12, Phase 2, Sarigam GIDC");
  expect(withFactoryAddress("Need 20 helpers", address)).toBe("Need 20 helpers\n\nFactory address: Plot 12, Phase 2, Sarigam GIDC");
});
it("leaves the enquiry unchanged when no address is given", () => {
  expect(withFactoryAddress("Need 20 helpers", cleanFactoryAddress(undefined, "service"))).toBe("Need 20 helpers");
  expect(cleanFactoryAddress("   ", "service")).toBe("");
});
it("ignores a factory address on job applications", () => {
  expect(cleanFactoryAddress("Plot 12, Vapi GIDC", "job")).toBe("");
});
it("gives the owner a free directions link from the office, with no paid lookup", () => {
  const url = new URL(routeFromOffice("Plot 12 & 13, Vapi GIDC"));
  expect(url.origin + url.pathname).toBe("https://www.google.com/maps/dir/");
  expect(url.searchParams.get("destination")).toBe("Plot 12 & 13, Vapi GIDC");
  expect(url.searchParams.get("origin")).toContain("Vapi");
  expect(url.searchParams.has("key")).toBe(false);
});
it("limits the address to 200 characters", () => {
  expect(MAX_FACTORY_ADDRESS).toBe(200);
});
