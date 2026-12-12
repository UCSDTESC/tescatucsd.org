// The complete text of the Student Travel Fund policy, shown on the Funding page.
// The IDEA Center and TESC link straight to that page, so this text must stay complete:
// do not summarize, shorten or merge it (see CONTRIBUTING.md).

import type { RichText } from "./richText";

/** Where applicants send questions about the Student Travel Fund. */
export const TRAVEL_FUND_EMAIL = "contact@tescatucsd.org";

/** The application: a Google Form that needs a UCSD sign-in. */
export const TRAVEL_FUND_FORM_URL = "https://forms.gle/g6GC2MjhuTgNiB9k7";

/** The "Student Certification for Business Travel" form, a PDF in public/Funding/. */
export const BUSINESS_TRAVEL_FORM_URL = "/Funding/Student-Certification-for-Business.pdf";

export const MATCHING_FUNDS_URL = "https://jacobsschool.ucsd.edu/idea/resources/matching-funds";

/** UC San Diego's own student travel rules, on Blink. */
export const BLINK_STUDENT_TRAVEL_URL =
  "https://blink.ucsd.edu/travel/travel-policy-procedures/register-travelers/student-travel.html";

/** Section ids and titles shared by TravelFund.tsx and the "On this page" navigation (OnThisPage.tsx). */
export const TRAVEL_FUND_SECTIONS = {
  about: { id: "about-travel-fund", title: "About the Student Travel Fund" },
  timeline: { id: "timeline", title: "Application & Review Timeline" },
  policies: { id: "policies", title: "Important Reimbursement Policies" },
  documentation: { id: "documentation", title: "Required Business Travel Documentation" },
  application: { id: "application", title: "Application Overview" },
  otherFunding: { id: "other-funding", title: "Other Funding Resources" },
} as const;

/** "Application & Review Timeline": the four steps, in order. */
export const TRAVEL_FUND_TIMELINE: RichText[] = [
  [{ text: "Submit an Application:", bold: true }, { text: " Use the Google Form linked at the bottom of this page." }],
  [
    { text: "Application Review (3-4 weeks):", bold: true },
    {
      text: " TESC reviews applications on a rolling basis. However, please leave at least 4 weeks for the review process as we cannot guarantee a response for travel happening earlier than that. If you do not receive an email within ",
    },
    { text: "three weeks", bold: true },
    { text: ", please follow up at " },
    { text: TRAVEL_FUND_EMAIL, href: `mailto:${TRAVEL_FUND_EMAIL}` },
    { text: " and we will finish reviewing your application as soon as possible." },
  ],
  [
    { text: "Acceptance Notification:", bold: true },
    {
      text: " If your application is accepted, you will receive a follow-up email indicating approval and it will include a link to the ",
    },
    { text: "Post-Travel Form", bold: true },
    { text: "." },
  ],
  [
    { text: "Post-Travel Reimbursement:", bold: true },
    { text: " After traveling to your event, you must complete and submit the mandatory Post-Travel Form " },
    { text: "within two (2) weeks of travel", bold: true },
    { text: " and upload your " },
    { text: "itemized receipts", bold: true },
    { text: " and " },
    { text: "proof of payment", bold: true },
    {
      text: " for all expenses you wish to be reimbursed. Requests received after this deadline will not be processed, and the award will be forfeited. Reimbursements are processed only after travel has occurred and documentation is submitted.",
    },
  ],
];

/** "Important Reimbursement Policies": the three points. */
export const TRAVEL_FUND_POLICIES: RichText[] = [
  [
    { text: "This is a reimbursement program.", bold: true },
    { text: " Students should expect to pay out-of-pocket initially and submit receipts for reimbursement." },
  ],
  [
    { text: "Typical reimbursements range from " },
    { text: "$300 to $500", bold: true },
    { text: ", depending on documented expenses and available funds." },
  ],
  [
    { text: "If you are applying as part of a student organization,", bold: true },
    { text: " note that student organizations applying for Student Travel Funds are not eligible for " },
    { text: "Matching Funds", href: MATCHING_FUNDS_URL },
    { text: " within the same academic year." },
  ],
];

