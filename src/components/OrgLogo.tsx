import type { OrgTileData } from "../data/orgLogos";
import { fallbackTo } from "../utils/images";

// The face of a tile. It reacts when its parent is pointed at or pressed, so the parent (a link or a button)
// must have the class `group`.
const FACE =
  "block size-full overflow-hidden rounded-md border border-line " +
  "transition-[background-color,border-color,scale] duration-200 group-hover:border-ink group-active:scale-[.98] " +
  // dark mode: the white of the tile is softened so a grid of them does not glare; pointing at a tile lights it up
  "dark:[filter:url(#soft-white)] dark:group-hover:[filter:none]";

/** The tile's color: a filled picture brings its own, a white logo needs navy behind it, every other logo sits on a light plate. */
function backgroundFor(org: OrgTileData) {
  if (org.look.bg) return "";
  return org.darkLogo ? "bg-navy" : "bg-plate group-hover:bg-soft dark:group-hover:bg-white";
}

/** How much empty room to leave around the logo inside its tile. */
function paddingFor(org: OrgTileData) {
  // a filled picture goes to the tile's edge: the tile has the picture's own background color
  if (org.look.bg && org.look.bleed) return "p-0";
  // a round logo already has empty corners
  if (org.look.round) return "p-2";
  return "p-3 sm:p-4";
}

/**
 * How much to enlarge the logo inside its tile. `zoom` (from LOGO_LOOKS in src/data/content.ts) is for a logo
 * file that has empty space around the logo. A logo marked `cover` and `pos` there was cut to its left part
 * on the old site; here the whole logo is shown, so it is not enlarged.
 */
function zoomFor(org: OrgTileData) {
  const { cover, pos, zoom } = org.look;
  return cover && pos ? 1 : (zoom ?? 1);
}

/**
 * One member organization's logo on a tile that fills its parent. Only the logo is drawn, never the name:
 * the name is the image's alt text. The whole logo is always shown, never cut off.
 * Put it inside a link or a button with the class `group` (see FACE above).
 * `decorative` leaves the alt text empty, for a place where the name is written next to the logo.
 * `className` adds classes to the tile, for example a darker border while it is the picked one.
 */
export default function OrgLogo({ org, decorative = false, className = "" }: { org: OrgTileData; decorative?: boolean; className?: string }) {
  return (
    <span
      className={`${FACE} ${backgroundFor(org)} ${paddingFor(org)} ${className}`}
      // a filled picture's own background color comes from the data
      style={org.look.bg ? { backgroundColor: org.look.bg } : undefined}
    >
      <img
        className="size-full object-contain"
        src={org.logo}
        onError={fallbackTo(org.originalLogo)}
        alt={decorative ? "" : org.name}
        loading="lazy"
        decoding="async"
        style={{ scale: zoomFor(org) }}
      />
    </span>
  );
}
