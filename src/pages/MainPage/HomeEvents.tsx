import { useEffect, useLayoutEffect, useRef, useState } from "react";
import EventFlyer from "../../components/site/EventFlyer";
import Icon from "../../components/site/Icon";
import { hasPoster, sanDiego } from "../../components/site/events";
import Expand, { CloseBar, OpenButton } from "./Expand";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./motion";
import { useOpenSection } from "./useOpenSection";
import type { HomeEvent } from "./home-data";

const dayOf = sanDiego({ weekday: "long", month: "long", day: "numeric" }); // "Tuesday, January 5"
const timeOf = sanDiego({ hour: "numeric", minute: "2-digit" }); // "11:00 AM"
const fullDateOf = sanDiego({ month: "long", day: "numeric", year: "numeric" }); // "November 12, 2026"
const wallDateOf = sanDiego({ month: "short", day: "numeric", year: "numeric" }); // "Nov 12, 2026"
const ymdOf = sanDiego({ year: "numeric", month: "numeric", day: "numeric" });

/** When and where, as one plain sentence: "Tuesday, January 5 at 11 AM, Warren Mall" or "Held November 12, 2026". */
function whenAndWhere(event: HomeEvent) {
  if (!event.upcoming) return event.date ? `Held ${fullDateOf(event.date)}` : "";
  if (!event.date) return event.location ? `Date to be announced, ${event.location}` : "Date to be announced";
  const time = timeOf(event.date).replace(":00", "");
  return `${dayOf(event.date)} at ${time}${event.location ? `, ${event.location}` : ""}`;
}

/** The event's poster from the portal, or a TESC flyer drawn from its details when it has none yet. */
function Poster({ event, eager = false }: { event: HomeEvent; eager?: boolean }) {
  if (hasPoster(event.image)) {
    return <img src={event.image} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />;
  }
  return <EventFlyer name={event.name} date={event.date} location={event.location} />;
}

/**
 * UC San Diego's school year for a date, in San Diego time: "2026–27" runs from fall 2026 (late September)
 * through summer 2027. "" when there is no date.
 */
function schoolYearOf(date: string | null | undefined) {
  const ymd = ymdOf(date);
  if (!ymd) return "";
  const [month, day, year] = ymd.split("/").map(Number);
  const start = month >= 10 || (month === 9 && day >= 20) ? year : year - 1;
  return `${start}–${String(start + 1).slice(2)}`;
}

/**
 * Every past event, newest first, in one grid of small posters. Shown when the section is open (/events).
 * A tile with the school year stands in the grid in front of that year's events, so the list stays one
 * compact block instead of a separate block for each year.
 */
function PastEvents({ events }: { events: HomeEvent[] }) {
  const years: { name: string; events: HomeEvent[] }[] = [];
  for (const event of events) {
    const name = schoolYearOf(event.date) || "No date";
    const last = years[years.length - 1];
    if (last?.name === name) last.events.push(event);
    else years.push({ name, events: [event] });
  }
  return (
    <div className="ev-more">
      <div className="ev-more-head" data-stagger>
        <h3>Past events</h3>
        <p>
          {events.length} events, newest first. Each one opens on the TESC portal.
        </p>
      </div>
      <ul className="ev-wall">
        {years.map((year) => [
          <li className="ev-year" key={year.name} data-stagger>
            <b>{year.name}</b>
            <span>{year.events.length === 1 ? "1 event" : `${year.events.length} events`}</span>
          </li>,
          ...year.events.map((event) => (
            <li key={event.id ?? event.name} data-stagger>
              <a href={event.link}>
                <span className="ev-wall-poster">
                  <Poster event={event} />
                </span>
                <b>{event.name}</b>
                {event.date && <span>{wallDateOf(event.date)}</span>}
              </a>
            </li>
          )),
        ])}
      </ul>
    </div>
  );
}

/** A row that scrolls sideways: drag it with the mouse, swipe it on a trackpad or phone, or use the arrow buttons. */
function useRail(ready: boolean) {
  const rail = useRef<HTMLDivElement>(null);
  const [ends, setEnds] = useState({ start: true, end: true });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const start = el.scrollLeft < 4;
        const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 4;
        setEnds((was) => (was.start === start && was.end === end ? was : { start, end }));
      });
    };
    // drag with a mouse; a drag longer than a few pixels is not a click on the poster under it
    let down: { x: number; left: number } | null = null;
    let dragged = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = { x: e.clientX, left: el.scrollLeft };
      dragged = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - down.x;
      if (!dragged && Math.abs(dx) > 6) {
        dragged = true;
        el.classList.add("is-dragging");
      }
      if (dragged) el.scrollLeft = down.left - dx;
    };
    const onUp = () => {
      down = null;
      el.classList.remove("is-dragging");
    };
    const onClick = (e: MouseEvent) => {
      if (!dragged) return;
      e.preventDefault();
      e.stopPropagation();
      dragged = false;
    };
    const noNativeDrag = (e: DragEvent) => e.preventDefault(); // links and images would otherwise be dragged out
    el.addEventListener("scroll", measure, { passive: true });
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    el.addEventListener("dragstart", noNativeDrag);
    const resized = new ResizeObserver(measure);
    resized.observe(el);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      el.removeEventListener("scroll", measure);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("dragstart", noNativeDrag);
    };
  }, [ready]);

  const step = (dir: number) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: "smooth" });
  };
  return { rail, ends, step };
}

