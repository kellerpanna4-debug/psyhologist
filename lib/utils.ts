/**
 * Lightweight className combiner. Filters out falsy values and joins with a
 * space. Keeps a small dependency footprint (no clsx/tailwind-merge needed
 * for this project's scale).
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
