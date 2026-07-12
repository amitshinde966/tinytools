import { describe, expect, it } from "vitest";
import { chunk, partition, unique } from "../src/array";

describe("chunk", () => {
  it("splits into equal chunks with a shorter tail", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });
  it("returns [] for an empty array", () => {
    expect(chunk([], 3)).toEqual([]);
  });
  it("rejects non-positive sizes", () => {
    expect(() => chunk([1], 0)).toThrow(RangeError);
  });
});

describe("unique", () => {
  it("removes duplicates keeping first-seen order", () => {
    expect(unique([3, 1, 3, 2, 1])).toEqual([3, 1, 2]);
  });
});

describe("partition", () => {
  it("splits by predicate", () => {
    expect(partition([1, 2, 3, 4], (n) => n % 2 === 0)).toEqual([
      [2, 4],
      [1, 3],
    ]);
  });
});
