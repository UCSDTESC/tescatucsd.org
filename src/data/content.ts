// Full Member Organizations list with department categories and 2025 results, built from the plain data
// files in this folder so each fact is edited in one place.
import { WINS_2025 } from "./accomplishments";
import { ORG_CATEGORIES, ORGANIZATIONS, type OrgCategory } from "./organizations";
import { featuredRank, toOrgTile, type LogoLook } from "./orgLogos";

export { ORG_CATEGORIES, type LogoLook, type OrgCategory };

const winsByOrg = new Map(WINS_2025.map((wins) => [wins.org, wins]));

export const ORGS = ORGANIZATIONS.map((org) => ({
  ...toOrgTile(org),
  website: org.website,
  instagram: org.instagram,
  categories: org.categories,
  // what the organization achieved in 2025, if it sent TESC a write-up (accomplishments.ts)
  results: winsByOrg.get(org.acronym),
})).sort((a, b) => featuredRank(a.acronym) - featuredRank(b.acronym));

/** One member organization, as the Organizations page uses it. */
export type Org = (typeof ORGS)[number];

/** How many organizations are in a category (shown on the filter chips). */
export function countInCategory(category: OrgCategory) {
  return ORGS.filter((org) => org.categories.includes(category)).length;
}
