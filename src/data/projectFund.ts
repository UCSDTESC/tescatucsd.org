// Facts about the TESC Student Project Fund, used by the Funding page and the homepage.
// They are copied from the application form below. If the form changes, update this file.

import type { RichText } from "./richText";

/** The public link to the "TESC Student Project Fund Application" Google Form. */
export const PROJECT_FUND_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdIUfG-b5hgbbsdXzWwa7_tSieR6LFITGDop93DSN72Oc2Szw/viewform";

export const PROJECT_FUND_CONTACT = "board@tescatucsd.org";

/** The expense types the form lets applicants choose. */
export const PROJECT_FUND_EXPENSES = [
  "Hardware and electronic components",
  "Prototyping and fabrication materials",
  "Software licenses and subscriptions",
  "Cloud computing and development services",
  "Physical or digital storage",
];

/** How an application moves from start to reimbursement, as the Funding page lists it. */
export const PROJECT_FUND_STEPS = [
  {
    title: "Apply",
    detail:
      "Fill out the application form. It asks about you, your project, and your funding request, including an itemized breakdown of the expenses and a link to quotes or product listings.",
  },
  {
    title: "Application review",
    detail:
      "TESC reviews applications on a rolling basis, usually within three to four weeks. A neutral officer who is not part of your student organization reviews your application.",
  },
  {
    title: "Buy and build",
    detail:
      "Once your application is approved, pay for the approved expenses yourself. Keep itemized receipts and proof of payment for every purchase.",
  },
  {
    title: "Reimbursement",
    detail:
      "Reimbursement starts only after your project is finished with tangible results, such as images, videos or a writeup. Submit them with your receipts and proof of payment.",
  },
];

/** What every applicant must agree to on the form. */
export const PROJECT_FUND_RULES = [
  "This is a reimbursement program. You pay for purchases yourself first.",
  "You must be enrolled in a UCSD program both when you buy and when you are reimbursed.",
  "Funding is not guaranteed until TESC approves your application.",
  "TESC reimburses only the approved expenses, up to the amount awarded.",
  "Itemized receipts and proof of payment are required.",
  "Reimbursement can start only after your project is finished with tangible results.",
  "Purchases in a currency other than US dollars are converted at the mid-market exchange rate on the date of the receipt.",
  "The expenses you submit must not be reimbursed by another funding source.",
];

/**
 * The fund in two sentences, shown beside the full text. It only repeats facts from above:
 * if the form changes, change these sentences too.
 */
export const PROJECT_FUND_SUMMARY: RichText = [
  { text: "Covers the hardware, materials, software, cloud services and storage of an engineering project, for Jacobs School of Engineering undergraduates alone or as a team. TESC usually reviews an application " },
  { text: "within three to four weeks", bold: true },
  { text: " and reimburses you " },
  { text: "after the project is finished", bold: true },
  { text: " with tangible results." },
];
