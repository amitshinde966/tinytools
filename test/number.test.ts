import { describe, expect, it } from "vitest";
import { clamp, mean, sum } from "../src/number";

describe("clamp", () => {
  it("passes through in-range values", () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });
  it("clamps below and above", () => {
    expect(clamp(-3, 0, 10)).toBe(0);
    expect(clamp(42, 0, 10)).toBe(10);
  });
});

describe("sum", () => {
  it("sums numbers", () => {
    expect(sum([1, 2, 3])).toBe(6);
  });
  it("is 0 for an empty array", () => {
    expect(sum([])).toBe(0);
  });
});

describe("mean", () => {
  it("averages numbers", () => {
    expect(mean([2, 4, 6])).toBe(4);
  });
  it("throws on an empty array", () => {
    expect(() => mean([])).toThrow(RangeError);
  });
});
