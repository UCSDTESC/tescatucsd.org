// Helpers for TESC events from the portal, shared by the homepage and the Events page.

/** Formats a portal date (stored in UTC) in San Diego time, where TESC events happen. Returns "" for a bad date. */
export function sanDiego(options: Intl.DateTimeFormatOptions) {
  const formatter = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", ...options });
  return (date: string | null | undefined) => {
    if (!date) return "";
    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime()) ? "" : formatter.format(parsed);
  };
}

/** False when the event has no poster yet: the portal then shows a gray "600 × 400" placeholder from placehold.co. */
export const hasPoster = (image: string | null | undefined) => Boolean(image) && !image!.includes("placehold.co");
