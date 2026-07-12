/** Uppercase the first character, leave the rest untouched. */
export function capitalize(s: string): string {
  if (s.length === 0) return s;
  return s[0].toUpperCase() + s.slice(1);
}

/**
 * Shorten a string to `max` characters, appending an ellipsis when truncated.
 * The ellipsis counts toward the limit.
 */
export function truncate(s: string, max: number): string {
  if (max < 1) throw new RangeError(`max must be >= 1, got ${max}`);
  if (s.length <= max) return s;
  return s.slice(0, Math.max(0, max - 1)) + "…";
}

/** Collapse runs of whitespace into single spaces and trim the ends. */
export function squish(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

/** Convert arbitrary text into a lowercase URL-safe slug. */
export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
