import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { scroller } from "../pages/MainPage/motion";
import { sectionForPath, useWentBack } from "../pages/MainPage/useOpenSection";

/**
 * Starts every page at the top. Without this, a new page opens at the previous page's scroll position.
 * A link with a #section (for example /funding#project-fund) opens at that section instead.
 * A link that changes the address without moving the reader can pass `state: { keepScroll: true }` to stay put.
 * A path that opens a homepage section (/events) is left to Main.tsx, which scrolls to that section.
 * Back and Forward are left to the browser, which puts the reader back where they were.
 */
export default function ScrollToTop() {
  const { pathname, hash, state } = useLocation();
  const wentBack = useWentBack();
  useLayoutEffect(() => {
    if (wentBack) return;
    if ((state as { keepScroll?: boolean } | null)?.keepScroll || sectionForPath(pathname)) return;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else if (scroller.lenis) scroller.lenis.scrollTo(0, { immediate: true, force: true }); // the smooth scroller must jump too
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
