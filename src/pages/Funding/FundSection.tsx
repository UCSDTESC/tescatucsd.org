import type { ReactNode } from "react";
import { PAGE_PART } from "./fundingStyles";

/**
 * One fund on the Funding page: its name under a dark blue line, then a narrow column (`rail`: the fund in
 * a few sentences and the apply button) beside the full text (`children`). On phones the rail is above the text.
 * `id` is the address of this part of the page: /funding#travel-fund.
 */
export default function FundSection({ id, title, rail, children }: { id: string; title: string; rail: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`${PAGE_PART} border-t-2 border-ink pt-8 lg:pt-10`}>
      <h2 id={`${id}-heading`} className="font-display text-[clamp(32px,3.4vw,48px)] font-bold leading-[1.05] text-ink">
        {title}
      </h2>
      <div className="mt-8 grid gap-x-14 gap-y-10 lg:mt-10 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside aria-label={`${title} at a glance`}>{rail}</aside>
        <div>{children}</div>
      </div>
    </section>
  );
}
