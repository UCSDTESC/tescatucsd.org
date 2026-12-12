// Opens each page of the site in a test browser and checks what a visitor would read.
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "../App";

/** Opens the site at an address and waits for the page's main heading. Returns the text of the whole page. */
async function open(path: string, heading: string | RegExp) {
  vi.spyOn(console, "error").mockImplementation(() => {}); // the failed (stubbed) events request logs one
  window.history.pushState({}, "", path);
  render(<App />);
  await screen.findByRole("heading", { level: 1, name: heading }, { timeout: 5000 });
  return document.body.textContent ?? "";
}

describe("every address shows its page", () => {
  const pages: [string, string | RegExp][] = [
    ["/", /TESC/],
    ["/about-us", "TESC Board"],
    ["/events", "Events"],
    ["/council-members", "Member Organizations"],
    ["/accomplishments", "Member Organizations"], // the old Accomplishments address opens the Organizations page
    ["/funding", "Funding"],
    ["/no-such-page", "Page not found"],
  ];
  it.each(pages)("%s", async (path, heading) => {
    await open(path, heading);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });
});

describe("the homepage", () => {
  it('names companies under "Our Partners"', async () => {
    const text = await open("/", /TESC/);
    expect(screen.getByRole("heading", { name: "Our Partners" })).toBeTruthy();
    expect(text).not.toMatch(/sponsor|backing|backed by/i);
  });

  it("links to the board and to TESC's email", async () => {
    await open("/", /TESC/);
    expect(screen.getByRole("link", { name: /TESC Board/ }).getAttribute("href")).toBe("/about-us");
    expect(screen.getByRole("link", { name: "Contact TESC" }).getAttribute("href")).toBe("mailto:contact@tescatucsd.org");
  });

  it("has a sample of each other page, with a link to it", async () => {
    await open("/", /TESC/);
    expect(screen.getByRole("link", { name: "See all events" }).getAttribute("href")).toBe("/events");
    expect(screen.getByRole("link", { name: "See all 50+ organizations" }).getAttribute("href")).toBe("/council-members");
    expect(screen.getByRole("link", { name: /^IEEE,/ }).getAttribute("href")).toBe("/council-members?org=IEEE");
    expect(screen.getByRole("link", { name: "Student Travel Fund" }).getAttribute("href")).toBe("/funding#travel-fund");
    expect(screen.getByRole("link", { name: "Student Project Fund" }).getAttribute("href")).toBe("/funding#project-fund");
  });
});

describe("the Member Organizations page", () => {
  it("opens an organization's 2025 results when its logo is pressed, and closes them again", async () => {
    await open("/council-members", "Member Organizations");
    expect(screen.queryByText(/No\. 1 in the US/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /^IEEE,/ }));
    expect(screen.getByRole("heading", { level: 2, name: "IEEE" })).toBeTruthy();
    expect(document.body.textContent).toContain("No. 1 in the US at the ISC Student Cluster Competition");
    fireEvent.click(screen.getByRole("button", { name: "Close IEEE" }));
    expect(screen.queryByRole("heading", { level: 2, name: "IEEE" })).toBeNull();
  });

  it("opens the organization named in the address and preserves unrelated query params when closed", async () => {
    await open("/council-members?utm_source=flyer&org=Triton+Racing", "Member Organizations");
    expect(screen.getByRole("heading", { level: 2, name: "Triton Racing" })).toBeTruthy();
    expect(document.body.textContent).toContain("Race car No. 2 is happening");
    fireEvent.click(screen.getByRole("button", { name: "Close Triton Racing" }));
    expect(window.location.search).toBe("?utm_source=flyer");
  });
});

describe("the Funding page keeps the complete Student Travel Fund text", () => {
  // The IDEA Center and TESC link people straight to this page. Nothing here may be shortened or dropped.
  const headings = [
    "Application & Review Timeline",
    "Important Reimbursement Policies",
    "Required Business Travel Documentation",
    "Application Overview",
    "Section 1: Terms and Conditions",
    "Section 2: Applicant Information",
    "Section 3: Conference / Competition Information",
    "Section 4: Impact & Funding Justification",
    "Other Funding Resources",
    "Student Travel Fund",
    "Student Project Fund",
  ];
  const facts = [
    "$300 to $500",
    "within two (2) weeks of travel",
    "three weeks",
    "Application Review (3-4 weeks)",
    "we do not screen applicants during the summer",
    "itemized receipts",
    "Submitter's UCSD email address (all communications will be sent here)",
    "Number of students from your group attending this event?",
    "Fund manager name and email, if applicable",
    "Anticipated cost",
    "In 2 to 3 sentences, summarize why receiving this funding is important.",
    "We only support domestic travel in the United States at this time and cannot fund travel to other countries.",
    "ECE Undergraduate Travel Fund",
    "Undergraduate Research Conference Travel Funding",
    "Matching Funds (recommended for student organizations)",
    "UC San Diego Student Travel Policies & Procedures (Blink)",
    "Sign in to your UCSD email address to access the form below.",
    "contact@tescatucsd.org",
  ];

  it("has every heading and fact", async () => {
    const text = await open("/funding", "Funding");
    for (const heading of headings) expect(screen.getAllByRole("heading", { name: heading }).length, heading).toBeGreaterThan(0);
    for (const fact of facts) expect(text, fact).toContain(fact);
    expect(text).not.toContain("tescatucasd"); // the old misspelled address
  });

  it("links to the application form and the business travel form", async () => {
    await open("/funding", "Funding");
    const links = [...document.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(links).toContain("https://forms.gle/g6GC2MjhuTgNiB9k7");
    expect(links).toContain("/Funding/Student-Certification-for-Business.pdf");
  });
});
