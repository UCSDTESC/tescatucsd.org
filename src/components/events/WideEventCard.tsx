import { whenAndWhere } from "../../utils/eventDates";
import type { SiteEvent } from "../../utils/events";
import Icon from "../Icon";
import { CARD_ACTION } from "../ui";
import EventPoster from "./EventPoster";

/**
 * The list that holds one or two wide cards. From 1024px up they stand side by side with their lower edges
 * in line, and the first card (the larger one, `lead`) takes more of the row. On narrower screens they stack.
 */
export const WIDE_EVENT_LIST = "grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end";

/**
 * One event laid out sideways, for a row of one or two events: its poster on the left, and beside it the
 * event's name and one sentence saying when and where it is.
 * The whole card is one link to the event on the TESC portal, where people sign up; the underlined words
 * at the end say so.
 * `lead` is the larger card, for the event that comes first. `eager` loads the poster right away: use it
 * only for posters on the first screen.
 */
export default function WideEventCard({ event, lead = false, eager = false }: { event: SiteEvent; lead?: boolean; eager?: boolean }) {
  return (
    <a href={event.link} className="group flex items-end gap-5 rounded-sm sm:gap-7">
      <span
        className={`block shrink-0 transition-transform duration-200 ease-out-soft group-hover:-translate-y-1 group-focus-visible:-translate-y-1 group-active:translate-y-0 motion-reduce:transition-none ${
          lead ? "w-[44%] max-w-[360px]" : "w-[38%] max-w-[240px]"
        }`}
      >
        <EventPoster event={event} eager={eager} nameBeside />
      </span>
      <span className="flex min-w-0 flex-col items-start pb-1">
        <span
          className={`line-clamp-4 font-display font-bold leading-[1.1] text-ink underline-offset-4 group-active:text-ink-deep ${
            lead ? "text-[clamp(21px,2.9vw,42px)]" : "text-[clamp(19px,1.9vw,27px)]"
          }`}
        >
          {event.name}
        </span>
        <span className="mt-3 text-[clamp(15px,1.25vw,18px)] leading-snug text-text">{whenAndWhere(event)}</span>
        <span className={`mt-4 ${CARD_ACTION}`}>
          {event.upcoming ? "Sign up on the portal" : "See it on the portal"} <Icon name="arrow" className="size-4" />
        </span>
      </span>
    </a>
  );
}
