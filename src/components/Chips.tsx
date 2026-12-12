import { useRef } from "react";
import { useSlidingMarker } from "../hooks/useSlidingMarker";

export type ChipOption<T extends string = string> = { value: T; label: string; count?: number };

// The dark pill behind the picked chip. It slides to the newly picked chip.
const PILL =
  "pointer-events-none absolute left-0 top-0 h-[var(--h)] w-[var(--w)] translate-x-[var(--x)] translate-y-[var(--y)] rounded-pill bg-ink opacity-0 " +
  "transition-[translate,width,height] duration-300 ease-out-soft data-[on='1']:opacity-100 motion-reduce:transition-none";

/**
 * A row of filter chips on one track, for picking one option (for example an organization category).
 * The picked chip sits on a dark pill, which slides to the next chip picked. On a narrow screen the chips
 * wrap onto more lines inside the track, so the page never scrolls sideways.
 * `label` names the group for screen readers; `value` is the picked option; `onChange` gets the new one.
 */
export default function Chips<T extends string = string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: ChipOption<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  useSlidingMarker(track, pill, '[aria-pressed="true"]', value);

  return (
    <div ref={track} role="group" aria-label={label} className="relative inline-flex max-w-full flex-wrap gap-0.5 rounded-lg border border-line bg-card p-1">
      <span ref={pill} aria-hidden="true" className={PILL} />
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="group relative inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-pill px-4 py-2 font-body text-[14px] font-bold leading-tight text-text transition-[background-color,color,scale] duration-200 hover:bg-soft active:scale-[.96] aria-pressed:text-on-ink aria-pressed:hover:bg-transparent sm:min-h-9"
        >
          {option.label}
          {option.count !== undefined && (
            <span className="text-[13px] font-normal text-mute group-aria-pressed:text-current group-aria-pressed:opacity-70">{option.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}
