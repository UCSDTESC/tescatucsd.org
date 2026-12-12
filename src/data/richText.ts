// A sentence that has bold words or links in it. Data files hold no JSX, so such a sentence is written as
// a list of pieces, and src/components/RichText.tsx draws it.

/**
 * One piece of a sentence. A sentence with bold words or a link in it is a list of these pieces, in order.
 * `bold` draws the piece in bold. `href` makes it a link (a web address, or `mailto:` plus an email address).
 */
export type RichPart = { text: string; bold?: true; href?: never } | { text: string; href: string; bold?: never };

/** A sentence: plain text, or a list of pieces when some words are bold or linked. */
export type RichText = string | RichPart[];
