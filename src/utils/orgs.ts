import type { OrgTileData } from "../data/orgLogos";

/** How many columns of the logo grid an organization's tile takes: 2 for a wide logo, otherwise 1. */
export function columnsFor(org: Pick<OrgTileData, "look">) {
  return org.look.wide ? 2 : 1;
}

/** The part of the address that names the organization whose panel is open: /council-members?org=IEEE */
export const ORG_PARAM = "org";

/** The address of the Member Organizations page with one organization's panel open. */
export function orgPath(acronym: string) {
  return `/council-members?${new URLSearchParams({ [ORG_PARAM]: acronym })}`;
}
