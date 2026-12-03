// Every link in the nav bar, the phone menu and the footer, in one place.
// `to` is a page of this site; `href` is another website.

export type SiteLink = { label: string; to?: string; href?: string };

/**
 * The nav bar on wide screens, and the first (big) links of the phone menu.
 * Each one scrolls to a section of the homepage (`section` is its id); from another page it opens the homepage there.
 * `page` is the full page for the same topic: the link is marked "You are here" on it, and the homepage section links to it.
 */
export type NavLink = { label: string; section?: string; page?: string; href?: string };
// in the order the sections come down the homepage
export const MAIN_LINKS: NavLink[] = [
  { label: "About", section: "mission", page: "/about-us" },
  { label: "Events", section: "events", page: "/events" },
  { label: "Organizations", section: "orgs", page: "/council-members" },
  { label: "Accomplishments", section: "wins", page: "/accomplishments" },
  { label: "Funding", section: "funding", page: "/funding" },
];

/** The TESC portal (event sign-ups and more): a button at the right of the nav bar, not a section link. */
export const PORTAL_URL = "https://portal.tescatucsd.org";

/** Which nav link is marked while each homepage section is in the middle of the screen. */
export const SECTION_OWNER: Record<string, string> = {
  mission: "mission",
  events: "events",
  archive: "events",
  orgs: "orgs",
  wins: "wins",
  funding: "funding",
};

/** Smaller links under the main ones in the phone menu (the old nav bar had these too). */
export const MORE_LINKS: SiteLink[] = [
  { label: "Join TESC", href: "https://tesc.typeform.com/to/hlC07HII" },
  { label: "DECAF", href: "https://decafatucsd.com/" },
  { label: "Engineers on the Green", href: "https://eotgatucsd.com/" },
];

/** The footer's two link columns: the sections of this site, then everything that opens somewhere else. */
export const FOOTER_COLUMNS: { title: string; links: SiteLink[] }[] = [
  {
    title: "On this site",
    links: [
      { label: "About us", to: "/about-us" },
      { label: "Events", to: "/events" },
      { label: "Organizations", to: "/council-members" },
      { label: "Accomplishments", to: "/accomplishments" },
      { label: "Funding", to: "/funding" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "TESC portal", href: PORTAL_URL },
      { label: "Join TESC", href: "https://tesc.typeform.com/to/hlC07HII" },
      { label: "DECAF", href: "https://decafatucsd.com/" },
      { label: "Engineers on the Green", href: "https://eotgatucsd.com/" },
    ],
  },
];
