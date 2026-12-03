import { useId, useRef } from "react";
import { getTheme, setTheme, useTheme } from "./theme";

/**
 * The light and dark mode switch in the nav bar: a small pill with a knob. In light mode the knob is a sun on
 * the left; in dark mode it slides to the right and becomes a crescent moon, and two stars come out.
 * The new colors spread out from the knob (theme.ts). To a screen reader it is a switch named "Dark mode".
 * Its styles are `.tt` in site.css. `className` lets SiteNav.tsx place a second copy for phones.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const knob = useRef<HTMLSpanElement>(null);
  const mask = useId(); // the two copies in the nav bar each need their own name for the moon's cut-out

  const flip = () => {
    const box = knob.current?.getBoundingClientRect();
    setTheme(getTheme() === "dark" ? "light" : "dark", box && { x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };

  return (
    <button className={`tt ${className}`} type="button" role="switch" aria-checked={theme === "dark"} aria-label="Dark mode" onClick={flip}>
      <span className="tt-stars" aria-hidden="true" />
      <span className="tt-knob" ref={knob} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          {/* the moon is the sun's disc, grown, with a bite taken out by a circle that slides in */}
          <mask id={mask}>
            <rect width="24" height="24" fill="#fff" />
            <circle className="tt-bite" cx="17" cy="8" r="7" fill="#000" />
          </mask>
          <circle className="tt-disc" cx="12" cy="12" r="5" mask={`url(#${mask})`} />
          <path className="tt-rays" d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800" />
        </svg>
      </span>
    </button>
  );
}
