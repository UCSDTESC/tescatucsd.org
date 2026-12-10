import { useId, useRef } from "react";
import { useTheme } from "../hooks/useTheme";
import { getTheme, setTheme } from "../utils/theme";

// Every moving part of the switch uses the same timing, so the sun turns into the moon in one movement.
const MOVE = "duration-300 ease-out-soft motion-reduce:transition-none";
// The star dots that come out in dark mode: where each one sits and how big it is.
const STARS = ["left-[14px] top-[11px] size-1", "left-[26px] top-[24px] size-[3px]", "left-[30px] top-[10px] size-0.5"];

/**
 * The light and dark mode switch in the nav bar: a small pill with a knob. In light mode the knob is a sun on
 * the left; in dark mode it slides to the right and becomes a crescent moon, and three stars come out.
 * The new colors spread out from the knob (src/utils/theme.ts). To a screen reader it is a switch named "Dark mode".
 * `className` lets SiteNav.tsx show one copy on wide screens and another beside the Menu button on phones.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const knob = useRef<HTMLSpanElement>(null);
  const mask = useId(); // the two copies in the nav bar each need their own name for the moon's cut-out

  /** Changes to the other mode. The knob's center is where the new colors start spreading from. */
  function flip() {
    const box = knob.current?.getBoundingClientRect();
    setTheme(getTheme() === "dark" ? "light" : "dark", box && { x: box.left + box.width / 2, y: box.top + box.height / 2 });
  }

  return (
    // data-theme-switch: src/index.css stops every other transition while the colors change, but not this switch's
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Dark mode"
      data-theme-switch
      onClick={flip}
      className={`group relative h-[43px] w-[76px] flex-none rounded-pill border-[1.5px] border-ink text-ink transition-[background-color,color,scale] duration-200 hover:bg-ink hover:text-on-ink active:scale-[.94] ${className}`}
    >
      {/* the stars: hidden and small in light mode */}
      <span aria-hidden="true" className={`absolute inset-0 origin-[24px_20px] scale-[.4] opacity-0 transition-[opacity,scale] group-aria-checked:scale-100 group-aria-checked:opacity-100 ${MOVE}`}>
        {STARS.map((place) => (
          <span key={place} className={`absolute rounded-pill bg-current ${place}`} />
        ))}
      </span>
      <span ref={knob} aria-hidden="true" className={`absolute left-[6px] top-1/2 size-7 -translate-y-1/2 transition-[translate] group-aria-checked:translate-x-[33px] ${MOVE}`}>
        <svg viewBox="0 0 24 24" className="block size-full overflow-visible">
          {/* the moon is the sun's disc, grown, with a bite taken out by a circle that slides in */}
          <mask id={mask}>
            <rect width="24" height="24" fill="#fff" />
            <circle cx="17" cy="8" r="7" fill="#000" className={`-translate-y-3 translate-x-3 transition-[translate] group-aria-checked:translate-x-0 group-aria-checked:translate-y-0 ${MOVE}`} />
          </mask>
          <circle cx="12" cy="12" r="5" mask={`url(#${mask})`} className={`origin-center fill-current transition-[scale] [transform-box:fill-box] group-aria-checked:scale-[1.7] ${MOVE}`} />
          {/* the sun's rays: they turn a little when pointed at, and shrink away in dark mode */}
          <path
            d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800"
            className={`origin-center fill-none stroke-current stroke-2 transition-[scale,rotate,opacity] [stroke-linecap:round] [transform-box:fill-box] group-hover:rotate-45 group-aria-checked:rotate-90 group-aria-checked:scale-[.3] group-aria-checked:opacity-0 ${MOVE}`}
          />
        </svg>
      </span>
    </button>
  );
}
