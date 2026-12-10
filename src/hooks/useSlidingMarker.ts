import { useLayoutEffect, useRef, type RefObject } from "react";

/**
 * Moves one marker (a line or a pill) to the picked item of a list, so it slides from the old item to the
 * new one when the pick changes. Used by the nav bar (the line under the current page's link) and by the
 * filter chips (the dark pill behind the picked chip).
 *
 *   list      the element that holds the items and the marker; it must be `relative`
 *   marker    the marker element; it must be `absolute left-0 top-0`
 *   selector  finds the picked item inside the list, for example '[aria-current="page"]'
 *   watch     anything that changes when the pick changes (the page's address, the picked value)
 *
 * The hook writes the picked item's place and size onto the marker as CSS variables (--x, --y, --w, --h),
 * which the marker's classes use, and sets data-on="1" while there is a picked item (so the marker can be
 * hidden when there is none). The first placement, and placements after the window is resized, do not slide.
 */
export function useSlidingMarker(list: RefObject<HTMLElement | null>, marker: RefObject<HTMLElement | null>, selector: string, watch: unknown) {
  const placedBefore = useRef(false);

  useLayoutEffect(() => {
    const holder = list.current;
    const mark = marker.current;
    if (!holder || !mark) return;
    const line: HTMLElement = mark;
    const box: HTMLElement = holder;

    function place(slide: boolean) {
      const picked = box.querySelector<HTMLElement>(selector);
      if (!picked) {
        line.dataset.on = "";
        placedBefore.current = false;
        return;
      }
      const from = box.getBoundingClientRect();
      const to = picked.getBoundingClientRect();
      if (!slide) line.style.transition = "none";
      line.style.setProperty("--x", `${to.left - from.left}px`);
      line.style.setProperty("--y", `${to.top - from.top}px`);
      line.style.setProperty("--w", `${to.width}px`);
      line.style.setProperty("--h", `${to.height}px`);
      line.dataset.on = "1";
      if (!slide) {
        void line.offsetWidth; // apply the jump before the slide is switched back on
        line.style.transition = "";
      }
    }

    function placeWithoutSliding() {
      place(false);
    }

    place(placedBefore.current);
    placedBefore.current = line.dataset.on === "1";
    window.addEventListener("resize", placeWithoutSliding);
    // the web fonts change the items' widths when they arrive
    document.fonts?.ready.then(placeWithoutSliding).catch(() => {});
    return () => window.removeEventListener("resize", placeWithoutSliding);
  }, [list, marker, selector, watch]);
}
