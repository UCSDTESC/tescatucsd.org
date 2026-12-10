import { Link } from "react-router-dom";
import Icon from "../../components/Icon";
import WideEventCard, { WIDE_EVENT_LIST } from "../../components/events/WideEventCard";
import { BUTTON, CONTAINER, SECTION_SPACE, TEXT_LINK } from "../../components/ui";
import { PORTAL_URL } from "../../data/links";
import type { SiteEvent } from "../../utils/events";
import SectionHeader from "./SectionHeader";

/** How many events the homepage shows. The Events page has all of them. */
const SHOWN = 2;

/** Gray boxes in the shape of the two cards (the first one larger), shown while the events load, so the page does not jump. */
function LoadingCards() {
  return (
    <div className={WIDE_EVENT_LIST} role="status" aria-label="Loading events">
      {["w-[44%] max-w-[360px]", "w-[38%] max-w-[240px]"].map((posterWidth) => (
        <div key={posterWidth} className="flex items-end gap-5 sm:gap-7">
          <div className={`aspect-[4/5] shrink-0 rounded-sm bg-skel ${posterWidth}`} />
          <div className="flex-1 pb-1">
            <div className="h-7 w-4/5 rounded-sm bg-skel" />
            <div className="mt-3 h-4 w-3/5 rounded-sm bg-skel" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * The homepage's events: the next two, each as a wide card that opens the event on the TESC portal.
 * The first one is drawn larger.
 * `events` is the list from orderEvents(): upcoming first (soonest first), then past (newest first).
 * So when fewer than two events are still to come, the most recent past ones take the free places,
 * and the section is never half empty.
 */
export default function UpcomingEvents({ events, loading, failed }: { events: SiteEvent[]; loading: boolean; failed: boolean }) {
  const shown = events.slice(0, SHOWN);

  function content() {
    if (loading) return <LoadingCards />;
    if (failed) {
      return (
        <p className="max-w-[60ch] text-[18px] leading-relaxed text-text">
          The events could not be loaded. You can see them on the{" "}
          <a className={TEXT_LINK} href={PORTAL_URL}>
            TESC portal
          </a>
          .
        </p>
      );
    }
    if (shown.length === 0) return <p className="text-[18px] leading-relaxed text-text">There are no events to show yet.</p>;
    return (
      <ul className={WIDE_EVENT_LIST}>
        {shown.map((event, i) => (
          <li key={event.id ?? event.link}>
            <WideEventCard event={event} lead={i === 0} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section aria-labelledby="events-heading" className="border-t border-line">
      <div className={`${CONTAINER} ${SECTION_SPACE}`}>
        <SectionHeader id="events-heading" title="Events">
          <Link className={BUTTON.line} to="/events">
            See all events <Icon name="arrow" className="size-[18px]" />
          </Link>
        </SectionHeader>
        {content()}
      </div>
    </section>
  );
}
