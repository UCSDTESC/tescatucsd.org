import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const NAV_BAR_HEIGHT = 72; // the pinned nav bar (SiteNav.tsx) covers this much of the top of the window
const TRIES = 20; // a page is downloaded when it is opened, so the #hash element can appear a little later
const WAIT_MS = 50;

/**
 * When the visitor opens another page of the site, start at its top. If the address ends in a #hash
 * (for example /funding#travel), scroll to the element with that id instead.
 * Back and Forward are left alone: the browser puts the reader back where they were.
 * A change of only the ?query (for example the organization picked on the Organizations page) is not
 * another page, so the reader stays where they are.
 */
export function useScrollToTopOnNavigate() {
  const { pathname, hash } = useLocation();
  const type = useNavigationType(); // "POP" means Back, Forward, or the first load

  useEffect(() => {
    if (type === "POP") return;
    window.scrollTo(0, 0);
    if (!hash) return;

    let triesLeft = TRIES;
    let timer = 0;
    function goToHash() {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        // stop a little above the element, so the nav bar does not cover it
        window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - NAV_BAR_HEIGHT - 16);
        return;
      }
      triesLeft -= 1;
      if (triesLeft > 0) timer = window.setTimeout(goToHash, WAIT_MS);
    }
    goToHash();
    return () => window.clearTimeout(timer);
    // `type` is read above but left out of the list below on purpose: it also changes when only the ?query
    // changes, and that must not send the reader back to the top.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash]);
}
