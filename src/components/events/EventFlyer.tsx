import { sanDiego } from "../../utils/events";

const monthOf = sanDiego({ month: "short" }); // "Nov"
const dayOf = sanDiego({ day: "numeric" }); // "12"

/**
 * A TESC flyer drawn from the event's details, for events that have no poster on the portal yet: the
 * event's name at the top and the day it happens in very large numbers at the bottom.
 * The time and the place are not on it, because every place that shows a flyer writes them next to it.
 * `nameBeside` is for a place that also writes the event's name next to the flyer: the flyer then shows
 * only the day, larger, so the name is not read twice.
 * It fills its parent's width and keeps a 4:5 shape like the real posters. All sizes inside are in "cqw"
 * (1cqw = 1% of the flyer's own width), so the text scales with the flyer whether it is large or small.
 */
export default function EventFlyer({ name, date, nameBeside = false, className = "" }: { name: string; date: string; nameBeside?: boolean; className?: string }) {
  const day = dayOf(date); // "" when the event has no date yet
  // an event with no date keeps its name, or the flyer would be empty
  const dayOnly = nameBeside && Boolean(day);

  return (
    <div role="img" aria-label={`${name} flyer`} className={`@container block aspect-[4/5] w-full overflow-hidden rounded-sm bg-navy text-white ${className}`}>
      <div className="flex h-full flex-col justify-between px-[8cqw] pb-[6cqw] pt-[8cqw]">
        {dayOnly ? (
          <p className="font-display text-[19cqw] font-bold leading-none text-turquoise">{monthOf(date)}</p>
        ) : (
          <p className="line-clamp-4 font-display text-[11cqw] font-bold leading-[1.02] tracking-[-.01em]">{name}</p>
        )}
        {day && (
          <p className="font-display font-bold text-turquoise">
            {!dayOnly && <span className="block text-[13cqw] leading-none">{monthOf(date)}</span>}
            <span className={`block tracking-[-.04em] ${dayOnly ? "text-[68cqw] leading-[.8]" : "text-[46cqw] leading-[.82]"}`}>{day}</span>
          </p>
        )}
      </div>
    </div>
  );
}
