import type { ReactNode } from "react";
import { HOME_HEADING } from "../../components/ui";

/**
 * The top of a homepage section: its heading on the left and, on the right, a button to the page with more (`children`, optional).
 * `id` is the heading's id, which the section points to with aria-labelledby.
 */
export default function SectionHeader({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-5 lg:mb-10">
      <h2 id={id} className={`${HOME_HEADING} text-ink`}>
        {title}
      </h2>
      {children}
    </div>
  );
}
