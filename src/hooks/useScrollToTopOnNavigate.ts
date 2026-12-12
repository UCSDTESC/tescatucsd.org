import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const TRIES = 20; // a lazy page is downloaded when opened, so the #hash element can appear a little later
const WAIT_MS = 50;

function decodeHash(hash: string) {
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return hash.slice(1);
  }
}

/**
 * Keeps page scroll predictable across route changes and direct #hash links:
 *  - Opening another page starts at its top (or scrolls to its #hash target once the lazy page mounts).
 *  - Opening a URL with a #hash directly (first load) also scrolls to that element once mounted.
 *  - Back and Forward are left alone so the browser puts the reader back where they were.
 *  - Changing only the ?query (such as picking a logo on Member Organizations) leaves scroll untouched.
 */
export function useScrollToTopOnNavigate() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType(); // "POP" means Back, Forward, or the first load
  const nav = useRef({ type, key });
  nav.current = { type, key };
  // Matches only the initial visit (stays StrictMode-safe; clears as soon as the visitor navigates away).
  const initialKey = useRef<string | null>(key);

  useEffect(() => {
    const isFirstLoad = initialKey.current !== null && nav.current.key === initialKey.current;
    if (!isFirstLoad) initialKey.current = null;

    if (nav.current.type === "POP") {
      if (!isFirstLoad || !hash) return;
    } else {
      window.scrollTo(0, 0);
      if (!hash) return;
    }

    const id = decodeHash(hash);
    if (!id) return;

    let triesLeft = TRIES;
    let timer = 0;
    function goToHash() {
      const target = document.getElementById(id);
      if (target) {
        // Respects each section's scroll-mt-* offset so the pinned nav bar never covers it.
        target.scrollIntoView();
        return;
      }
      triesLeft -= 1;
      if (triesLeft > 0) timer = window.setTimeout(goToHash, WAIT_MS);
    }
    goToHash();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);
}
