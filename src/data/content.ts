// Lists the pages show, built from the plain data files in this folder (organizations.ts, members.ts,
// partners.ts), so each fact is edited in one place.
import {
  allCouncilMembers,
  bioengineeringOrgs,
  chemicalNanoOrgs,
  structuralOrgs,
  computerOrgs,
  electricalOrgs,
  mechanicalOrgs,
  roboticsOrgs,
  generalMiscOrgs,
} from "./organizations";
import { MEMBER_PLACEHOLDER } from "../utils/images";
import { WINS_2025 } from "./accomplishments";
import { committeeLeadsData, pvpData } from "./members";
import { partners } from "./partners";

/** The site's images live in public/home (small WebP copies). */
const HOME = "/home";

/** "/logos/kla-logo.png" gives "kla-logo". */
function fileBase(path: string) {
  return path.split("/").pop()!.replace(/\.\w+$/, "");
}

/* ---------- member organizations ---------- */

export const ORG_CATEGORIES = [
  "All",
  "Bioengineering",
  "Chemical/Nano",
  "Structural",
  "Computer",
  "Electrical",
  "Mechanical",
  "Robotics",
  "Interdisciplinary/General",
];

// the same department lists the Council Members page filters by
const CATEGORY_LISTS: [string, { OrgAcronym: string }[]][] = [
  ["Bioengineering", bioengineeringOrgs],
  ["Chemical/Nano", chemicalNanoOrgs],
  ["Structural", structuralOrgs],
  ["Computer", computerOrgs],
  ["Electrical", electricalOrgs],
  ["Mechanical", mechanicalOrgs],
  ["Robotics", roboticsOrgs],
  ["Interdisciplinary/General", generalMiscOrgs],
];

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

function featuredRank(acronym: string) {
  const i = FEATURED.indexOf(acronym);
  return i < 0 ? 99 : i;
}

export const ORGS = allCouncilMembers
  .map((o) => ({
    name: o.Name,
    acronym: o.OrgAcronym,
    website: o.Links.find((l) => !l.includes("instagram")),
    instagram: o.Links.find((l) => l.includes("instagram")),
    logo: `${HOME}/logos-clean/${fileBase(o.Image)}.webp`,
    originalLogo: `/council-member-logos/${o.Image}`,
    darkLogo: DARK_LOGOS.includes(o.OrgAcronym),
    look: LOGO_LOOKS[o.OrgAcronym] ?? {},
    categories: CATEGORY_LISTS.filter(([, list]) => list.some((m) => m.OrgAcronym === o.OrgAcronym)).map(([name]) => name),
    // what the organization achieved in 2025, if it sent TESC a write-up (accomplishments.ts)
    results: WINS_2025.find((wins) => wins.org === o.OrgAcronym),
  }))
  .sort((a, b) => featuredRank(a.acronym) - featuredRank(b.acronym));

/** One member organization, as the pages use it. */
export type Org = (typeof ORGS)[number];

/** How many organizations are in a category (shown on the filter chips). */
export function countInCategory(category: string) {
  return ORGS.filter((o) => o.categories.includes(category)).length;
}

/* ---------- homepage photos ---------- */

// The first one is preloaded in index.html (both sizes): if the first name changes, change those two
// <link rel="preload"> lines too. To add a photo, also make its 800px copy:
//   magick NAME.webp -resize 800x -quality 72 NAME-800.webp

const PHOTO_NAMES = ["photo-slideshow_5", "photo-slideshow_1", "photo-events-page-image", "photo-slideshow_7"];
/** The hero photos, 1400px wide. */
export const PHOTOS = PHOTO_NAMES.map((name) => `${HOME}/montage/${name}.webp`);
/** The same photos 800px wide, for phones (less than half the download). */
export const PHOTOS_SMALL = PHOTO_NAMES.map((name) => `${HOME}/montage/${name}-800.webp`);

/* ---------- partners ---------- */

// Dark mode flips a partner's logo from dark-on-light to light-on-dark, because most logos have
// black or dark letters. The logos listed here are bright already and have white letters inside a colored
// shape, so they are left as they are. A new partner's logo is flipped unless its name is added here.
const BRIGHT_LOGOS = new Set(["F5", "Veeva Systems", "Epic", "Salesforce"]);

export const PARTNERS = partners.map((s) => ({
  name: s.alt,
  keepInDark: BRIGHT_LOGOS.has(s.alt),
  website: s.website,
  logo: `${HOME}/sponsors/sp-${fileBase(s.logo)}.webp`,
  originalLogo: s.logo,
}));

/* ---------- the fan of board portraits on the homepage (src/pages/Home/BoardFan.tsx) ---------- */

// The tilt of each portrait in the fan, in degrees, left to right. The number of angles is the number of portraits.
const FAN_ANGLES = [-14, -11, -8, -5, -2, 2, 5, 8, 11, 14];

/** The first ten board members who have a photo (presidents and vice presidents, then committee leads), with their tilt. */
export const BOARD_FAN = [...pvpData, ...committeeLeadsData]
  // someone can hold two roles and be in both lists: keep their first row only
  .filter((row, i, rows) => rows.findIndex((other) => other[0] === row[0]) === i)
  .filter((row) => Boolean(row[3]) && !row[3].includes(MEMBER_PLACEHOLDER))
  .slice(0, FAN_ANGLES.length)
  .map((row, i) => ({ name: row[0], image: row[3], position: row[6] || "center", angle: FAN_ANGLES[i] }));
