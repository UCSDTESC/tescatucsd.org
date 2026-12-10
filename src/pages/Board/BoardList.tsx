import { pvpData, committeeLeadsData, social, tech, design, marketing, council, sponsorship, prodev } from "../../data/members";
import JoinPanel from "./JoinPanel";
import MemberCard from "./MemberCard";

/** A member row from src/data/members.ts: [name, role, major, image, linkedIn?, email?, imagePosition?, imageFit?] */
type Row = string[];

/**
 * The committees, in the order they are shown. From 1024px up the teams are laid out like words in a line,
 * seven cards to a row, so this order is chosen to fill the rows: a large team, then small ones beside it.
 * A committee with an empty list still shows its lead.
 */
const COMMITTEES: { name: string; members: Row[] }[] = [
  { name: "Tech", members: tech },
  { name: "Social", members: social },
  { name: "Council", members: council },
  { name: "Finance", members: [] },
  { name: "Sponsorship", members: sponsorship },
  { name: "Design", members: design },
  { name: "ProDev", members: prodev },
  { name: "Marketing", members: marketing },
];

/** A committee's members with its lead first. The lead is found by role ("Tech Lead", "Prodev Lead", ...). */
function withLead(committee: string, members: Row[]) {
  const lead = committeeLeadsData.find((member) => member[1].toLowerCase().startsWith(committee.toLowerCase()));
  // some leads are also written in their committee's own list: they are not shown twice
  const others = members.filter((member) => member[0] !== lead?.[0]);
  return lead ? [lead, ...others] : others;
}

/** The committees that have at least one person, each with its lead first. The board is fixed data, so this is worked out once. */
const GROUPS = COMMITTEES.map((committee) => {
  const rows = withLead(committee.name, committee.members);
  // "Tech committee"; a team of one gets the short title ("Finance"), which fits above a single card
  return { title: rows.length > 1 ? `${committee.name} committee` : committee.name, rows };
}).filter((group) => group.rows.length > 0);

// A team: a dark blue line, the team's name, then its members' cards.
const TEAM = "mt-10 border-t-2 border-ink pt-3 lg:mt-12";
const TEAM_TITLE = "mb-5 whitespace-nowrap text-[clamp(19px,1.5vw,22px)] font-bold leading-tight text-ink";
// Cards are a grid on narrow screens. From 1024px up they stand in one line and have a fixed width (MemberCard.tsx).
const CARDS = "grid grid-cols-2 gap-x-[18px] gap-y-9 sm:grid-cols-[repeat(auto-fill,minmax(170px,1fr))] sm:gap-x-[26px] sm:gap-y-10 lg:flex lg:flex-wrap lg:gap-x-[22px]";

/** "Tech committee" gives "team-tech-committee", used as the id of that team's heading. */
function headingId(title: string) {
  return `team-${title.toLowerCase().replace(/\W+/g, "-")}`;
}

/**
 * Every board member: the presidents and vice presidents on larger cards, then each committee with its
 * lead first, then how to join.
 * From 1024px up the committees are laid out like words in a line: a small committee shares a row with the
 * next one, and the "Joining the Board" panel takes what is left of the last row, so no row is mostly empty.
 */
export default function BoardList() {
  return (
    <div className="lg:flex lg:flex-wrap lg:gap-x-[22px]">
      {/* without the top margin the other teams have: it comes right under the page's title */}
      <section aria-labelledby="team-leadership" className="border-t-2 border-ink pt-3 lg:w-full">
        <h2 id="team-leadership" className={TEAM_TITLE}>
          Presidents and vice presidents
        </h2>
        <ul className={CARDS}>
          {pvpData.map((row, i) => (
            <MemberCard key={row[0]} row={row} index={i} large />
          ))}
        </ul>
      </section>

      {GROUPS.map((group) => (
        <section key={group.title} aria-labelledby={headingId(group.title)} className={TEAM}>
          <h2 id={headingId(group.title)} className={TEAM_TITLE}>
            {group.title}
          </h2>
          <ul className={CARDS}>
            {group.rows.map((row, i) => (
              <MemberCard key={row[0]} row={row} index={i} />
            ))}
          </ul>
        </section>
      ))}

      {/* it grows to fill the rest of the last row; if less than 380px is left there, it takes a row of its own */}
      <JoinPanel className="mt-10 lg:mt-12 lg:min-w-[380px] lg:flex-1" />
    </div>
  );
}
