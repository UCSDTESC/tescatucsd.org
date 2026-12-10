import type { ClubWins } from "../../data/accomplishments";

/** A sentence with every number in it ("200+", "$5,000+", "73") made bold, so the figures stand out. */
function boldNumbers(text: string) {
  // split() with a capturing group keeps the numbers: they are the odd items of the list
  return text.split(/(\$?\d[\d,]*\+?)/).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}

/**
 * What one organization achieved in 2025 (src/data/accomplishments.ts), written like the start of an
 * article: "In 2025:" and its biggest result in large type, then its other results as one paragraph.
 * The opening words name the team only when the results are one team's ("IEEE Supercomputing in 2025:"),
 * because the organization's name is already beside its logo.
 */
export default function OrgResults({ results }: { results: ClubWins }) {
  return (
    <div>
      <h3 className="max-w-[30ch] text-[clamp(24px,2.5vw,36px)] font-bold leading-[1.16] tracking-[-.01em] text-ink">
        <span className="text-mute">{results.team ? `${results.team} in 2025:` : "In 2025:"}</span> {results.headline}
      </h3>
      <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.65] text-text">{boldNumbers(results.more.join(" "))}</p>
    </div>
  );
}
