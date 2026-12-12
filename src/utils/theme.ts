// Light mode and dark mode. The mode is the `data-theme` attribute on <html> ("light" or "dark"); the colors
// for each are in src/index.css. ThemeToggle.tsx is the switch; the useTheme hook reads the mode. The visitor's choice is remembered in the browser (localStorage). Until they
// choose, the site follows their device's setting. The small script in index.html sets the attribute before
// the page is first drawn, so the wrong colors never flash.
import { prefersReducedMotion } from "./motion";

export type Theme = "light" | "dark";

const KEY = "tesc-theme"; // index.html reads the same name
// the color of the browser's own bars on phones: the nav bar's color (--color-card in src/index.css)
const BAR: Record<Theme, string> = { light: "#ffffff", dark: "#0A121C" };
const listeners = new Set<() => void>();
const system = window.matchMedia("(prefers-color-scheme: dark)");

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function saved(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null; // the browser blocks storage (some private windows)
  }
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR[theme]);
  listeners.forEach((tell) => tell());
}

// no choice saved yet: keep following the device when it switches (for example at sunset)
system.addEventListener("change", () => {
  if (!saved()) apply(system.matches ? "dark" : "light");
});
apply(getTheme());

/**
 * Switches the mode and remembers it (unless it is the device's own mode, see below). With `from` (a point on the screen), the new colors spread out from
 * that point in a growing circle, in browsers that can do it (the View Transitions feature). Otherwise, and
 * with "reduce motion" on, the colors just change.
 */
export function setTheme(theme: Theme, from?: { x: number; y: number }) {
  try {
    // Picking the mode the device is already in is not saved: the site goes back to following the device
    // (so it still turns dark with the device at night). Picking the other mode is saved.
    if (theme === (system.matches ? "dark" : "light")) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {
    // storage is blocked: the choice lasts until the page is closed
  }
  const root = document.documentElement;
  const doc = document as Document & {
    startViewTransition?: (update: () => void) => { ready: Promise<unknown>; finished: Promise<unknown> };
  };
  const still = prefersReducedMotion();
  // while this class is on, nothing fades on its own (src/index.css)
  root.classList.add("theme-swap");
  function done() {
    root.classList.remove("theme-swap");
  }
  if (!from || !doc.startViewTransition || still) {
    apply(theme);
    requestAnimationFrame(() => requestAnimationFrame(done));
    return;
  }
  const { x, y } = from;
  const swap = doc.startViewTransition(() => apply(theme));
  swap.ready
    .then(() => {
      // big enough to reach the farthest corner of the window
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(.3,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
  swap.finished.then(done, done);
}

/** Calls `tell` every time the mode changes. Returns a function that stops it. (For the useTheme hook.) */
export function onThemeChange(tell: () => void) {
  listeners.add(tell);
  return function stop() {
    listeners.delete(tell);
  };
}
