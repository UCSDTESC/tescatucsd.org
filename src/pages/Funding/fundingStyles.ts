// Class names shared by the parts of the Funding page. It is a policy document: one readable column of text.

/** A paragraph: at most about 72 letters wide, which is comfortable to read. */
export const PARAGRAPH = "max-w-[84ch] text-[17px] leading-[1.7] text-text";

/** The heading of one part of the Student Travel Fund policy. */
export const POLICY_HEADING = "font-display text-[clamp(24px,2.3vw,32px)] font-bold leading-tight text-ink";

/** A smaller heading under a policy heading. */
export const SUB_HEADING = "font-display text-[21px] font-bold leading-snug text-ink";

/** A bulleted list. The bullets are the same blue as the headings. */
export const BULLET_LIST = `${PARAGRAPH} list-disc space-y-2 pl-6 marker:text-ink`;

/** A numbered list. The numbers are the same blue as the headings. */
export const NUMBER_LIST = `${PARAGRAPH} list-decimal space-y-3 pl-6 marker:font-bold marker:text-ink`;

/** A box that makes one important fact stand out: a lighter background and a blue line on its left. */
export const NOTE_BOX = "max-w-[88ch] rounded-r-sm border-l-[3px] border-ink bg-soft px-5 py-4";

/** A fund in a few sentences, in the narrow column beside its full text. The bold words are in the headings' blue. */
export const SUMMARY = "text-[18px] leading-[1.6] text-text [&_strong]:text-ink";

/**
 * One part of the page that "On this page" links to. `scroll-mt-24` leaves room above the heading
 * when the page jumps to it, so the pinned nav bar does not cover it.
 */
export const PAGE_PART = "scroll-mt-24";
