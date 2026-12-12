import type { ReactNode } from "react";
import { TEXT_LINK } from "./ui";

/**
 * A link inside a sentence. An email link (`mailto:`) and a link to a part of this page (`#...`) open in place;
 * every other link opens in a new tab, so the reader does not lose the page they are on.
 */
export default function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const staysHere = href.startsWith("mailto:") || href.startsWith("#");
  return (
    <a href={href} className={TEXT_LINK} target={staysHere ? undefined : "_blank"} rel={staysHere ? undefined : "noreferrer"}>
      {children}
    </a>
  );
}
