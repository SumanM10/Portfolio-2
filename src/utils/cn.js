/**
 * Joins conditional class names cleanly without extra whitespace.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
