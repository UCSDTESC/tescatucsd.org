// The two funds in a few words, for the homepage's Funding section. The full text of each is on the
// Funding page (travelFund.ts and projectFund.ts); `to` is that fund's part of the page.
// This file does not import those two, so the homepage does not download the whole policy text.

import type { RichText } from "./richText";

/** Each fund: its name, one sentence about it (the bold words are the fact to notice), and its part of the Funding page. */
export const FUNDS: { name: string; about: RichText; to: string }[] = [
  {
    name: "Student Travel Fund",
    about: [
      { text: "Typically " },
      { text: "$300 to $500", bold: true },
      { text: " back for a conference or competition trip. Apply at least 4 weeks before you travel." },
    ],
    to: "/funding#travel-fund",
  },
  {
    name: "Student Project Fund",
    about: [
      { text: "Reimbursement for the " },
      { text: "hardware, materials and software", bold: true },
      { text: " of an engineering project, on your own or with a team." },
    ],
    to: "/funding#project-fund",
  },
];

/** What both funds have in common. */
export const FUNDS_NOTE = "Both funds are for Jacobs School of Engineering undergraduates. You pay first and TESC reimburses you.";
