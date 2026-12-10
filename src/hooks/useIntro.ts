import { useLayoutEffect, useState, type RefObject } from "react";
import { prefersReducedMotion } from "../utils/motion";

const SEEN_KEY = "tesc-intro-seen";
/** How long each picture of the intro stays, in milliseconds. */
const CUT = 170;
/** The intro window's size for each cut, in px (width, height). The last cut uses the first one. */
const SHAPES = [[300, 375], [340, 255], [260, 260], [360, 240], [240, 320]];

let played = false; // also stops a replay when the visitor leaves the homepage and comes back

/**
 * The intro plays once per browser tab, and only when motion is welcome. sessionStorage belongs to one tab:
 * it survives a refresh but starts empty in a new tab. Add ?intro to the address to see it again.
 */
function shouldPlay() {
  if (played || prefersReducedMotion()) return false;
  if (/[?&]intro\b/.test(window.location.search)) return true;
  try {
    return sessionStorage.getItem(SEEN_KEY) !== "1";
  } catch {
    return true; // browser storage is blocked
  }
}

/**
 * Runs the homepage's intro screen: quick cuts through a few TESC pictures in a small window, then the window
 * grows into the hero photo's frame and the screen clears.
 *
 * `screen` is the full-screen cover (Intro.tsx). Inside it the hook looks for the window ([data-intro-window])
 * and its pictures (img), and the small wordmark ([data-intro-mark]). `frame` is the hero photo's box, which the window grows into.
 *
 * Returns `playing`: true while the intro covers the page. The hero waits for it before its own entrance.
 */
export function useIntro(screen: RefObject<HTMLElement | null>, frame: RefObject<HTMLElement | null>) {
  const [playing, setPlaying] = useState(shouldPlay);

  useLayoutEffect(() => {
    const cover = screen.current;
    const target = frame.current;
    const win = cover?.querySelector<HTMLElement>("[data-intro-window]");
    if (!playing || !cover || !target || !win) return;

    const pictures = Array.from(win.querySelectorAll("img"));
    const timers: number[] = [];
    const running: Animation[] = [];
    let cancelled = false;
    window.scrollTo(0, 0);
    document.body.style.overflow = "hidden"; // the page behind does not scroll during the intro

    function finish() {
      played = true;
      document.body.style.overflow = "";
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        // not saved: the intro plays again on the next refresh
      }
      setPlaying(false);
    }

    /** Shows picture number `k` and gives the window that cut's shape, slightly off-center and tilted. */
    function cutTo(k: number) {
      const last = k === pictures.length - 1;
      const fit = Math.min(1, window.innerWidth / 440); // on a phone the window shrinks to stay inside the screen
      const [width, height] = last ? SHAPES[0] : SHAPES[k % SHAPES.length];
      pictures.forEach((picture, i) => (picture.style.visibility = i === k ? "visible" : "hidden"));
      win!.style.width = `${width * fit}px`;
      win!.style.height = `${height * fit}px`;
      win!.style.rotate = last ? "0deg" : `${(k % 2 ? 1 : -1) * (1.5 + (k % 3))}deg`;
    }

    /** The window grows until it covers the hero photo exactly (the same picture), then everything fades away. */
    function grow() {
      const box = target!.getBoundingClientRect();
      const ease = "cubic-bezier(.87,0,.13,1)";
      const grown = win!.animate(
        { left: `${box.left + box.width / 2}px`, top: `${box.top + box.height / 2}px`, width: `${box.width}px`, height: `${box.height}px` },
        { duration: 1100, easing: ease, fill: "forwards" },
      );
      const cleared = cover!.animate({ backgroundColor: "rgba(12,49,82,0)" }, { duration: 700, delay: 450, easing: "ease-in-out", fill: "forwards" });
      // the small "TESC" in the corner leaves first, so it never sits on top of the page's own text
      const mark = cover!.querySelector("[data-intro-mark]");
      if (mark) running.push(mark.animate({ opacity: 0 }, { duration: 300, fill: "forwards" }));
      running.push(grown, cleared);
      grown.finished
        .then(() => {
          const faded = cover!.animate({ opacity: 0 }, { duration: 300, easing: "ease-out", fill: "forwards" });
          running.push(faded);
          return faded.finished;
        })
        .then(finish)
        .catch(() => {}); // cancelled: the cleanup below already put things back
    }

    // wait for the pictures, but never longer than 1.5 seconds
    const ready = Promise.race([
      Promise.all(pictures.map((picture) => picture.decode().catch(() => {}))),
      new Promise((resolve) => timers.push(window.setTimeout(resolve, 1500))),
    ]);
    ready.then(() => {
      if (cancelled) return;
      pictures.forEach((_, k) => timers.push(window.setTimeout(() => cutTo(k), k * CUT)));
      timers.push(window.setTimeout(grow, pictures.length * CUT + 250));
    });

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      running.forEach((animation) => animation.cancel());
      document.body.style.overflow = "";
    };
  }, [playing, screen, frame]);

  return playing;
}
