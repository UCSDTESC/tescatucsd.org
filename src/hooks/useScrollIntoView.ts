import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "../utils/motion";

/**
 * Scrolls the page until the element can be seen: when it first appears, and again each time `key` changes
 * (for example a panel that now shows another item). The page moves only as far as needed, and not at all
 * if the element is already on screen.
 * It waits one frame first, because a newly opened page is put at its top in that frame.
 */
export function useScrollIntoView(element: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      element.current?.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [element, key]);
}
