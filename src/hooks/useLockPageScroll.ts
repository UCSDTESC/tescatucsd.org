import { useEffect } from "react";

/**
 * While `locked` is true, the page behind cannot scroll (for example under the full-screen phone menu).
 * Scrolling comes back when `locked` turns false or the component leaves the page.
 */
export function useLockPageScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
    };
  }, [locked]);
}
