// Lists used only by the homepage, kept separate from src/data/content.ts so the homepage does not
// download the Organizations page's 2025 club write-ups.
import { MEMBER_PLACEHOLDER } from "../utils/images";
import { COMMITTEES, LEADERSHIP, type BoardMember } from "./members";
import { ORGANIZATIONS } from "./organizations";
import { featuredRank, fileBase, HOME_ASSETS, toOrgTile } from "./orgLogos";
import { partners } from "./partners";

/* ---------- homepage photos ---------- */

// The first one is preloaded in index.html (both sizes): if the first name changes, change that
// preload in index.html too. To add a photo, also make its 800px copy:
//   magick NAME.webp -resize 800x -quality 72 NAME-800.webp

const PHOTO_NAMES = ["photo-slideshow_5", "photo-slideshow_1", "photo-events-page-image", "photo-slideshow_7"];
/** The hero photos, 1400px wide. */
export const PHOTOS = PHOTO_NAMES.map((name) => `${HOME_ASSETS}/montage/${name}.webp`);
/** The same photos 800px wide, for phones (less than half the download). */
export const PHOTOS_SMALL = PHOTO_NAMES.map((name) => `${HOME_ASSETS}/montage/${name}-800.webp`);

/* ---------- homepage member organization sample ---------- */

/** First 15 organizations (featured first) for the homepage grid. */
export const HOME_ORGS = [...ORGANIZATIONS]
  .sort((a, b) => featuredRank(a.acronym) - featuredRank(b.acronym))
  .slice(0, 15)
  .map(toOrgTile);

/* ---------- partners ---------- */

// Dark mode flips a partner's logo from dark-on-light to light-on-dark, because most logos have
// black or dark letters. The logos listed here are bright already and have white letters inside a colored
// shape, so they are left as they are. A new partner's logo is flipped unless its name is added here.
const BRIGHT_LOGOS = new Set(["F5", "Veeva Systems", "Epic", "Salesforce"]);

export const PARTNERS = partners.map((s) => ({
  name: s.alt,
  keepInDark: BRIGHT_LOGOS.has(s.alt),
  website: s.website,
  // Keep vector SVGs as SVGs (smaller and sharper at every screen size); raster PNGs use their WebP copy.
  logo: s.logo.endsWith(".svg") ? s.logo : `${HOME_ASSETS}/sponsors/sp-${fileBase(s.logo)}.webp`,
  originalLogo: s.logo,
}));

/* ---------- the fan of board portraits on the homepage (src/pages/Home/BoardFan.tsx) ---------- */

// The tilt of each portrait in the fan, in degrees, left to right. The number of angles is the number of portraits.
const FAN_ANGLES = [-14, -11, -8, -5, -2, 2, 5, 8, 11, 14];
// Order of committee leads in the right half of the fan; any added committee leads follow after.
const FAN_LEAD_ORDER = ["Finance", "Council", "Tech", "Design", "Social", "ProDev", "Sponsorship"];

const committeeLeads: BoardMember[] = [
  ...FAN_LEAD_ORDER.map((name) => COMMITTEES.find((c) => c.name === name)?.lead),
  ...COMMITTEES.filter((c) => !FAN_LEAD_ORDER.includes(c.name)).map((c) => c.lead),
].filter((member): member is BoardMember => Boolean(member));

/** The first ten board members who have a photo (presidents and vice presidents, then committee leads), with their tilt. */
export const BOARD_FAN = [...LEADERSHIP, ...committeeLeads]
  // someone can hold two roles and appear in both leadership and a committee: keep their first entry only
  .filter((member, i, list) => list.findIndex((other) => other.name === member.name) === i)
  .filter((member) => Boolean(member.image) && !member.image.includes(MEMBER_PLACEHOLDER))
  .slice(0, FAN_ANGLES.length)
  .map((member, i) => ({
    name: member.name,
    image: member.image,
    position: member.imagePosition || "center",
    angle: FAN_ANGLES[i],
  }));
