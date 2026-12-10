import { useEffect } from "react";

/**
 * When the page is opened with a "#name" at the end of its address (for example /funding#project-fund),
 * scrolls to the part of the page with that id. The browser cannot do this by itself here,
 * because the page's content is drawn a moment after the address loads.
 */
export function useScrollToHashOnLoad() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
}
