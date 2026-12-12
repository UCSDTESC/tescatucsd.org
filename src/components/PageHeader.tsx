import type { ReactNode } from "react";
import { CONTAINER } from "./ui";

/**
 * The top of every page except the homepage: the page's title and one or two sentences under it.
 * The title is the page's only <h1> and says what the page is ("Member Organizations").
 */
export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className={`${CONTAINER} pb-8 pt-12 lg:pb-9 lg:pt-16`}>
      <h1 className="font-display text-[clamp(40px,5.4vw,76px)] font-bold leading-[1.02] text-ink">{title}</h1>
      {children && <p className="mt-5 max-w-[62ch] text-[clamp(17px,1.35vw,20px)] leading-relaxed text-text">{children}</p>}
    </header>
  );
}
