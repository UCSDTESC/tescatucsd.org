import Icon from "../../components/Icon";
import { BAND, BUTTON } from "../../components/ui";
import { JOIN_URL } from "../../data/links";

/**
 * How to join the board: a dark blue panel at the end of the list of teams, so it is not missed.
 * `className` places it among the teams (see BoardList.tsx).
 */
export default function JoinPanel({ className = "" }: { className?: string }) {
  return (
    <aside aria-labelledby="join-heading" className={`flex flex-col items-start justify-between gap-8 rounded-lg px-6 py-8 sm:px-10 sm:py-10 ${BAND.navy} ${className}`}>
      <div>
        <h2 id="join-heading" className="font-display text-[clamp(32px,3.6vw,52px)] font-bold leading-[1.02]">
          Joining the Board
        </h2>
        <p className="mt-4 max-w-[46ch] text-[clamp(17px,1.35vw,20px)] leading-relaxed text-white/85">TESC takes new committee members every quarter.</p>
      </div>
      <a className={BUTTON.onDark} href={JOIN_URL} target="_blank" rel="noreferrer">
        Open the application form <Icon name="arrow" className="size-[18px]" />
      </a>
    </aside>
  );
}
