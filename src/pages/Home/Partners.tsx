import { BAND, BUTTON, CONTAINER, SECTION_SPACE } from "../../components/ui";
import { PARTNERS } from "../../data/home";
import { CONTACT_EMAIL } from "../../data/links";
import { fallbackTo } from "../../utils/images";
import SectionHeader from "./SectionHeader";

// One cell of the sheet. Neighbouring cells share their lines (each is pulled 1px over the one before it).
// Pointing at a cell enlarges the logo a little and folds a small turquoise corner in at the top right.
const CELL =
  "group relative -ml-px -mt-px flex h-[112px] items-center justify-center border border-line px-[13%] py-7 sm:h-[150px] xl:h-[176px] " +
  "transition-[background-color] duration-200 hover:bg-soft active:bg-soft " +
  "after:absolute after:right-0 after:top-0 after:size-6 after:origin-top-right after:scale-0 after:bg-turquoise after:[clip-path:polygon(0_0,100%_0,100%_100%)] " +
  "after:transition-transform after:duration-200 hover:after:scale-100 focus-visible:after:scale-100 motion-reduce:after:transition-none";

/**
 * The logos of TESC's partner companies on one ruled sheet, on a white band. Each cell links to the
 * company's website. A row that is not full is centered. The list comes from src/data/partners.ts.
 */
export default function Partners() {
  return (
    <section aria-labelledby="partners-heading" className={`${BAND.white} border-b-0`}>
      <div className={`${CONTAINER} ${SECTION_SPACE}`}>
        <SectionHeader id="partners-heading" title="Our Partners">
          <a className={BUTTON.line} href={`mailto:${CONTACT_EMAIL}`}>
            Contact TESC
          </a>
        </SectionHeader>
        <ul className="flex flex-wrap justify-center pl-px pt-px">
          {PARTNERS.map((partner) => (
            <li key={partner.name} className="w-1/2 sm:w-1/3 lg:w-1/4 xl:w-1/5">
              <a href={partner.website} aria-label={`${partner.name} website`} className={CELL}>
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  onError={fallbackTo(partner.originalLogo)}
                  // Most logos have dark letters, which cannot be read on a dark cell, so dark mode flips them
                  // to light. The ones marked keepInDark are bright already and stay as they are.
                  className={`h-full w-full object-contain transition-[scale] duration-200 group-hover:scale-[1.06] motion-reduce:transition-none ${
                    partner.keepInDark ? "" : "dark:[filter:invert(1)_hue-rotate(180deg)]"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
