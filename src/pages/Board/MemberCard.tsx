import Icon from "../../components/Icon";
import { fallbackTo, MEMBER_PLACEHOLDER, smallMemberPhoto } from "../../utils/images";

/** The round icon links under a member (email, LinkedIn). They are the only part of the card that reacts to the pointer. */
const ICON_LINK =
  "grid size-[42px] place-items-center rounded-pill border-[1.5px] border-hair text-ink " +
  "transition-[background-color,border-color,color,scale] duration-200 " +
  "hover:border-ink hover:bg-ink hover:text-on-ink active:scale-[.92]";

// The tilt of a photo, by the card's place in its list: four small angles, used in turn.
const TILTS = ["-rotate-[1.6deg]", "rotate-[1.2deg]", "-rotate-[0.8deg]", "rotate-[1.8deg]"];

// From 1024px up a card has a fixed width, so cards line up across teams and a small team can share a row
// with the next one (see BoardList.tsx). Seven cards fit on a row: each is one seventh of the page's content
// width, never more than 165px. A large card (presidents and vice presidents) is one fifth, never more than 240px.
// Narrower screens use a grid.
const CARD_WIDTH = "lg:w-[min(165px,calc((100vw-264px)/7))]";
const LARGE_CARD_WIDTH = "lg:w-[min(240px,calc((100vw-220px)/5))]";

/** "Hieu Nguyen" gives "HN". */
function initialsOf(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);
}

/** An envelope, for the email link. */
function MailIcon() {
  return (
    <svg className="size-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

/**
 * One board member: a framed photo, then their name, role, and icon links for email and LinkedIn when they have them.
 * `row` is one member from src/data/members.ts: [name, role, major, image, linkedIn?, email?, imagePosition?, imageFit?].
 * The major is in the data but is not shown.
 * `index` is the card's place in its list, which picks the photo's tilt. `large` is the wider card.
 */
export default function MemberCard({ row, index = 0, large = false }: { row: string[]; index?: number; large?: boolean }) {
  const [name, role, , image, linkedIn, email, position, fit] = row;
  const hasPhoto = Boolean(image) && !image.includes(MEMBER_PLACEHOLDER);

  return (
    <li className={`group flex min-w-0 flex-col items-start ${large ? LARGE_CARD_WIDTH : CARD_WIDTH}`}>
      {/* the photo is in a white frame and slightly tilted, like a print; it straightens when the card is pointed at */}
      <div
        className={`aspect-[4/5] w-full overflow-hidden rounded-lg border-[5px] border-paper bg-skel transition-[rotate] duration-300 ease-out-soft group-hover:rotate-0 motion-reduce:transition-none ${TILTS[index % TILTS.length]}`}
      >
        {hasPhoto ? (
          <img
            className="size-full"
            src={smallMemberPhoto(image)}
            onError={fallbackTo(image)}
            alt=""
            width={480}
            height={600}
            loading={large ? "eager" : "lazy"}
            decoding="async"
            {...(large && index < 2 ? { fetchpriority: "high" } : {})}
            // which part of the photo to keep comes from the member's row in the data file
            style={{ objectPosition: position || "center", objectFit: fit === "contain" ? "contain" : "cover" }}
          />
        ) : (
          <span className="grid size-full place-items-center bg-soft font-display text-[clamp(40px,4vw,56px)] font-bold tracking-wider text-ink" aria-hidden="true">
            {initialsOf(name)}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-[18px] font-bold leading-tight text-text sm:text-[19px]">{name}</h3>
      <p className="mt-1 text-[14px] font-bold text-ink sm:text-[15px]">{role}</p>
      {(email || linkedIn) && (
        <div className="mt-3 flex gap-2">
          {email && (
            <a className={ICON_LINK} href={`mailto:${email}`} aria-label={`Email ${name}`} title={email}>
              <MailIcon />
            </a>
          )}
          {linkedIn && (
            <a className={ICON_LINK} href={linkedIn} target="_blank" rel="noreferrer" aria-label={`${name} on LinkedIn`}>
              <Icon name="linkedin" className="size-[17px]" />
            </a>
          )}
        </div>
      )}
    </li>
  );
}
