import { useLayoutEffect, useState, type RefObject } from "react";
import { prefersReducedMotion } from "../utils/motion";
import { useLockPageScroll } from "./useLockPageScroll";

const SEEN_KEY = "tesc-intro-seen";
/** How long each picture of the intro stays, in milliseconds. */
const CUT = 170;
/** The intro window's size for each cut, in px (width, height). The last cut uses the first one. */
const SHAPES = [
  [300, 375],
  [340, 255],
  [260, 260],
  [360, 240],
  [240, 320],
];

let played = false; // stops a replay when the visitor leaves the homepage and comes back

/**
 * The intro plays once per browser tab, and only when motion is welcome. sessionStorage belongs to one tab:
 * it survives a refresh but starts empty in a new tab. Add ?intro to the address to see it again.
 */
function shouldPlay() {
  if (prefersReducedMotion()) return false;
  if (/[?&]intro\b/.test(window.location.search)) return true;
  if (played) return false;
  try {
    return sessionStorage.getItem(SEEN_KEY) !== "1";
  } catch {
    return true; // browser storage is blocked
  }
}

/** Slight tilt in degrees for cut `k`; the final cut straightens to 0 before growing into the hero frame. */
function angleFor(k: number, total: number) {
  if (k === total - 1) return 0;
  return (k % 2 ? 1 : -1) * (1.5 + (k % 3));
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
  // keep the page behind from scrolling while the intro covers the screen
  useLockPageScroll(playing);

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

    function finish() {
      played = true;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        // not saved: the intro plays again on the next refresh
      }
      setPlaying(false);
    }

    // Position the intro window directly over the hero photo box once, then use GPU-composited
    // transform + clip-path for every cut and for the final expansion (zero layout reflow, zero CLS).
    const box = target.getBoundingClientRect();
    const hasBox = box.width > 0 && box.height > 0;
    const boxW = hasBox ? box.width : 300;
    const boxH = hasBox ? box.height : 375;
    const boxCx = hasBox ? box.left + boxW / 2 : window.innerWidth / 2;
    const boxCy = hasBox ? box.top + boxH / 2 : window.innerHeight / 2;

    if (hasBox) {
      win.style.left = `${box.left}px`;
      win.style.top = `${box.top}px`;
      win.style.width = `${boxW}px`;
      win.style.height = `${boxH}px`;
      win.style.transformOrigin = "center center";
    }

    /** Computes the transform and clip-path that make the hero-sized window look like a centered cut of `w x h`. */
    function cutFrame(w: number, h: number, deg: number) {
      const s = Math.max(w / boxW, h / boxH);
      const dx = window.innerWidth / 2 - boxCx;
      const dy = window.innerHeight / 2 - boxCy;
      const ix = Math.max(0, (boxW - w / s) / 2);
      const iy = Math.max(0, (boxH - h / s) / 2);
      return {
        transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${deg}deg) scale(${s})`,
        clipPath: `inset(${iy}px ${ix}px ${iy}px ${ix}px round ${4 / s}px)`,
      };
    }

    let lastFrame = cutFrame(SHAPES[0][0], SHAPES[0][1], 0);

    /** Shows picture number `k` and gives the window that cut's shape, slightly tilted. */
    function cutTo(k: number) {
      const last = k === pictures.length - 1;
      const fit = Math.min(1, window.innerWidth / 440); // on a phone the window shrinks to stay inside the screen
      const [width, height] = last ? SHAPES[0] : SHAPES[k % SHAPES.length];
      pictures.forEach((picture, i) => (picture.style.visibility = i === k ? "visible" : "hidden"));
      if (hasBox) {
        lastFrame = cutFrame(width * fit, height * fit, angleFor(k, pictures.length));
        win!.style.transform = lastFrame.transform;
        win!.style.clipPath = lastFrame.clipPath;
      }
    }

    // Apply cut 0 immediately before first paint so the cover never flashes full-size or snaps its angle.
    cutTo(0);

    /** The window grows until it covers the hero photo exactly (the same picture), then everything fades away. */
    function grow() {
      const ease = "cubic-bezier(.87,0,.13,1)";
      const grown = win!.animate(
        [
          { transform: lastFrame.transform, clipPath: lastFrame.clipPath },
          { transform: "translate3d(0px, 0px, 0) rotate(0deg) scale(1)", clipPath: "inset(0px 0px 0px 0px round 0px)" },
        ],
        { duration: 1100, easing: ease, fill: "forwards" },
      );
      const backdrop = cover!.querySelector("[data-intro-backdrop]");
      if (backdrop) running.push(backdrop.animate({ opacity: 0 }, { duration: 700, delay: 450, easing: "ease-in-out", fill: "forwards" }));
      // the small "TESC" in the corner leaves first, so it never sits on top of the page's own text
      const mark = cover!.querySelector("[data-intro-mark]");
      if (mark) running.push(mark.animate({ opacity: 0 }, { duration: 300, fill: "forwards" }));
      running.push(grown);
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
      for (let k = 1; k < pictures.length; k += 1) {
        timers.push(window.setTimeout(() => cutTo(k), k * CUT));
      }
      timers.push(window.setTimeout(grow, pictures.length * CUT + 250));
    });

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      running.forEach((animation) => animation.cancel());
    };
  }, [playing, screen, frame]);

  return playing;
}
