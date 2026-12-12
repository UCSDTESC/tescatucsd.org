import { Suspense, type MouseEvent } from "react";
import { Outlet } from "react-router-dom";
import { useScrollToTopOnNavigate } from "../hooks/useScrollToTopOnNavigate";
import SiteFooter from "./SiteFooter";
import SiteNav from "./SiteNav";

/**
 * The frame around every page: the nav bar on top, the page itself in the middle, the footer at the bottom.
 * App.tsx uses it as the layout route, and <Outlet /> is where the current page is drawn.
 */
export default function Page() {
  useScrollToTopOnNavigate();

  /** "Skip to content" moves the keyboard past the nav bar, straight to the page. */
  function skipToContent(event: MouseEvent) {
    event.preventDefault();
    const main = document.getElementById("top");
    main?.focus({ preventScroll: true });
    main?.scrollIntoView();
  }

  return (
    <div className="flex min-h-screen flex-col bg-page">
      {/* hidden above the window until the Tab key reaches it */}
      <a
        href="#top"
        onClick={skipToContent}
        className="fixed left-3 top-3 z-[130] -translate-y-24 rounded-pill bg-navy px-[22px] py-[15px] text-[15px] font-bold leading-none text-white transition-[translate] duration-200 hover:bg-navy-deep focus-visible:translate-y-0 focus-visible:outline-turquoise active:bg-navy-deep motion-reduce:transition-none"
      >
        Skip to content
      </a>
      <SiteNav />
      {/* tabIndex -1: "Skip to content" can move the focus here, but the Tab key does not stop on it.
          scroll-mt keeps the top of the page out from under the pinned nav bar. */}
      <main id="top" tabIndex={-1} className="flex-1 scroll-mt-[72px] outline-none">
        {/* While a page is downloading, an empty block one screen tall holds the footer down, so it does not jump. */}
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
