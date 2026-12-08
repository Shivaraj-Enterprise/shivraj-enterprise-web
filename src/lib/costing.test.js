import { describe, expect, it } from "bun:test";
import { calculateCost, DEFAULT_INPUTS } from "./costing";

describe("calculator daily wage defaults", () => {
  it("defaults Basic salary to ₹452 per day", () => {
    expect(DEFAULT_INPUTS.basic).toBe(452);
  });

  it("defaults Dearness Allowance to ₹72.50 per day", () => {
    expect(DEFAULT_INPUTS.da).toBe(72.5);
  });

  it("calculates gross wages from the updated daily amounts", () => {
    expect(calculateCost(DEFAULT_INPUTS).gross).toBe(524.5);
  });
});