/** True when the visitor's device is set to "reduce motion". Animations are skipped then. */
export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
