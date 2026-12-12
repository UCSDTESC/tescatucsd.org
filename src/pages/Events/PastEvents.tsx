import { useState } from "react";
import Chips from "../../components/Chips";
import EventPoster from "../../components/events/EventPoster";
import { useFadeOnChange } from "../../hooks/useFadeOnChange";
import type { SiteEvent } from "../../utils/events";
import { groupBySchoolYear, shortDate } from "../../utils/eventDates";

/** The chip that shows every school year at once. */
const ALL = "All";

/** The grid shared by the past event posters and their loading placeholders (Events.tsx). */
export const PAST_EVENTS_GRID =
  "grid grid-cols-3 items-start gap-x-3 gap-y-[22px] sm:grid-cols-[repeat(auto-fill,minmax(clamp(132px,10.5vw,164px),1fr))] sm:gap-x-[clamp(16px,1.8vw,24px)] sm:gap-y-[clamp(28px,2.8vw,40px)]";

/**
 * The past events as a grid of small posters, one school year at a time. Chips pick the year (the newest
 * one at first) or "All". Each poster opens the event on the portal.
 * With "All", a tile with the school year ("2025–26") stands in the grid in front of that year's events;
 * on phones the year is a line across the grid instead of a tile.
 */
export default function PastEvents({ events }: { events: SiteEvent[] }) {
  const years = groupBySchoolYear(events);
  // "" until a chip is pressed: the newest year is shown. (The events arrive after the page, so the newest year is not known at the start.)
  const [chosen, setChosen] = useState("");
  const picked = chosen || years[0]?.name || ALL;
  const grid = useFadeOnChange<HTMLUListElement>(picked);

  const options = [
    ...years.map((year) => ({ value: year.name, label: year.name, count: year.events.length })),
    { value: ALL, label: ALL, count: events.length },
  ];
  const shown = picked === ALL ? years : years.filter((year) => year.name === picked);

  if (events.length === 0) return <p className="text-[18px] leading-relaxed text-text">There are no past events to show yet.</p>;

  return (
    <>
      <Chips label="Show a school year" options={options} value={picked} onChange={setChosen} />
      <ul ref={grid} className={`mt-7 ${PAST_EVENTS_GRID}`}>
        {shown.flatMap((year) => [
          // the year's own tile is only needed when several years are in the grid
          picked === ALL && (
            <li
              key={year.name}
              className="col-span-full flex items-baseline gap-2.5 border-t-[1.5px] border-hair pt-3.5 text-ink sm:col-span-1 sm:aspect-[4/5] sm:flex-col sm:items-start sm:justify-end sm:gap-1.5 sm:rounded-sm sm:border-[1.5px] sm:p-3.5"
            >
              <h3 className="font-display text-[22px] font-bold leading-none tracking-[-.01em] sm:text-[clamp(24px,2.1vw,32px)]">{year.name}</h3>
              <span className="text-[14px] text-mute">{year.events.length === 1 ? "1 event" : `${year.events.length} events`}</span>
            </li>
          ),
          ...year.events.map((event) => (
            <li key={event.id}>
              <a href={event.link} className="group flex flex-col rounded-sm">
                <span className="mb-1.5 block transition-transform duration-200 ease-out-soft group-hover:-translate-y-1 group-focus-visible:-translate-y-1 group-active:translate-y-0 motion-reduce:transition-none sm:mb-2.5">
                  <EventPoster event={event} nameBeside />
                </span>
                <span className="line-clamp-3 font-display text-[13.5px] font-bold leading-tight text-text underline-offset-[3px] group-hover:underline group-active:text-ink-deep sm:text-[15px]">
                  {event.name}
                </span>
                {event.date && <span className="mt-1 text-[12.5px] text-mute sm:text-[13.5px]">{shortDate(event.date)}</span>}
              </a>
            </li>
          )),
        ])}
      </ul>
    </>
  );
}
