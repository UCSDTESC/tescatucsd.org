import { Link } from "react-router-dom";
import OrgLogo from "../../components/OrgLogo";
import { CONTAINER, SECTION_SPACE } from "../../components/ui";
import { ORGS } from "../../data/content";
import { orgPath } from "../../utils/orgs";
import SectionHeader from "./SectionHeader";

/**
 * How many logos the homepage shows (the first ones of the list, which starts with the featured organizations).
 * With the "See all" tile they make 16 tiles: two full rows of eight, or four full rows of four on phones.
 */
const LOGOS_SHOWN = 15;

const TILE = "h-20 sm:h-24 lg:h-[104px]";

/**
 * A sample of the member organizations on the homepage: logos only. Each logo opens that organization on
 * the Member Organizations page; the last tile opens the whole list.
 */
export default function OrgPreview() {
  return (
    <section aria-labelledby="orgs-heading" className="border-t border-line">
      <div className={`${CONTAINER} ${SECTION_SPACE}`}>
        {/* no button beside this heading: the last tile of the grid is the link to the whole list */}
        <SectionHeader id="orgs-heading" title="Member Organizations" />
        <ul className="grid grid-cols-4 gap-2.5 sm:gap-3 lg:grid-cols-8">
          {ORGS.slice(0, LOGOS_SHOWN).map((org) => (
            <li key={org.acronym} className={TILE}>
              <Link to={orgPath(org.acronym)} className="group block size-full rounded-md" aria-label={`${org.acronym}, ${org.name}`} title={org.name}>
                <OrgLogo org={org} />
              </Link>
            </li>
          ))}
          <li className={TILE}>
            <Link
              to="/council-members"
              aria-label="See all 50+ organizations"
              className="flex size-full flex-col items-center justify-center gap-1 rounded-md border-[1.5px] border-ink px-1 text-center text-ink transition-[background-color,color,scale] duration-200 hover:bg-ink hover:text-on-ink active:scale-[.98]"
            >
              <span className="font-display text-[clamp(15px,1.6vw,24px)] font-bold leading-none">See all</span>
              <span className="text-[clamp(11px,.9vw,13px)] leading-tight">50+ organizations</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