/**
 * The homepage's "Events" section, read live from the portal. One row of posters standing on the same line:
 * upcoming events first and large, then the newest past ones, smaller. Each poster opens the event on the portal.
 * "See all events" opens the section in place (/events) and lists every past event under the row.
 */
export default function HomeEvents({ events, loading, failed = false }: { events: HomeEvent[]; loading: boolean; failed?: boolean }) {
  const { open, toggle } = useOpenSection();
  const isOpen = open === "events";
  const upcoming = events.filter((e) => e.upcoming);
  const past = events.filter((e) => !e.upcoming);
  const row = [...upcoming, ...past.slice(0, Math.max(3, 8 - upcoming.length))];
  const { rail, ends, step } = useRail(!loading);

  // the section's height changes when the events arrive, so the scroll animations below it re-measure
  useEffect(() => {
    if (!loading) ScrollTrigger.refresh();
  }, [loading, events.length]);

  // Once the events are in: the posters rise into the row one after another the first time it scrolls into
  // view. With a mouse, the poster you point at also leans toward the pointer, like a card held in the hand.
  useLayoutEffect(() => {
    const el = rail.current;
    if (loading || !el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".ev-card", { y: 48, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: el, start: "top 82%" } });
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      gsap.utils.toArray<HTMLElement>(".ev-card").forEach((card) => {
        const poster = card.querySelector<HTMLElement>(".ev-poster");
        if (!poster) return;
        gsap.set(poster, { transformPerspective: 900 });
        const rx = gsap.quickTo(poster, "rotationX", { duration: 0.5, ease: "power3.out" });
        const ry = gsap.quickTo(poster, "rotationY", { duration: 0.5, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const box = poster.getBoundingClientRect();
          ry(((e.clientX - box.left) / box.width - 0.5) * 9);
          rx(-((e.clientY - box.top) / box.height - 0.5) * 9);
        };
        const onLeave = () => {
          rx(0);
          ry(0);
        };
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
      });
    }, el);
    return () => ctx.revert();
  }, [loading, events.length, rail]);

  return (
    <section className="events" id="events" aria-labelledby="events-h">
      <div className="sec-head">
        <div>
          <h2 className="h2" id="events-h">
            What's happening at TESC
          </h2>
        </div>
      </div>

      {/* the two arrows sit on the left and right ends of the row they scroll; each one hides when there is nothing more that way */}
      <div className="ev-wrap">
        <div className="ev-arrows" hidden={ends.start && ends.end}>
          <button aria-label="Scroll the posters back" onClick={() => step(-1)} disabled={ends.start}>
            <Icon name="arrow" />
          </button>
          <button aria-label="Scroll the posters forward" onClick={() => step(1)} disabled={ends.end}>
            <Icon name="arrow" />
          </button>
        </div>
      <div className="ev-rail" ref={rail} aria-busy={loading}>
        <ul className="ev-track">
          {loading
            ? [0, 1, 2, 3, 4].map((i) => (
                <li className={`ev-card is-loading${i < 1 ? " is-next" : ""}`} key={i} aria-hidden="true">
                  <span className="ev-stage">
                    <span className="ev-poster" />
                  </span>
                </li>
              ))
            : row.map((event, i) => (
                <li className={`ev-card${event.upcoming ? " is-next" : ""}`} key={event.id ?? event.name}>
                  <a href={event.link} aria-label={`${event.name}, ${whenAndWhere(event)}. Open it on the TESC portal`}>
                    <span className="ev-stage">
                      <span className="ev-poster">
                        <Poster event={event} eager={i < 3} />
                      </span>
                    </span>
                    <span className="ev-name">{event.name}</span>
                    <span className="ev-when">{whenAndWhere(event)}</span>
                    {event.upcoming && <span className="btn btn--blue ev-cta">Sign up on the portal</span>}
                  </a>
                </li>
              ))}
        </ul>
      </div>
      </div>
      {!loading && events.length === 0 &&
        (failed ? (
          <p className="none">
            The events didn't load. See them on the <a href="https://portal.tescatucsd.org">TESC portal</a>.
          </p>
        ) : (
          <p className="none">No TESC events are listed right now.</p>
        ))}

      <OpenButton open={isOpen} onClick={() => toggle("events")} more="See all events" less="Show fewer events" controls="events-more" />
      <Expand open={isOpen} id="events-more">
        <PastEvents events={past} />
      </Expand>
      <CloseBar open={isOpen} section="events" watch=".open-btn" label="Show fewer events" onClose={() => toggle("events")} />
    </section>
  );
}
