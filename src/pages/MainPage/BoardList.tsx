// The full TESC board, grouped by team with a filter. It opens under the homepage's "Meet the board" panel
// (Mission.tsx, /about-us).
import { useLayoutEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from "react";
import Chips from "../../components/site/Chips";
import Icon from "../../components/site/Icon";
import { MORE_LINKS } from "../../components/site/links";
import { pvpData, committeeLeadsData, social, tech, design, council, prodev } from "../AboutUs/member-info.tsx";
import { gsap, prefersReducedMotion, ScrollTrigger } from "./motion";

// a member row from member-info.tsx: [name, role, major, image, linkedIn?, email?, imagePosition?, imageFit?]
type Row = string[];
type Group = { title: string; rows: Row[] };

const JOIN_URL = MORE_LINKS.find((l) => l.label === "Join TESC")?.href ?? "https://tesc.typeform.com/to/hlC07HII";

// the old placeholder picture; members who use it get their initials instead
const PLACEHOLDER = "Profile_avatar_placeholder_large";

// Every photo has a small WebP copy in public/member-pictures/small/ (the originals add up to 23 MB).
// A new member without a copy yet loads the original file instead. To make copies, run in public/member-pictures:
//   for f in *.*; do magick "$f" -auto-orient -resize 520x650^ -quality 72 "small/${f%.*}.webp"; done
const smallCopy = (image: string) => image.replace(/^\/member-pictures\/(.+)\.[a-z]+$/i, "/member-pictures/small/$1.webp");

const FILTERS = ["All", "Leadership", "Committee Leads", "Social", "Tech", "Design", "Council", "ProDev"] as const;
type Filter = (typeof FILTERS)[number];

// a committee's page starts with its lead, found by role ("Tech Lead", "Prodev Lead", ...)
const withLead = (team: string, rows: Row[]) => {
  const lead = committeeLeadsData.find((m) => m[1].toLowerCase().startsWith(team.toLowerCase()));
  return lead && !rows.includes(lead) ? [lead, ...rows] : rows;
};

const LEADERSHIP: Group = { title: "Presidents and vice presidents", rows: pvpData };
const LEADS: Group = { title: "Committee leads", rows: committeeLeadsData };
const TEAMS: Record<"Social" | "Tech" | "Design" | "Council" | "ProDev", Group> = {
  Social: { title: "Social committee", rows: social },
  Tech: { title: "Tech committee", rows: tech },
  Design: { title: "Design committee", rows: design },
  Council: { title: "Council committee", rows: council },
  ProDev: { title: "ProDev committee", rows: prodev },
};

function groupsFor(filter: Filter): Group[] {
  if (filter === "All") return [LEADERSHIP, LEADS, ...Object.values(TEAMS)];
  if (filter === "Leadership") return [LEADERSHIP];
  if (filter === "Committee Leads") return [LEADS];
  const team = TEAMS[filter];
  return [{ ...team, rows: withLead(filter, team.rows) }];
}

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

/** If the WebP copy is missing, show the original photo instead. */
const fallbackTo = (src: string) => (e: SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  if (img.dataset.fallback) return;
  img.dataset.fallback = "1";
  img.src = src;
};

/** One member: a white-framed portrait card, then their name, role, major and links. */
function Member({ row }: { row: Row }) {
  const [name, role, major, image, linkedIn, email, position, fit] = row;
  const hasPhoto = image && !image.includes(PLACEHOLDER);
  const src = smallCopy(image);
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  const imgStyle: CSSProperties = { objectPosition: position || "center", objectFit: fit === "contain" ? "contain" : "cover" };

  return (
    <li className="member">
      <div className="member-photo">
        {hasPhoto ? (
          <img src={src} onError={fallbackTo(image)} alt="" loading="lazy" decoding="async" style={imgStyle} />
        ) : (
          <span className="member-initials" aria-hidden="true">
            {initials}
          </span>
        )}
      </div>
      <h4>{name}</h4>
      <p className="member-role">{role}</p>
      {major && <p className="member-major">{major}</p>}
      {(email || linkedIn) && (
        <div className="member-links">
          {email && (
            <a href={`mailto:${email}`} aria-label={`Email ${name}`} title={email}>
              <MailIcon />
            </a>
          )}
          {linkedIn && (
            <a href={linkedIn} target="_blank" rel="noreferrer" aria-label={`${name} on LinkedIn`}>
              <Icon name="linkedin" />
            </a>
          )}
        </div>
      )}
    </li>
  );
}

/**
 * Every board member, by team. Picking a team in the filter slides the blue pill over, then the list changes height
 * smoothly and the new members rise in, instead of the page jumping.
 */
export default function BoardList() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = useRef<HTMLDivElement>(null);
  const before = useRef<number | null>(null); // the list's height just before the filter changed

  const pick = (next: string) => {
    before.current = list.current?.offsetHeight ?? null;
    setFilter(next as Filter);
  };

  useLayoutEffect(() => {
    const el = list.current;
    const from = before.current;
    before.current = null;
    if (!el || from === null) return;
    if (prefersReducedMotion()) return void ScrollTrigger.refresh();
    const tl = gsap
      .timeline({ onComplete: () => ScrollTrigger.refresh() })
      .fromTo(el, { height: from, overflow: "hidden" }, { height: "auto", duration: 0.6, ease: "expo.out", clearProps: "height,overflow" })
      .from(el.querySelectorAll(".team h3, .member"), { y: 24, opacity: 0, duration: 0.6, ease: "expo.out", stagger: { amount: 0.35 }, clearProps: "transform,opacity" }, 0.05);
    return () => void tl.kill();
  }, [filter]);

  return (
    <div className="roster">
      <div data-stagger>
        <Chips
          label="Show a team"
          options={FILTERS.map((f) => ({ value: f, label: f === "Committee Leads" ? "Committee leads" : f }))}
          value={filter}
          onChange={pick}
        />
      </div>

      <div className="roster-list" ref={list}>
        {groupsFor(filter).map((group) => {
          const id = `team-${group.title.toLowerCase().replace(/\W+/g, "-")}`;
          return (
            <section key={group.title} className="team" aria-labelledby={id}>
              <h3 id={id} data-stagger>
                {group.title}
              </h3>
              <ul className="members">
                {group.rows.map((row) => (
                  <Member key={`${row[0]}-${row[1]}`} row={row} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {/* the way onto the board: one big link to the join form, like the "Meet the board" panel above */}
      <a className="join" href={JOIN_URL} target="_blank" rel="noreferrer" data-stagger>
        <span className="join-copy">
          <span className="join-title">Want a seat at the table?</span>
          <span className="join-sub">TESC takes new committee members every quarter. Tell us what you'd like to work on.</span>
        </span>
        <span className="board-arrow" aria-hidden="true">
          <Icon name="arrow" />
        </span>
      </a>
    </div>
  );
}
