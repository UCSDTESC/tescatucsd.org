import { useLayoutEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, prefersReducedMotion, scroller } from "../../pages/MainPage/motion";

/**
 * Turns on smooth scrolling (Lenis) while it is on the page, and turns it off when it leaves.
 * Main.tsx renders it first, so the sections after it can use it. It draws nothing.
 */
export default function SmoothScroll() {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    scroller.lenis = lenis;
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33); // GSAP's default
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);
  return null;
}
