import { describe, expect, it } from "bun:test";
import { calculateCost, DEFAULT_INPUTS, wagePreset } from "./costing";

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

  it("excludes overtime by default", () => {
    expect(DEFAULT_INPUTS.overtime).toBe(false);
    expect(calculateCost(DEFAULT_INPUTS).ot).toBe(0);
  });
});

describe("skill and zone wage presets", () => {
  for (const [skill, zone, basic, gross, monthly] of [
    ["Unskilled", "Zone I", 452, 524.5, 13637],
    ["Unskilled", "Zone II", 441, 513.5, 13351],
    ["Semi-Skilled", "Zone I", 462, 534.5, 13897],
    ["Semi-Skilled", "Zone II", 452, 524.5, 13637],
    ["Skilled", "Zone I", 474, 546.5, 14209],
    ["Skilled", "Zone II", 462, 534.5, 13897],
  ]) {
    it(`${skill} ${zone} fills the specified daily and 26-day wages`, () => {
      const preset = wagePreset(skill, zone);
      expect(preset).toEqual({ basic, da: 72.5 });
      const result = calculateCost({ ...DEFAULT_INPUTS, ...preset });
      expect(result.gross).toBe(gross);
      expect(result.gross * 26).toBe(monthly);
    });
  }
});