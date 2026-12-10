import PageHeader from "../../components/PageHeader";
import EventCard from "../../components/events/EventCard";
import WideEventCard, { WIDE_EVENT_LIST } from "../../components/events/WideEventCard";
import { CONTAINER, SECTION_HEADING, TEXT_LINK } from "../../components/ui";
import { PORTAL_URL } from "../../data/links";
import { useSplitEvents } from "../../hooks/useSplitEvents";
import { orderEvents } from "../../utils/events";
import PastEvents from "./PastEvents";
import PosterPlaceholders from "./PosterPlaceholders";

// The upcoming events: a grid of large posters. One or two events would leave most of that grid's row
// empty, so they are shown as wide cards side by side instead (WideEventCard.tsx).
const UPCOMING_GRID = "grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8";
const WIDE_UP_TO = 2;
// the placeholders shown while the past events load
const SMALL_GRID = "grid grid-cols-3 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(clamp(132px,10.5vw,164px),1fr))] sm:gap-[clamp(16px,1.8vw,24px)]";

/**
 * The Events page: the events still to come, then the past events of one school year at a time (chips pick the year).
 * The events are read live from the TESC portal, and each one links to its page there, where people sign up.
 */
export default function Events() {
  const { upcomingEvents, pastEvents, loading, failed } = useSplitEvents();
  const events = orderEvents(upcomingEvents, pastEvents);
  const upcoming = events.filter((event) => event.upcoming);
  const past = events.filter((event) => !event.upcoming);

  return (
    <>
      <PageHeader title="Events" />

      {failed ? (
        <section className={`${CONTAINER} pb-20`}>
          <p className="max-w-[62ch] text-[18px] leading-relaxed text-text">
            The events did not load. You can see all of them on the{" "}
            <a href={PORTAL_URL} className={TEXT_LINK}>
              TESC portal
            </a>
            .
          </p>
        </section>
      ) : (
        <>
          <section aria-labelledby="upcoming-heading" aria-busy={loading} className={`${CONTAINER} pb-12 lg:pb-14`}>
            <h2 id="upcoming-heading" className={`${SECTION_HEADING} mb-6 lg:mb-8`}>
              Upcoming Events
            </h2>
            {loading && <PosterPlaceholders count={4} className={UPCOMING_GRID} />}
            {!loading && upcoming.length === 0 && (
              <p className="max-w-[62ch] text-[18px] leading-relaxed text-text">
                No events are scheduled right now. New ones are posted on the{" "}
                <a href={PORTAL_URL} className={TEXT_LINK}>
                  TESC portal
                </a>
                .
              </p>
            )}
            {upcoming.length > 0 && (
              <ul className={upcoming.length <= WIDE_UP_TO ? WIDE_EVENT_LIST : UPCOMING_GRID}>
                {upcoming.map((event, i) => (
                  <li key={event.id ?? event.name}>
                    {upcoming.length <= WIDE_UP_TO ? (
                      <WideEventCard event={event} lead={i === 0} eager />
                    ) : (
                      <EventCard event={event} eager={i < 4} action="Sign up on the portal" />
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="past-heading" aria-busy={loading} className={`${CONTAINER} border-t border-line pb-14 pt-10 lg:pb-16 lg:pt-12`}>
            <h2 id="past-heading" className={`${SECTION_HEADING} mb-6 lg:mb-8`}>
              Past Events
            </h2>
            {loading ? <PosterPlaceholders count={7} className={SMALL_GRID} /> : <PastEvents events={past} />}
          </section>
        </>
      )}
    </>
  );
}
