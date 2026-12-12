import { useLayoutEffect, useRef } from "react";
import { prefersReducedMotion } from "../utils/motion";

/**
 * Fades an element in (200ms) each time `value` changes, for example a list whose filter was just changed.
 * Put the returned ref on the element. Nothing fades when the page first loads, or when the visitor's
 * device is set to "reduce motion".
 */
export function useFadeOnChange<T extends HTMLElement>(value: string) {
  const element = useRef<T>(null);
  // the value the element was last drawn with, so the first draw (and React's double mount in dev) does not fade
  const shown = useRef(value);

  useLayoutEffect(() => {
    if (shown.current === value) return;
    shown.current = value;
    const el = element.current;
    if (!el || prefersReducedMotion()) return;
    const fade = el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    return () => fade.cancel();
  }, [value]);

  return element;
}
