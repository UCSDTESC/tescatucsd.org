import { useRef } from "react";
import Icon from "../../components/Icon";
import OrgLogo from "../../components/OrgLogo";
import TextLink from "../../components/TextLink";
import type { Org } from "../../data/content";
import { useScrollIntoView } from "../../hooks/useScrollIntoView";
import OrgResults from "./OrgResults";

/** The id of the open panel. The picked logo's button points to it. */
export const ORG_PANEL_ID = "org-panel";

/** The organization's logo, its acronym and its full name. */
function Identity({ org }: { org: Org }) {
  return (
    <div className="flex items-center gap-5">
      <span className="size-24 shrink-0">
        <OrgLogo org={org} decorative />
      </span>
      <div>
        <h2 className="text-[clamp(30px,2.8vw,40px)] font-bold leading-[1.05] text-ink">{org.acronym}</h2>
        {/* some organizations go by their full name only ("Triton Racing"): it is not written twice */}
        {org.name !== org.acronym && <p className="mt-1.5 text-[16px] leading-snug text-mute">{org.name}</p>}
      </div>
    </div>
  );
}

/** Links to the organization's website and Instagram, each only if it has one. They open in a new tab. */
function Links({ org }: { org: Org }) {
  return (
    <p className="flex flex-wrap gap-x-7 gap-y-2 text-[17px]">
      {org.website && (
        <TextLink href={org.website}>
          Website <Icon name="external" className="mb-0.5 inline size-[15px]" />
        </TextLink>
      )}
      {org.instagram && (
        <TextLink href={org.instagram}>
          Instagram <Icon name="external" className="mb-0.5 inline size-[15px]" />
        </TextLink>
      )}
    </p>
  );
}

/**
 * The panel that opens under a row of the logo grid for the picked organization: its name and links, and
 * its 2025 results if it has any. It is one full-width item of the grid's list, between two lines, with a
 * small point on the upper line that points at the picked logo.
 * `pointAt` says where that logo's middle is, as a part of the grid's width counted in columns (0.5 = the
 * middle of the grid). When the panel opens below the bottom of the window, the page scrolls just far
 * enough to show it.
 */
export default function OrgPanel({ org, pointAt, onClose }: { org: Org; pointAt: number; onClose: () => void }) {
  const panel = useRef<HTMLLIElement>(null);
  useScrollIntoView(panel, org.acronym);

  return (
    // scroll-mt keeps the panel out from under the pinned nav bar when the page scrolls to it
    <li ref={panel} id={ORG_PANEL_ID} className="relative col-span-full my-2 scroll-mb-6 scroll-mt-24 border-y-2 border-ink py-7 sm:py-9">
      {/* The point: a small square turned 45 degrees, half above the line, in the page's color with the line's
          color on its two upper sides. --gap is the grid's gap (OrgGrid.tsx); a column and its gap make up
          (100% + gap) / columns of the width, so the logo's middle is at that times its place, less half a gap. */}
      <span
        aria-hidden="true"
        className="absolute -top-[9px] size-4 -translate-x-1/2 rotate-45 border-l-2 border-t-2 border-ink bg-page"
        style={{ left: `calc((100% + var(--gap)) * ${pointAt} - var(--gap) / 2)` }}
      />
      {/* the room on the right (pr-14) is for the close button */}
      <div className="pr-14">
        {org.results ? (
          <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="flex flex-col items-start gap-5">
              <Identity org={org} />
              <p className="max-w-[44ch] text-[17px] leading-relaxed text-text">{org.results.does}</p>
              <Links org={org} />
            </div>
            <OrgResults results={org.results} />
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-x-14 gap-y-5">
            <Identity org={org} />
            <Links org={org} />
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label={`Close ${org.acronym}`}
        className="absolute right-0 top-6 grid size-10 place-items-center rounded-pill border-[1.5px] border-ink text-ink transition-[background-color,color,scale] duration-200 hover:bg-ink hover:text-on-ink active:scale-[.94] sm:top-8"
      >
        <Icon name="close" className="size-[18px]" />
      </button>
    </li>
  );
}
