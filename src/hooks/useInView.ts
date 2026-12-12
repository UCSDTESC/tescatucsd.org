import { useEffect, useState, type RefObject } from "react";

/**
 * True once the element has scrolled into view (it then stays true). `amount` is how much of the element
 * must be visible, from 0 to 1. Used to start an animation only when the visitor can see it.
 */
export function useInView(element: RefObject<Element | null>, amount = 0.5) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = element.current;
    if (!el || seen) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setSeen(true);
      },
      { threshold: amount },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [element, amount, seen]);
  return seen;
}
