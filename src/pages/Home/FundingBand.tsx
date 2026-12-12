import { Link } from "react-router-dom";
import Icon from "../../components/Icon";
import RichText from "../../components/RichText";
import { BAND, CONTAINER, HOME_HEADING, SECTION_SPACE } from "../../components/ui";
import { FUNDS, FUNDS_NOTE } from "../../data/funds";

/**
 * The two funds on the homepage, on a navy band: the heading and what both funds share on the left, and
 * on the right each fund's name as a large link to its part of the Funding page, with one sentence under it.
 * The text is in src/data/funds.ts.
 */
export default function FundingBand() {
  return (
    <section aria-labelledby="funding-heading" className={BAND.navy}>
      <div className={`${CONTAINER} ${SECTION_SPACE} grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
        <div>
          <h2 id="funding-heading" className={HOME_HEADING}>
            Funding
          </h2>
          <p className="mt-5 max-w-[32ch] text-[clamp(17px,1.35vw,20px)] leading-relaxed text-white/85">{FUNDS_NOTE}</p>
        </div>
        {/* lg:pt-3 puts the first fund's name on the line of the heading beside it */}
        <ul className="space-y-10 lg:space-y-12 lg:pt-3">
          {FUNDS.map((fund) => (
            <li key={fund.name}>
              <h3>
                <Link
                  to={fund.to}
                  className="group inline-flex items-center gap-3 font-display text-[clamp(26px,3.2vw,46px)] font-bold leading-[1.1] underline decoration-turquoise decoration-[3px] underline-offset-[7px] transition-colors duration-200 hover:text-turquoise active:text-turquoise"
                >
                  {fund.name}
                  <Icon name="arrow" className="size-[.7em] shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                </Link>
              </h3>
              <p className="mt-4 max-w-[50ch] text-[clamp(17px,1.35vw,20px)] leading-relaxed text-white/85 [&_strong]:text-white">
                <RichText text={fund.about} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
