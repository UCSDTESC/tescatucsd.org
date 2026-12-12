import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../utils/motion";

/**
 * Steps through a list of photos, one every `every` milliseconds, for a crossfading slideshow.
 *
 * It is written for a fast first paint: only the first photo is part of the page at the start. Each
 * later photo is downloaded in the background, halfway through the current photo's turn and only once
 * the page has finished loading and the browser has a free moment. A photo is shown only after it has
 * fully downloaded, so the visitor never sees an empty box. A photo that fails to download is skipped.
 *
 * The slideshow does not run when the device is set to "reduce motion", and it pauses while the tab is hidden.
 *
 * Returns `current` (the photo to show) and `previous` (the photo before it, to keep underneath while
 * the new one fades in; null until the first change).
 */
export function useSlideshow(photos: string[], every: number) {
  const [shown, setShown] = useState<{ index: number; previous: number | null }>({ index: 0, previous: null });
  const { index } = shown;

  useEffect(() => {
    if (photos.length < 2 || prefersReducedMotion()) return;

    let next = (index + 1) % photos.length; // the photo to show after the current one
    const image = new Image();
    let downloaded = false; // the next photo is ready to be shown
    let due = false; // the current photo has had its full turn
    let preloadTimer: number | undefined;
    let showTimer: number | undefined;
    let idleCallback: number | undefined;

    function showWhenReady() {
      if (downloaded && due && !document.hidden) setShown({ index: next, previous: index });
    }

    function preload() {
      if (image.src) return; // already started
      image.onload = function markDownloaded() {
        downloaded = true;
        showWhenReady();
      };
      // A photo that fails to download would stop the slideshow for good, so the one after it is tried
      // instead. It stops trying when the list comes back round to the photo on show.
      image.onerror = function skipBroken() {
        next = (next + 1) % photos.length;
        if (next !== index) image.src = photos[next];
      };
      image.src = photos[next];
    }

    // wait for a moment when the browser is not busy (Safari has no requestIdleCallback: start right away there)
    function preloadWhenIdle() {
      if (typeof window.requestIdleCallback === "function") idleCallback = window.requestIdleCallback(preload);
      else preload();
    }

    function stopTimers() {
      window.clearTimeout(preloadTimer);
      window.clearTimeout(showTimer);
      if (idleCallback !== undefined && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleCallback);
    }

    function startTimers() {
      stopTimers();
      due = false;
      preloadTimer = window.setTimeout(preloadWhenIdle, every / 2);
      showTimer = window.setTimeout(function markDue() {
        due = true;
        showWhenReady();
      }, every);
    }

    // a hidden tab stops the clock; coming back starts the current photo's turn again
    function handleVisibility() {
      if (document.hidden) stopTimers();
      else startTimers();
    }

    // the clock starts only when the page itself (scripts, fonts, the first photo) has finished loading
    function start() {
      document.addEventListener("visibilitychange", handleVisibility);
      if (!document.hidden) startTimers();
    }

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.removeEventListener("load", start);
      document.removeEventListener("visibilitychange", handleVisibility);
      stopTimers();
      image.onload = null;
      image.onerror = null;
    };
  }, [index, photos, every]);

  return {
    current: photos[shown.index],
    previous: shown.previous === null ? null : photos[shown.previous],
  };
}
