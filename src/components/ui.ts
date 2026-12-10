// Class names used on more than one page, so buttons and headings look the same everywhere.
// They are plain strings of Tailwind classes: use them as className={BUTTON.solid} or `${CONTAINER} py-16`.

/** The page's side margins and widest width. Put it on the element that holds a section's content. */
export const CONTAINER = "mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14";

/** What every button shares: a pill with bold text, a hover color change and a slight press. */
const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-pill px-6 py-3 font-body text-[16px] font-bold leading-none " +
  "border-[1.5px] transition-[background-color,border-color,color,scale] duration-200 active:scale-[.97] " +
  // an arrow icon inside a button moves a little to the right when the button is pointed at
  "[&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-1 motion-reduce:[&_svg]:transition-none";

/** Buttons. `solid` and `line` are for the page; `onDark` and `lineOnDark` are for the navy and charcoal bands. */
export const BUTTON = {
  solid: `${BUTTON_BASE} border-ink bg-ink text-on-ink hover:border-ink-deep hover:bg-ink-deep`,
  line: `${BUTTON_BASE} border-ink text-ink hover:bg-ink hover:text-on-ink`,
  onDark: `${BUTTON_BASE} border-white bg-white text-navy hover:border-turquoise hover:bg-turquoise`,
  lineOnDark: `${BUTTON_BASE} border-white/70 text-white hover:border-turquoise hover:bg-turquoise hover:text-navy-deep`,
};

/** A text link inside a paragraph: underlined, darker when pointed at. */
export const TEXT_LINK = "font-bold text-ink underline underline-offset-4 decoration-hair hover:decoration-ink active:text-ink-deep";

/**
 * The words at the end of a card that is one big link ("Sign up on the portal"). They look like a text link,
 * so the card reads as clickable without pointing at it. The card's link needs the class `group`.
 */
export const CARD_ACTION =
  "inline-flex items-center gap-1.5 text-[15px] font-bold leading-tight text-ink underline decoration-hair underline-offset-4 " +
  "group-hover:decoration-ink [&_svg]:transition-transform [&_svg]:duration-200 group-hover:[&_svg]:translate-x-1 motion-reduce:[&_svg]:transition-none";

/** A section heading inside a page (the page's own title is PageHeader.tsx). */
export const SECTION_HEADING = "font-display text-[clamp(28px,3vw,44px)] font-bold leading-tight text-ink";

/** A section heading on the homepage, which has no page title above it: as large as a page title. */
export const HOME_HEADING = "font-display text-[clamp(38px,5.3vw,76px)] font-bold leading-[1.02] tracking-[-.01em]";

/** The space above and below a full-width section. */
export const SECTION_SPACE = "py-14 lg:py-[72px]";

/**
 * Full-width colored bands, which break a page into parts. `white` is a white band with a line above and below.
 * `navy` is a dark blue panel with white text; in dark mode a solid blue block would glare against the
 * near-black page, so it becomes a dark surface with an outline.
 */
export const BAND = {
  white: "border-y border-line bg-card",
  navy: "bg-navy text-white dark:bg-soft dark:outline dark:outline-1 dark:outline-line",
};

// The light turquoise highlight behind a few words of a large heading. It is drawn as a band 1.05em tall
// in the middle of the line, which is shorter than any heading's line height. (A plain background color is as
// tall as the font's full box, so on tightly set lines the highlights of two lines would overlap.)
// Add HIGHLIGHT_ON to show it; without it the band has no width.
export const HIGHLIGHT =
  "bg-[linear-gradient(var(--color-turquoise-soft),var(--color-turquoise-soft))] bg-no-repeat bg-[position:0_50%] bg-[length:0%_1.05em]";
export const HIGHLIGHT_ON = "bg-[length:100%_1.05em]";
