import OrgLogo from "../../components/OrgLogo";
import type { Org } from "../../data/content";
import { columnsFor } from "../../utils/orgs";
import { ORG_PANEL_ID } from "./OrgPanel";

/**
 * One member organization in the grid: only its logo, on a tile that is a button. Pressing it opens the
 * organization's panel under its row (`onPick`); `open` is true while that panel is open.
 */
export default function OrgTile({ org, open, onPick }: { org: Org; open: boolean; onPick: (org: Org) => void }) {
  return (
    <li className={`h-24 sm:h-28 ${columnsFor(org) === 2 ? "col-span-2" : ""}`}>
      <button
        type="button"
        className="group block size-full rounded-md"
        aria-expanded={open}
        aria-controls={open ? ORG_PANEL_ID : undefined}
        aria-label={`${org.acronym}, ${org.name}`}
        title={org.name}
        onClick={() => onPick(org)}
      >
        {/* the picked tile has a thick line around it. The line is outside the tile, on the page's own color,
            because some tiles are dark blue themselves and a line inside them would not show */}
        <OrgLogo org={org} className={open ? "outline-[3px] outline-offset-2 outline-ink" : ""} />
      </button>
    </li>
  );
}
