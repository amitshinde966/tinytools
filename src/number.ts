/** Constrain n to the inclusive range [min, max]. */
export function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max);
}

/** Sum an array of numbers (0 for an empty array). */
export function sum(nums: readonly number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}

/** Arithmetic mean. Throws on an empty array. */
export function mean(nums: readonly number[]): number {
  if (nums.length === 0) throw new RangeError("mean of empty array");
  return sum(nums) / nums.length;
}
