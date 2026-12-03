import { useLayoutEffect, useRef } from "react";

export type ChipOption = { value: string; label: string; count?: number };

/**
 * A row of filter chips on one white track. A blue pill sits behind the picked chip and slides to the next one,
 * instead of the colors swapping at once. The chips keep their size, so nothing around them moves.
 */
export default function Chips({ label, options, value, onChange }: { label: string; options: ChipOption[]; value: string; onChange: (value: string) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = track.current;
    const p = pill.current;
    if (!el || !p) return;
    const place = (animate: boolean) => {
      const on = el.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!on) return void (p.style.opacity = "0");
      if (!animate) p.style.transition = "none";
      p.style.opacity = "1";
      p.style.width = `${on.offsetWidth}px`;
      p.style.height = `${on.offsetHeight}px`;
      p.style.translate = `${on.offsetLeft}px ${on.offsetTop}px`;
      if (!animate) {
        void p.offsetWidth; // apply the jump before turning the slide back on
        p.style.transition = "";
      }
    };
    place(p.dataset.placed === "1");
    p.dataset.placed = "1";
    const resized = new ResizeObserver(() => place(false));
    resized.observe(el);
    return () => resized.disconnect();
  }, [value]);

  return (
    <div className="chips" role="group" aria-label={label} ref={track}>
      <span className="chip-pill" aria-hidden="true" ref={pill} />
      {options.map((o) => (
        <button key={o.value} className="chip" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
          {o.count !== undefined && <span>{o.count}</span>}
        </button>
      ))}
    </div>
  );
}
