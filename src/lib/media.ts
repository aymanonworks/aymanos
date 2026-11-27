/** Phone layout breakpoint, matches the 700px media queries in the CSS. */
export const MOBILE_QUERY = "(max-width: 700px)";

export function isMobile(): boolean {
  return typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
