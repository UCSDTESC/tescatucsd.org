import { Link } from "react-router-dom";
import Icon from "../../components/Icon";
import { BAND, HOME_HEADING } from "../../components/ui";
import { BOARD_FAN } from "../../data/home";
import { fallbackTo, smallMemberPhoto } from "../../utils/images";

/**
 * The dark blue "TESC Board" panel on the homepage. Ten board portraits are fanned out over its top edge,
 * like a hand of cards. The whole panel is one link to the Board page, which lists everyone.
 * The portraits do not move by themselves; they lift slightly when the panel is pointed at.
 * On phones only the first six portraits are shown, so they stay large enough to see.
 */
export default function BoardFan() {
  return (
    <Link
      to="/about-us"
      aria-label="TESC Board: see every board member"
      className={`group relative mt-[clamp(84px,11vw,150px)] block rounded-lg px-6 pb-8 pt-[clamp(70px,9vw,120px)] sm:px-10 sm:pb-10 lg:px-14 lg:pb-12 ${BAND.navy}`}
    >
      {/* the fan: it sits half above the panel's top edge */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 flex -translate-y-[58%] justify-center px-4">
        {BOARD_FAN.map((member, i) => (
          <span
            key={member.name}
            // each portrait's tilt comes from the data; the further from the middle, the lower it sits
            style={{ rotate: `${member.angle}deg`, translate: `0 ${Math.abs(member.angle) * 1.6}px` }}
            className={`-mx-2 w-[17%] max-w-[150px] shrink-0 sm:-mx-3 sm:w-[11.5%] lg:-mx-4 ${i >= 6 ? "hidden sm:block" : ""}`}
          >
            <img
              src={smallMemberPhoto(member.image)}
              onError={fallbackTo(member.image)}
              alt=""
              width={480}
              height={600}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: member.position }}
              className="block aspect-[4/5] w-full rounded-md border-[3px] border-paper bg-skel object-cover transition-[translate] duration-300 ease-out-soft group-hover:-translate-y-2 group-focus-visible:-translate-y-2 motion-reduce:transition-none sm:border-[5px]"
            />
          </span>
        ))}
      </span>

      <span className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <span className={`block ${HOME_HEADING}`}>TESC Board</span>
        {/* it looks like a button so the panel reads as clickable without pointing at it */}
        <span className="inline-flex items-center gap-3 rounded-pill border-[1.5px] border-white bg-white px-6 py-3 text-[16px] font-bold leading-none text-navy transition-[background-color,border-color] duration-200 group-hover:border-turquoise group-hover:bg-turquoise">
          See the board
          <Icon name="arrow" className="size-[18px] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
        </span>
      </span>
    </Link>
  );
}
