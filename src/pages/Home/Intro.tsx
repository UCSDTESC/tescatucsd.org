import type { RefObject } from "react";

// The pictures the intro cuts through: five small copies made for it (public/home/intro/, about 30 KB each),
// ending on the first hero photo (`lastPicture`), which the page has already downloaded.
const CUTS = [1, 2, 3, 4, 5].map((n) => `/home/intro/cut-${n}.webp`);

/**
 * The intro screen: a dark blue cover over the homepage with a small window of pictures in the middle.
 * It draws only the parts; the useIntro hook plays it (the cuts, then the window growing into the hero photo).
 * It is decoration, so screen readers skip it.
 */
export default function Intro({ screenRef, lastPicture }: { screenRef: RefObject<HTMLDivElement>; lastPicture: string }) {
  return (
    <div ref={screenRef} aria-hidden="true" className="fixed inset-0 z-[200]">
      <div data-intro-backdrop className="absolute inset-0 bg-navy-deep" />
      <div data-intro-window className="fixed left-0 top-0 overflow-hidden bg-navy">
        {[...CUTS, lastPicture].map((src, i) => (
          // every picture is hidden until the hook cuts to it
          <img key={src} src={src} alt="" decoding="async" className={`absolute inset-0 h-full w-full object-cover ${i === 0 ? "" : "invisible"}`} />
        ))}
      </div>
      <span data-intro-mark className="fixed bottom-8 left-5 font-display text-[28px] font-bold leading-none tracking-[.2em] text-white sm:left-8 lg:left-14">TESC</span>
    </div>
  );
}
