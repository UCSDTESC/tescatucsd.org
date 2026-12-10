import { useRef } from "react";
import RichText from "../../components/RichText";
import { CONTAINER, HIGHLIGHT, HIGHLIGHT_ON, SECTION_SPACE } from "../../components/ui";
import { TESC_IN_2025 } from "../../data/accomplishments";
import { useInView } from "../../hooks/useInView";
import BoardFan from "./BoardFan";

// The highlight is drawn like a marker pen: one continuous stroke from the first highlighted letter to the last,
// at a steady speed, when the sentence scrolls into view. Each phrase is one piece of text; the browser treats
// its background as one long strip (cut where the line wraps), so growing the background's width from 0 to
// 100% runs along the first line and carries on at the start of the next.
// Each phrase's time is in proportion to its length (about 30ms a letter), and each starts when the one before ends.
const STROKE = `${HIGHLIGHT} transition-[background-size] ease-linear motion-reduce:transition-none`;
const TIMING = ["duration-[330ms] delay-100", "duration-[240ms] delay-[480ms]", "duration-[870ms] delay-[770ms]"];

/**
 * A phrase of the mission statement with a light turquoise highlight behind it. `drawn` turns the highlight
 * on; `order` is the phrase's place among the highlighted phrases (0, 1, 2), which sets when its stroke starts.
 */
function Highlight({ text, order, drawn }: { text: string; order: number; drawn: boolean }) {
  // bg-transparent removes the yellow that browsers give <mark> by default
  return <mark className={`bg-transparent text-inherit ${STROKE} ${TIMING[order]} ${drawn ? HIGHLIGHT_ON : ""}`}>{text}</mark>;
}

/**
 * TESC's mission statement across the full width in large text, then one sentence about what TESC did in
 * 2025 (set to the right, under the end of the statement), then the "TESC Board" panel.
 */
export default function Mission() {
  const sentence = useRef<HTMLParagraphElement>(null);
  const seen = useInView(sentence, 0.6);

  return (
    <section aria-labelledby="about-heading" className="border-t border-line">
      <div className={`${CONTAINER} ${SECTION_SPACE}`}>
        {/* the sentence itself is the section's content, so its heading is only for screen readers */}
        <h2 id="about-heading" className="sr-only">
          About TESC
        </h2>
        <p ref={sentence} className="font-display text-[clamp(30px,4.6vw,68px)] font-bold leading-[1.12] tracking-[-.01em] text-ink">
          The Triton Engineering Student Council (TESC) empowers UC San Diego engineering students by connecting them with impactful{" "}
          <Highlight text="communities" order={0} drawn={seen} />, <Highlight text="projects" order={1} drawn={seen} />, and{" "}
          <Highlight text="career building opportunities" order={2} drawn={seen} />.
        </p>
        <p className="mt-8 max-w-[56ch] text-[clamp(18px,1.6vw,23px)] leading-[1.5] text-text lg:ml-auto lg:mt-10 [&_strong]:text-ink">
          <RichText text={TESC_IN_2025} />
        </p>
        <BoardFan />
      </div>
    </section>
  );
}
