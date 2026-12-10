// TESC events from the portal: their shape and small helpers. The hook that loads them is src/hooks/useSplitEvents.ts.

export interface Event {
  id?: string | number;
  name: string;
  date: string;
  location: string;
  tags: string[];
  image: string;
  link: string;
  orgs: string;
}

/** An event plus whether it is still to come. */
export type SiteEvent = Event & { upcoming: boolean };

/** Upcoming events soonest first, then past events newest first. */
export function orderEvents(upcoming: Event[], past: Event[]): SiteEvent[] {
  function time(event: Event) {
    return new Date(event.date).getTime();
  }
  return [
    ...[...upcoming].sort((a, b) => time(a) - time(b)).map((event) => ({ ...event, upcoming: true })),
    ...past.map((event) => ({ ...event, upcoming: false })),
  ];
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
