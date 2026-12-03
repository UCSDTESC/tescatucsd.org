// Shared animation setup for the homepage: GSAP (animations) and Lenis (smooth scrolling).
import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import type Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, Draggable);

export { gsap, ScrollTrigger, Draggable };

/** True when the visitor's device is set to "reduce motion". Most animations are skipped then. */
export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The smooth-scroll object while the homepage is open. It is null when reduced motion is on. */
export const scroller: { lenis: Lenis | null } = { lenis: null };

/** Scrolls to a section such as "#events", stopping just below the pinned nav bar. */
export function scrollToHash(hash: string, immediate = false) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  // Lenis already stops short by the section's scroll-margin-top (set in home.css); plain scrolling does not
  if (scroller.lenis) {
    // the page may have grown since the smooth scroller last measured it (images, live events, an opened section);
    // without this it would stop short at the old bottom of the page
    scroller.lenis.resize();
    return void scroller.lenis.scrollTo(target, { immediate, force: true });
  }
  const offset = window.matchMedia("(max-width: 900px)").matches ? -76 : -72; // the nav bar's height (site.css)
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset });
}

/** Re-renders the component when a CSS media query starts or stops matching. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}
