// Shared logo styling and ordering for member organizations, used by both the homepage preview
// (src/data/home.ts) and the full Member Organizations page (src/data/content.ts).
import type { CouncilMember } from "./organizations";

/** The site's optimized images live in public/home. */
export const HOME_ASSETS = "/home";

/** "/logos/kla-logo.png" gives "kla-logo". */
export function fileBase(path: string) {
  return path.split("/").pop()!.replace(/\.\w+$/, "");
}

/** These organizations come first, in this order. */
const FEATURED = ["ACM", "IEEE", "SWE", "AIAA", "BMES", "Triton Racing", "Yonder Deep", "RPL", "NSBE", "SHPE", "TSE", "Triton AI"];
/** White logos that need a dark backdrop. */
const DARK_LOGOS = ["Triton Racing", "SAE"];

/**
 * How one org's logo is cut for its tile (src/components/OrgLogo.tsx).
 * Every field is optional; an org that is not listed gets a square white tile with the whole logo inside it.
 *   a      the tile's width divided by its height (1 = square, 2 = twice as wide as tall), to fit a wide logo
 *   round  a round tile, for a logo that is a circle
 *   bleed  the logo goes right up to the tile's edge, with no white margin around it
 *   cover  the logo fills the tile and what does not fit is cut off (without it the whole logo is shown)
 *   pos    with cover: which part of the logo to keep, for example "left" or "left top". A zoom also grows
 *          from that side
 *   bg     the tile's color, for a logo file that is a filled picture: the picture's own background color
 *   zoom   how much to enlarge the logo inside the tile (1 = not at all)
 */
export type LogoLook = { a?: number; round?: boolean; bleed?: boolean; cover?: boolean; pos?: string; bg?: string; zoom?: number };

function filled(bg: string, more: LogoLook = {}): LogoLook {
  return { bleed: true, cover: true, bg, ...more };
}

const LOGO_LOOKS: Record<string, LogoLook> = {
  // wide logos get a wide tile
  SWE: { a: 1.7 },
  AIAA: { a: 1.85 },
  "Triton Racing": { a: 2.6 },
  SAE: { a: 2.6 },
  RPL: { a: 1.9 },
  CSFE: { a: 2.6 },
  DS3: { a: 2.1 },
  EWH: { a: 2.2 },
  HKN: { a: 1.35 },
  HPS: { a: 2 },
  SASE: { a: 2.6 },
  TNT: { a: 1.2 },
  TR: { a: 1.8 },
  TSC: { a: 1.85 },
  TUAS: { a: 2.3 },
  VFS: { a: 1.6 },
  KK6UC: { a: 1.1 },
  CES: { a: 2.6, bg: "#EBEFF0" },
  // very wide logos: only the left part, with the symbol and the name, is shown
  SHPE: { a: 2.87, cover: true, pos: "left" },
  ISPE: { a: 3, cover: true, pos: "left top", zoom: 1.5 },
  // tall logos get a narrow tile
  "ECE USC": { a: 0.85 },
  TBP: { a: 0.85 },
  oSTEM: { a: 0.8 },
  // round logos get a round tile
  EnV: { round: true, bleed: true },
  GMBE: { round: true, bleed: true },
  NETS: { round: true, bleed: true },
  SCSE: { round: true, bleed: true },
  "Triton Droids": filled("#000", { round: true, zoom: 1.06 }),
  // filled pictures cover the whole tile
  TSE: filled("#0F2A35"),
  "Triton AI": filled("#10283F", { zoom: 1.4 }),
  AIChE: filled("#328FCD", { zoom: 1.05 }),
  CSES: filled("#081228", { a: 1.85 }),
  SFIC: filled("#031433", { a: 1.08 }),
  SEDS: filled("#11213E", { a: 1.5 }),
  Triangle: filled("#000"),
  RBSB: filled("#016A94", { a: 1.15 }),
  WIC: filled("#4D4B7E", { a: 0.88 }),
  // a logo file with empty space around the logo
  "Triton BAJA": { zoom: 1.2 },
};

export function featuredRank(acronym: string) {
  const i = FEATURED.indexOf(acronym);
  return i < 0 ? 99 : i;
}

/** Minimal organization fields needed to draw a logo tile (OrgLogo.tsx). */
export type OrgTileData = {
  name: string;
  acronym: string;
  logo: string;
  originalLogo: string;
  darkLogo: boolean;
  look: LogoLook;
};

export function toOrgTile(o: CouncilMember): OrgTileData {
  return {
    name: o.Name,
    acronym: o.OrgAcronym,
    logo: `${HOME_ASSETS}/logos-clean/${fileBase(o.Image)}.webp`,
    originalLogo: `/council-member-logos/${o.Image}`,
    darkLogo: DARK_LOGOS.includes(o.OrgAcronym),
    look: LOGO_LOOKS[o.OrgAcronym] ?? {},
  };
}
