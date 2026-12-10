// Full Member Organizations list with department categories and 2025 results, built from the plain data
// files in this folder so each fact is edited in one place.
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
import { WINS_2025 } from "./accomplishments";
import { featuredRank, toOrgTile, type LogoLook } from "./orgLogos";

export type { LogoLook };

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

export const ORGS = allCouncilMembers
  .map((o) => ({
    ...toOrgTile(o),
    website: o.Links.find((l) => !l.includes("instagram")),
    instagram: o.Links.find((l) => l.includes("instagram")),
    categories: CATEGORY_LISTS.filter(([, list]) => list.some((m) => m.OrgAcronym === o.OrgAcronym)).map(([name]) => name),
    // what the organization achieved in 2025, if it sent TESC a write-up (accomplishments.ts)
    results: WINS_2025.find((wins) => wins.org === o.OrgAcronym),
  }))
  .sort((a, b) => featuredRank(a.acronym) - featuredRank(b.acronym));

/** One member organization, as the Organizations page uses it. */
export type Org = (typeof ORGS)[number];

/** How many organizations are in a category (shown on the filter chips). */
export function countInCategory(category: string) {
  return ORGS.filter((o) => o.categories.includes(category)).length;
}
