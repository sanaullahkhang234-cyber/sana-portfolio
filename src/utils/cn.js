/**
 * Utility function to merge class names conditionally.
 * @param {...(string|undefined|null|false)} classes - Class name strings to merge
 * @returns {string} Merged class string
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
