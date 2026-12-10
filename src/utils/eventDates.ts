// Pure helpers that turn an event's date into the words the site shows. All of them use San Diego time,
// because the portal stores dates in UTC and TESC events happen in San Diego.
import { sanDiego, type Event, type SiteEvent } from "./events";

const dayOf = sanDiego({ weekday: "long", month: "long", day: "numeric" }); // "Tuesday, January 5"
const timeOf = sanDiego({ hour: "numeric", minute: "2-digit" }); // "11:00 AM"
const fullDateOf = sanDiego({ month: "long", day: "numeric", year: "numeric" }); // "November 12, 2026"
const shortDateOf = sanDiego({ month: "short", day: "numeric", year: "numeric" }); // "Nov 12, 2026"
const ymdOf = sanDiego({ year: "numeric", month: "numeric", day: "numeric" }); // "11/12/2026"

/**
 * When and where, as one plain line.
 * An upcoming event: "Tuesday, January 5 at 11 AM, Warren Mall".
 * A past event has the year instead of the weekday: "November 12, 2026 at 6:30 PM, Warren Mall".
 */
export function whenAndWhere(event: SiteEvent) {
  const place = event.location ? `, ${event.location}` : "";
  const day = event.upcoming ? dayOf(event.date) : fullDateOf(event.date);
  if (!day) return `Date to be announced${place}`;
  const time = timeOf(event.date).replace(":00", ""); // "11:00 AM" reads better as "11 AM"
  return `${day} at ${time}${place}`;
}

/** A short date for a small tile: "Nov 12, 2026". "" when the event has no date. */
export function shortDate(date: string | null | undefined) {
  return shortDateOf(date);
}

/**
 * UC San Diego's school year for a date: "2026–27" runs from fall 2026 (late September) through summer 2027.
 * "" when there is no date.
 */
export function schoolYearOf(date: string | null | undefined) {
  const ymd = ymdOf(date);
  if (!ymd) return "";
  const [month, day, year] = ymd.split("/").map(Number);
  const start = month >= 10 || (month === 9 && day >= 20) ? year : year - 1;
  return `${start}–${String(start + 1).slice(2)}`;
}

/** One school year and the events held in it. */
export type SchoolYear<T extends Event> = { name: string; events: T[] };

/**
 * Splits a list of events (already sorted newest first) into school years, keeping the order.
 * Events with no date are put under "No date".
 */
export function groupBySchoolYear<T extends Event>(events: T[]) {
  const years: SchoolYear<T>[] = [];
  for (const event of events) {
    const name = schoolYearOf(event.date) || "No date";
    const last = years[years.length - 1];
    if (last?.name === name) last.events.push(event);
    else years.push({ name, events: [event] });
  }
  return years;
}
