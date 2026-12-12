import { TEXT_LINK } from "../../components/ui";
import type { Org } from "../../data/content";
import { CONTACT_EMAIL } from "../../data/links";
import { useOrgGridColumns } from "../../hooks/useOrgGridColumns";
import { columnsFor } from "../../utils/orgs";
import { packRows } from "../../utils/packRows";
import OrgPanel from "./OrgPanel";
import OrgTile from "./OrgTile";

/** The grid's class for each number of columns that useOrgGridColumns() can return. */
const GRID_COLUMNS = { 3: "grid-cols-3", 4: "grid-cols-4", 6: "grid-cols-6", 8: "grid-cols-8" };

/** The note at the end needs at least this many free columns to share the last row with logos. */
const NOTE_MIN_COLUMNS = 4;

/** How many columns the organizations in `row` take together. */
function columnsUsed(row: Org[]) {
  return row.reduce((used, org) => used + columnsFor(org), 0);
}

/**
 * The grid of organization logos. A wide logo takes two columns. The rows are worked out here (packRows),
 * so that the picked organization's panel can be put right under the row its logo is in.
 * The grid ends with a note for clubs that are missing; it takes what is left of the last row when there
 * is room, so the row is not left half empty.
 * `picked` is the organization whose panel is open, if any; `onPick` opens another one, or closes the open one.
 */
export default function OrgGrid({ orgs, picked, onPick }: { orgs: Org[]; picked?: Org; onPick: (org: Org) => void }) {
  const columns = useOrgGridColumns();
  const rows = packRows(orgs, columns, columnsFor);

  const free = columns - columnsUsed(rows[rows.length - 1] ?? []);
  const noteSharesRow = free >= NOTE_MIN_COLUMNS;

  /** The picked organization's panel, for the row its logo is in. */
  function panelUnder(row: Org[]) {
    if (!picked || !row.includes(picked)) return [];
    // the middle of the picked logo, counted in columns from the left edge of the grid
    const middle = columnsUsed(row.slice(0, row.indexOf(picked))) + columnsFor(picked) / 2;
    return [<OrgPanel key="panel" org={picked} pointAt={middle / columns} onClose={() => onPick(picked)} />];
  }

  return (
    // --gap is the space between tiles; the panel reads it to aim its point at the picked logo
    <ul className={`grid gap-(--gap) [--gap:10px] sm:[--gap:12px] ${GRID_COLUMNS[columns]}`}>
      {rows.flatMap((row) => [...row.map((org) => <OrgTile key={org.acronym} org={org} open={org === picked} onPick={onPick} />), ...panelUnder(row)])}
      <li
        className={`flex items-center text-[16px] leading-relaxed text-text ${noteSharesRow ? "pl-4 sm:pl-6" : "mt-4"}`}
        // how many columns are free in the last row depends on the logos shown and the window's width
        style={{ gridColumn: `span ${noteSharesRow ? free : columns}` }}
      >
        <p className="max-w-[52ch]">
          Is your club on the council but missing here, or listed with an old logo or link? Email{" "}
          <a className={TEXT_LINK} href={`mailto:${CONTACT_EMAIL}?subject=Organization%20listing`}>
            {CONTACT_EMAIL}
          </a>{" "}
          and we'll fix it.
        </p>
      </li>
    </ul>
  );
}
