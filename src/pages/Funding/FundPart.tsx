import type { ReactNode } from "react";
import { PAGE_PART, POLICY_HEADING } from "./fundingStyles";

/**
 * One part of a fund's text: a heading, then the text. Empty room, not a line, sets it apart from the part before.
 * `id` is given to a part that "On this page" links to.
 */
export default function FundPart({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={`${PAGE_PART} mt-12 first:mt-0 lg:mt-14`}>
      <h3 className={POLICY_HEADING}>{title}</h3>
      {children}
    </section>
  );
}
