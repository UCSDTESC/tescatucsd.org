// TESC events from the portal: their shape and small helpers. The hook that loads them is src/hooks/useSplitEvents.ts.

export interface RawEvent {
  id: string | number;
  name: string;
  date: string;
  location: string;
  image: string;
  link: string;
}

/** An event plus whether it is still to come. */
export type SiteEvent = RawEvent & { upcoming: boolean };

function eventTime(event: RawEvent) {
  return new Date(event.date).getTime();
}

/**
 * Splits portal events into upcoming (soonest first) and past (newest first), plus `all` (upcoming then past).
 * Events with a missing or invalid date are placed at the end of `past` rather than dropped.
 */
export function splitAndOrderEvents(raw: RawEvent[], now = new Date()) {
  const cutoff = now.getTime();
  const upcoming: SiteEvent[] = [];
  const past: SiteEvent[] = [];

  for (const event of raw) {
    if (eventTime(event) >= cutoff) upcoming.push({ ...event, upcoming: true });
    else past.push({ ...event, upcoming: false });
  }

  upcoming.sort((a, b) => eventTime(a) - eventTime(b));
  past.sort((a, b) => {
    const ta = eventTime(a);
    const tb = eventTime(b);
    if (Number.isNaN(ta) && Number.isNaN(tb)) return 0;
    if (Number.isNaN(ta)) return 1;
    if (Number.isNaN(tb)) return -1;
    return tb - ta;
  });

  return { upcoming, past, all: [...upcoming, ...past] };
}

/** Formats a portal date (stored in UTC) in San Diego time, where TESC events happen. Returns "" for a bad date. */
export function sanDiego(options: Intl.DateTimeFormatOptions) {
  const formatter = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", ...options });
  return function format(date: string | null | undefined) {
    if (!date) return "";
    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime()) ? "" : formatter.format(parsed);
  };
}

/** False when the event has no poster yet: the portal then shows a gray "600 x 400" placeholder from placehold.co. */
export function hasPoster(image: string | null | undefined) {
  return Boolean(image) && !image!.includes("placehold.co");
}
