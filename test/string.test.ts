import { describe, expect, it } from "vitest";
import { capitalize, squish, truncate } from "../src/string";

describe("capitalize", () => {
  it("uppercases the first character", () => {
    expect(capitalize("hello")).toBe("Hello");
  });
  it("leaves the rest untouched", () => {
    expect(capitalize("hELLO")).toBe("HELLO");
  });
  it("handles the empty string", () => {
    expect(capitalize("")).toBe("");
  });
});

describe("truncate", () => {
  it("returns short strings unchanged", () => {
    expect(truncate("hi", 10)).toBe("hi");
  });
  it("truncates with an ellipsis within the limit", () => {
    expect(truncate("hello world", 8)).toBe("hello w…");
    expect(truncate("hello world", 8)).toHaveLength(8);
  });
  it("rejects max < 1", () => {
    expect(() => truncate("x", 0)).toThrow(RangeError);
  });
});

describe("squish", () => {
  it("collapses inner whitespace and trims", () => {
    expect(squish("  a \t b\n c  ")).toBe("a b c");
  });
});
