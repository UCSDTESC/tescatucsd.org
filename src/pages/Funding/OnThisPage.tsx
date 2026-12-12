import { TRAVEL_FUND_SECTIONS } from "../../data/travelFund";

/** The parts of the Funding page, in order. Each `id` matches that part's <section>. */
const PARTS = [...Object.values(TRAVEL_FUND_SECTIONS), { id: "project-fund", title: "Student Project Fund" }];

/**
 * The list of the page's headings. Each one jumps to its part of the page.
 * `className` places it (the Student Travel Fund's column keeps it in view while the reader scrolls).
 */
export default function OnThisPage({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="On this page" className={className}>
      <p className="text-[17px] font-bold text-text">On this page</p>
      <ul className="mt-1.5">
        {PARTS.map((part) => (
          <li key={part.id}>
            <a
              href={`#${part.id}`}
              className="block py-1.5 text-[15px] font-bold leading-snug text-ink underline decoration-hair underline-offset-4 transition-colors duration-200 hover:decoration-ink active:text-ink-deep"
            >
              {part.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
