import { useState } from "react";
import { hasPoster, type SiteEvent } from "../../utils/events";
import EventFlyer from "./EventFlyer";

/**
 * An event's poster from the portal. When the event has no poster yet (or the picture does not load),
 * a TESC flyer is drawn from the event's details instead.
 * It fills its parent's width and is always 4:5, so the page does not jump while the picture loads.
 * `eager` loads the picture right away: use it only for posters on the first screen.
 * `nameBeside` says the event's name is written next to the poster, so a drawn flyer leaves it out.
 */
export default function EventPoster({
  event,
  eager = false,
  fetchPriority,
  nameBeside = false,
  className = "",
}: {
  event: SiteEvent;
  eager?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  nameBeside?: boolean;
  className?: string;
}) {
  // remember which image URL failed, so a different event image still gets a chance to load
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null);

  if (brokenSrc === event.image || !hasPoster(event.image)) {
    return <EventFlyer name={event.name} date={event.date} nameBeside={nameBeside} className={className} />;
  }
  return (
    <img
      src={event.image}
      alt={`${event.name} poster`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(fetchPriority ? { fetchpriority: fetchPriority } : {})}
      onError={() => setBrokenSrc(event.image)}
      className={`block aspect-[4/5] w-full rounded-sm bg-skel object-cover ${className}`}
    />
  );
}
