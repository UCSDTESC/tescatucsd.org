import type { SiteEvent } from "../../utils/events";
import { whenAndWhere } from "../../utils/eventDates";
import { CARD_ACTION } from "../ui";
import EventPoster from "./EventPoster";

/**
 * One event: its poster, its name, and one line saying when and where (in San Diego time).
 * The whole card is a link to the event on the TESC portal, where people sign up.
 * Pointing at it lifts the poster a little and underlines the name.
 * `action` adds underlined words under the details (for example "Sign up on the portal"), so the card
 * reads as clickable; they are part of the same link.
 */
export default function EventCard({ event, eager = false, action }: { event: SiteEvent; eager?: boolean; action?: string }) {
  return (
    <a href={event.link} className="group flex flex-col rounded-sm">
      <span className="block transition-transform duration-200 ease-out-soft group-hover:-translate-y-1 group-focus-visible:-translate-y-1 group-active:translate-y-0 motion-reduce:transition-none">
        <EventPoster event={event} eager={eager} nameBeside />
      </span>
      <span className="mt-4 line-clamp-3 font-display text-[clamp(17px,1.25vw,20px)] font-bold leading-[1.2] text-text underline-offset-4 group-hover:underline group-active:text-ink-deep">
        {event.name}
      </span>
      <span className="mt-1.5 text-[15px] leading-snug text-mute">{whenAndWhere(event)}</span>
      {action && <span className={`mt-3 self-start ${CARD_ACTION}`}>{action}</span>}
    </a>
  );
}
