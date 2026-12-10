// Runs before every test file. The test browser (jsdom) lacks a few things real browsers have; they are added here.
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// window.matchMedia: the site asks it about dark mode, reduced motion and screen width
window.matchMedia = function matchMedia(query: string) {
  // "reduce motion" is on in tests, so the intro screen and other animations are skipped
  return { matches: query.includes("prefers-reduced-motion"), media: query, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false } as MediaQueryList;
};
window.scrollTo = function scrollTo() {};
Element.prototype.scrollIntoView = function scrollIntoView() {};
Element.prototype.scrollTo = function scrollTo() {};
// IntersectionObserver ("has this scrolled into view?"): in tests nothing ever scrolls, so it never answers
vi.stubGlobal(
  "IntersectionObserver",
  class {
    observe() {}
    disconnect() {}
  },
);
// the events come from the TESC portal: tests must not call it, so every request fails at once
vi.stubGlobal("fetch", () => Promise.reject(new Error("no network in tests")));

afterEach(cleanup);
