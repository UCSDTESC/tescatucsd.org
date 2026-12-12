// Shared logo styling and ordering for member organizations, used by both the homepage preview
// (src/data/home.ts) and the full Member Organizations page (src/data/content.ts).
import type { Organization } from "./organizations";

/** The site's optimized images live in public/home. */
export const HOME_ASSETS = "/home";

/** "/logos/kla-logo.png" gives "kla-logo". */
export function fileBase(path: string) {
  return path.split("/").pop()!.replace(/\.\w+$/, "");
}

/** These organizations come first, in this order. */
const FEATURED = ["ACM", "IEEE", "SWE", "AIAA", "BMES", "Triton Racing", "Yonder Deep", "RPL", "NSBE", "SHPE", "TSE", "Triton AI"];
/** White logos that need a dark backdrop. */
const DARK_LOGOS = new Set(["Triton Racing", "SAE"]);

/**
 * How one organization's logo is framed on its tile (src/components/OrgLogo.tsx).
 * Every field is optional; an unlisted organization gets a 1-column light tile with standard padding.
 *   wide   spans two columns on the Member Organizations page, for wide wordmarks
 *   round  uses tighter padding, for circular badges that already have empty corners
 *   bg     tile background color, for logo images that have their own filled background
 *   bleed  removes tile padding when paired with `bg`, so a filled image reaches the tile edge
 *   zoom   enlarges a logo file that has extra whitespace around the mark (1 = unchanged)
 */
export type LogoLook = { wide?: boolean; round?: boolean; bg?: string; bleed?: boolean; zoom?: number };

function filled(bg: string, more: LogoLook = {}): LogoLook {
  return { bleed: true, bg, ...more };
}

const LOGO_LOOKS: Record<string, LogoLook> = {
  // wide logos get a two-column tile
  SWE: { wide: true },
  AIAA: { wide: true },
  "Triton Racing": { wide: true },
  SAE: { wide: true },
  RPL: { wide: true },
  CSFE: { wide: true },
  DS3: { wide: true },
  EWH: { wide: true },
  HPS: { wide: true },
  SASE: { wide: true },
  TR: { wide: true },
  TSC: { wide: true },
  TUAS: { wide: true },
  SHPE: { wide: true },
  ISPE: { wide: true },
  CES: { wide: true, bg: "#EBEFF0" },
  // round logos get tighter padding
  EnV: { round: true },
  GMBE: { round: true },
  NETS: { round: true },
  SCSE: { round: true },
  "Triton Droids": filled("#000", { round: true, zoom: 1.06 }),
  // filled images cover the whole tile with their own background color
  TSE: filled("#0F2A35"),
  "Triton AI": filled("#10283F", { zoom: 1.4 }),
  AIChE: filled("#328FCD", { zoom: 1.05 }),
  CSES: filled("#081228", { wide: true }),
  SFIC: filled("#031433"),
  SEDS: filled("#11213E"),
  Triangle: filled("#000"),
  RBSB: filled("#016A94"),
  WIC: filled("#4D4B7E"),
  // logo file with extra whitespace around the mark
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

export function toOrgTile(org: Organization): OrgTileData {
  return {
    name: org.name,
    acronym: org.acronym,
    logo: `${HOME_ASSETS}/logos-clean/${fileBase(org.image)}.webp`,
    originalLogo: `/council-member-logos/${org.image}`,
    darkLogo: DARK_LOGOS.has(org.acronym),
    look: LOGO_LOOKS[org.acronym] ?? {},
  };
}
