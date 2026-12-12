import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Chips from "../../components/Chips";
import Icon from "../../components/Icon";
import PageHeader from "../../components/PageHeader";
import { CONTAINER } from "../../components/ui";
import { ORGS, ORG_CATEGORIES, countInCategory, type Org, type OrgCategory } from "../../data/content";
import { useFadeOnChange } from "../../hooks/useFadeOnChange";
import { ORG_PARAM } from "../../utils/orgs";
import OrgGrid from "./OrgGrid";

type CategoryFilter = "All" | OrgCategory;

/** The department chips with the number of organizations in each. The list of organizations never changes, so this is worked out once. */
const DEPARTMENTS = ORG_CATEGORIES.map((name) => ({ value: name, label: name, count: name === "All" ? ORGS.length : countInCategory(name) }));

/** "1 organization", "12 organizations", or a hint when nothing matches. */
function countLine(count: number, query: string) {
  if (count === 0) return query ? `No organization matches "${query}". A shorter name, or the All filter, shows more.` : "No organization matches these filters.";
  return count === 1 ? "1 organization" : `${count} organizations`;
}

/**
 * The Member Organizations page (/council-members): every organization on TESC's council as a grid of logos.
 * The chips filter by department, the checkbox keeps only organizations with 2025 results, and the search
 * box filters by name. Pressing a logo opens that organization's panel (its links
 * and its 2025 results) under the logo's row. The open organization is named in the address
 * (/council-members?org=IEEE), so a link can open one: the homepage's logos do.
 */
export default function Organizations() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [resultsOnly, setResultsOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [params, setParams] = useSearchParams();
  const grid = useFadeOnChange<HTMLDivElement>(`${category} ${resultsOnly}`);

  const term = query.trim().toLowerCase();

  function matches(org: Org) {
    const inCategory = category === "All" || org.categories.includes(category);
    const hasResults = !resultsOnly || Boolean(org.results);
    const inSearch = !term || `${org.acronym} ${org.name}`.toLowerCase().includes(term);
    return inCategory && hasResults && inSearch;
  }

  const shown = ORGS.filter(matches);
  const picked = shown.find((org) => org.acronym === params.get(ORG_PARAM));

  /** Opens an organization's panel. Picking the open one again closes it. */
  function handlePick(org: Org) {
    // Keep any unrelated query params intact, and use `replace` so picking logos does not pile up Back history.
    const next = new URLSearchParams(params);
    if (org === picked) next.delete(ORG_PARAM);
    else next.set(ORG_PARAM, org.acronym);
    setParams(next, { replace: true });
  }

  return (
    <>
      <PageHeader title="Member Organizations">Pick a logo to see the organization's links and its 2025 results.</PageHeader>

      <section className={`${CONTAINER} pb-14 lg:pb-16`} aria-label="Organizations">
        <Chips label="Filter by department" options={DEPARTMENTS} value={category} onChange={setCategory} />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-[15px] font-bold text-text">
            <input type="checkbox" className="size-[18px] cursor-pointer accent-ink" checked={resultsOnly} onChange={(event) => setResultsOnly(event.target.checked)} />
            Only organizations with 2025 results
          </label>
          <label className="flex w-full items-center gap-3 text-[15px] font-bold text-text sm:w-auto">
            <span className="shrink-0">Search by name</span>
            <span className="relative block min-w-0 flex-1 sm:w-[260px] sm:flex-none">
              <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 size-[17px] -translate-y-1/2 text-mute" />
              <input
                className="w-full rounded-pill border border-line bg-card py-2.5 pl-11 pr-4 text-[16px] font-normal text-text transition-colors duration-200 hover:border-ink focus:border-ink"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </span>
          </label>
        </div>

        {/* The number of organizations shown is read out by screen readers. It is only drawn when nothing matches. */}
        <p aria-live="polite" className={shown.length === 0 ? "mt-6 text-[16px] font-bold text-text" : "sr-only"}>
          {countLine(shown.length, query.trim())}
        </p>

        <div ref={grid} className="mt-6">
          <OrgGrid orgs={shown} picked={picked} onPick={handlePick} />
        </div>
      </section>
    </>
  );
}
