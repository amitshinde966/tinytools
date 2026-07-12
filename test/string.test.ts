import { describe, expect, it } from "vitest";
import { slugify as exportedSlugify } from "../src/index";
import { capitalize, slugify, squish, truncate } from "../src/string";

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

describe("slugify", () => {
  it("lowercases the input", () => {
    expect(slugify("TypeScript")).toBe("typescript");
  });

  it("replaces runs of whitespace with one hyphen", () => {
    expect(slugify("one  \t\n two")).toBe("one-two");
  });

  it("removes characters other than letters, digits, and hyphens", () => {
    expect(slugify("abc_123!@#-xyz")).toBe("abc123-xyz");
  });

  it("collapses consecutive hyphens and trims them from the ends", () => {
    expect(slugify("---one---two---")).toBe("one-two");
  });

  it("converts the stated example", () => {
    expect(slugify("  Hello, World!  ")).toBe("hello-world");
  });

  it("is exported from the package index", () => {
    expect(exportedSlugify("Index Export")).toBe("index-export");
  });
});
