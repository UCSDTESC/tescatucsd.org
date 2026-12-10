// Every link in the nav bar, the phone menu and the footer, in one place.
// `to` is a page of this site; `href` is another website.

export type SiteLink = { label: string; to?: string; href?: string };

/** The nav bar on wide screens, and the first (big) links of the phone menu. Each one is a page of this site. */
export const MAIN_LINKS: SiteLink[] = [
  { label: "Board", to: "/about-us" },
  { label: "Events", to: "/events" },
  { label: "Organizations", to: "/council-members" },
  { label: "Funding", to: "/funding" },
];

/** The council's email address, shown in the footer and behind "Contact TESC". */
export const CONTACT_EMAIL = "contact@tescatucsd.org";

/** The TESC portal (event sign-ups and more): a button at the right of the nav bar. */
export const PORTAL_URL = "https://portal.tescatucsd.org";

/** The Discord invite. /discord on this site sends the visitor here. */
export const DISCORD_URL = "https://discord.gg/pgEEa8GJYV";

/** The form for joining a TESC committee. */
export const JOIN_URL = "https://tesc.typeform.com/to/hlC07HII";

/** Smaller links under the main ones in the phone menu. */
export const MORE_LINKS: SiteLink[] = [
  { label: "Join TESC", href: JOIN_URL },
  { label: "DECAF", href: "https://decafatucsd.com/" },
  { label: "Engineers on the Green", href: "https://eotgatucsd.com/" },
];

/** The footer's two link columns: the pages of this site, then everything that opens somewhere else. */
export const FOOTER_COLUMNS: { title: string; links: SiteLink[] }[] = [
  {
    title: "On this site",
    links: [
      { label: "Board", to: "/about-us" },
      { label: "Events", to: "/events" },
      { label: "Organizations", to: "/council-members" },
      { label: "Funding", to: "/funding" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "TESC portal", href: PORTAL_URL },
      { label: "Join TESC", href: JOIN_URL },
      { label: "DECAF", href: "https://decafatucsd.com/" },
      { label: "Engineers on the Green", href: "https://eotgatucsd.com/" },
    ],
  },
];