/** "Notes on completing the form": about the Student Certification for Business Travel form. */
export const BUSINESS_TRAVEL_FORM_NOTES: RichText[] = [
  [
    { text: "Faculty signature section:", bold: true },
    {
      text: " If you are not applying as part of a lab or research group and are not under a faculty advisor, feel free to leave this section blank.",
    },
  ],
  [
    { text: "Chart String Information (Fund, Financial Unit, Function, Project, Task):", bold: true },
    { text: " If you are not applying under a faculty or lab, it is okay to leave these fields blank." },
  ],
];

/** "Application Overview": the four sections of the Google Form, with every question. */
export const TRAVEL_FUND_APPLICATION: { title: string; items: RichText[] }[] = [
  {
    title: "Section 1: Terms and Conditions",
    items: [
      [
        {
          text: "Note that this is a reimbursement program. Students should expect to pay out-of-pocket initially and submit receipts for reimbursement. Typical reimbursements range from ",
        },
        { text: "$300 to $500", bold: true },
        { text: " depending on documented expenses and available funds." },
      ],
      [
        {
          text: "If you are applying as part of a student organization, note that student organizations applying for Student Travel Funds are not eligible for Matching Funds within the same academic year.",
          bold: true,
        },
      ],
      "We only support domestic travel in the United States at this time and cannot fund travel to other countries.",
    ],
  },
  {
    title: "Section 2: Applicant Information",
    items: [
      "Student Organization you are applying as part of, if applicable",
      "Submitter's first name",
      "Submitter's last name",
      "Submitter's UCSD email address (all communications will be sent here)",
      "Engineering Department Name",
      "Number of students from your group attending this event? Write 1 if you are the only attendee or sole applicant.",
      "Have you applied for Travel Funds before?",
      "Are you applying under a lab or research group with a Faculty Advisor?",
      "Faculty Advisor name and email, if applicable",
      "Fund manager name and email, if applicable",
    ],
  },
  {
    title: "Section 3: Conference / Competition Information",
    items: [
      "Name of conference or competition",
      "Location of event",
      "Quarter when event will be held",
      "Start date of event",
      "End date of event",
      "Anticipated cost",
    ],
  },
  {
    title: "Section 4: Impact & Funding Justification",
    items: [
      "What is your purpose for attending this event? Describe if you are representing, competing, or holding a leadership role.",
      "How does attending this conference or competition support your academic and professional development?",
      "How will your participation benefit your research group, student organization, or the broader UCSD engineering community?",
      "In 2 to 3 sentences, summarize why receiving this funding is important.",
    ],
  },
];

/** "Other Funding Resources": other places to ask for money. */
export const OTHER_FUNDING_RESOURCES: { label: string; href: string }[] = [
  {
    label: "ECE Undergraduate Travel Fund",
    href: "https://www.ece.ucsd.edu/undergraduate/undergraduate-student-life/travel-fund",
  },
  {
    label: "Undergraduate Research Conference Travel Funding",
    href: "https://ugresearch.ucsd.edu/conferences/travel-funding.html",
  },
  { label: "Matching Funds (recommended for student organizations)", href: MATCHING_FUNDS_URL },
  { label: "UC San Diego Student Travel Policies & Procedures (Blink)", href: BLINK_STUDENT_TRAVEL_URL },
];

/**
 * The policy in three sentences, shown beside the full text. It only repeats facts from the text above:
 * if the policy changes, change these sentences too.
 */
export const TRAVEL_FUND_SUMMARY: RichText = [
  { text: "TESC typically reimburses " },
  { text: "$300 to $500", bold: true },
  { text: " of a trip's transportation, hotel, and conference or registration fees. Apply " },
  { text: "at least 4 weeks", bold: true },
  { text: " before you travel, and submit the Post-Travel Form with itemized receipts and proof of payment " },
  { text: "within 2 weeks", bold: true },
  { text: " of traveling. Travel inside the United States only." },
];
