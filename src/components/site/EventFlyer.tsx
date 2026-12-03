import { sanDiego } from "./events";

const month = sanDiego({ month: "short" });
const day = sanDiego({ day: "numeric" });
const when = sanDiego({ weekday: "long", hour: "numeric", minute: "2-digit" });

/**
 * A TESC flyer drawn from the event's details, for events that have no poster on the portal yet.
 * It is sized by its container: give it a width, and it keeps a 4:5 shape like the real posters.
 */
export default function EventFlyer({
  name,
  date,
  location,
}: {
  name: string;
  date: string;
  location?: string | null;
}) {
  return (
    <div className="flyer" role="img" aria-label={`${name} flyer`}>
      {/* the outer box is the size container, so the text inside scales with the flyer's width */}
      <div className="flyer-sheet">
        <p className="flyer-top">TESC presents</p>
        <p className="flyer-name">{name}</p>
        <p className="flyer-date">
          <b>{month(date)}</b>
          <b>{day(date)}</b>
        </p>
        <p className="flyer-when">
          {when(date)}
          {location && <br />}
          {location}
        </p>
        <p className="flyer-mark">TESC</p>
      </div>
    </div>
  );
}
