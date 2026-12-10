import type { Org } from "../data/content";

/** A logo at least this many times wider than it is tall gets a tile two columns wide. */
const WIDE_FROM = 1.7;

/** How many columns of the logo grid an organization's tile takes: 2 for a wide logo, otherwise 1. */
export function columnsFor(org: Org) {
  return !org.look.round && (org.look.a ?? 1) >= WIDE_FROM ? 2 : 1;
}

/** The part of the address that names the organization whose panel is open: /council-members?org=IEEE */
export const ORG_PARAM = "org";

/** The address of the Member Organizations page with one organization's panel open. */
export function orgPath(acronym: string) {
  return `/council-members?${new URLSearchParams({ [ORG_PARAM]: acronym })}`;
}
