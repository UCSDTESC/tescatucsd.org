// The whole site is this one page. Every path in App.tsx (/events, /funding, ...) renders it and opens one
// section in place (useOpenSection.ts). Its nav bar hides the TESC wordmark until you scroll past the hero.
import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "../../components/site/site.css";
import "./home.css";
import { gsap, ScrollTrigger, prefersReducedMotion, scrollToHash } from "./motion";
import SmoothScroll from "../../components/site/SmoothScroll";
import SiteNav from "../../components/site/SiteNav";
import Hero from "./Hero";
import Mission from "./Mission";
import HomeEvents from "./HomeEvents";
import Archive from "./Archive";
import Orgs from "./Orgs";
import HomeWins from "./HomeWins";
import HomeFunding from "./HomeFunding";
import HomeSponsors from "./HomeSponsors";
import SiteFooter from "../../components/site/SiteFooter";
import { orderEvents } from "./home-data";
import { useSplitEvents } from "../Events/EventsList";
import { sectionForPath, useWentBack } from "./useOpenSection";

const Main = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  // live TESC events from the portal: the hero posters and the "Events" section both use them
  const { upcomingEvents, pastEvents, loading, failed } = useSplitEvents();
  const events = orderEvents(upcomingEvents, pastEvents);
  const { hash, pathname, state, key } = useLocation();
  // where to scroll: a #section, or the section a path opens (/events). Opening or closing a section from
  // its own button passes keepScroll, and then the page stays where it is.
  const keepScroll = (state as { keepScroll?: boolean } | null)?.keepScroll;
  const openId = sectionForPath(pathname);
  // Back and Forward also stay put: the section opens or closes where the reader is
  const wentBack = useWentBack();
  const target = keepScroll || wentBack ? "" : openId ? `#${openId}` : hash;

  // A link to a section (for example /#events or /events) opens the homepage at that section.
  // Images and the live events change the page's height for a moment after it opens, so for the
  // first 3 seconds the section is kept in place, until the visitor scrolls on their own.
  // Later, while the homepage is already open (a footer link), it glides there instead.
  useEffect(() => {
    const root = rootRef.current;
    const first = key === "default"; // React Router's key for the address the browser opened the site at
    if (!target || !root) return;
    if (!first) return void scrollToHash(target);
    const hash = target;
    let frame = 0;
    const keep = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => scrollToHash(hash, true));
    };
    const resized = new ResizeObserver(keep);
    const stop = () => {
      resized.disconnect();
      clearTimeout(timer);
      ["wheel", "touchstart", "keydown"].forEach((type) => window.removeEventListener(type, stop));
    };
    const timer = window.setTimeout(stop, 3000);
    ["wheel", "touchstart", "keydown"].forEach((type) => window.addEventListener(type, stop, { passive: true }));
    resized.observe(root);
    keep();
    return () => {
      cancelAnimationFrame(frame);
      stop();
    };
  }, [target, pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    // images change the page height as they load, so the scroll animations must re-measure
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    /* each section's heading rises in as it scrolls into view */
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".sec-head").forEach((head) =>
        gsap.from(head.children, { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: head, start: "top 85%" } }),
      );
    }, rootRef);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <div className="tesc-site tesc-home" ref={rootRef}>
      {/* SmoothScroll must stay first: the sections below use the smooth scrolling it sets up */}
      <SmoothScroll />
      <SiteNav fadeInBrand />
      <main id="top" tabIndex={-1}>
        <Hero events={events} loading={loading} />
        <Mission />
        <HomeEvents events={events} loading={loading} failed={failed} />
        <Archive />
        <Orgs />
        <HomeWins />
        <HomeFunding />
        <HomeSponsors />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Main;
