/** Split an array into consecutive chunks of `size` (last chunk may be shorter). */
export function chunk<T>(arr: readonly T[], size: number): T[][] {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError(`size must be a positive integer, got ${size}`);
  }
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

/** Remove duplicates, keeping first occurrence order. Uses SameValueZero equality. */
export function unique<T>(arr: readonly T[]): T[] {
  return [...new Set(arr)];
}

/** Return [passing, failing] partitioned by the predicate. */
export function partition<T>(
  arr: readonly T[],
  pred: (item: T) => boolean
): [T[], T[]] {
  const yes: T[] = [];
  const no: T[] = [];
  for (const item of arr) (pred(item) ? yes : no).push(item);
  return [yes, no];
}
