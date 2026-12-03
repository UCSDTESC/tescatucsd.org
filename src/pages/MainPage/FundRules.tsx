// The full rules of the two TESC funds. They open under the homepage's funding section (HomeFunding.tsx, /funding).
import type { ReactNode } from "react";
import businessTravelFormLink from "/Funding/Student-Certification-for-Business.pdf";
import { PROJECT_FUND_CONTACT, PROJECT_FUND_EXPENSES, PROJECT_FUND_RULES, PROJECT_FUND_STEPS } from "../FundingPage/project-fund-info";

const TRAVEL_CONTACT = "contact@tescatucsd.org";
const LINKS = {
  eceTravel: "https://www.ece.ucsd.edu/undergraduate/undergraduate-student-life/travel-fund",
  researchTravel: "https://ugresearch.ucsd.edu/conferences/travel-funding.html",
  matchingFunds: "https://jacobsschool.ucsd.edu/idea/resources/matching-funds",
  blinkTravel: "https://blink.ucsd.edu/travel/travel-policy-procedures/register-travelers/student-travel.html",
};

const Mail = ({ to }: { to: string }) => <a href={`mailto:${to}`}>{to}</a>;
const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

export function TravelFund() {
  return (
    <div className="fund-layout">
      <div className="fund-text">
        <p className="fund-lede">
          The Student Travel Fund helps Jacobs School of Engineering undergraduates go to conferences and competitions. It covers
          transportation, hotel costs, and conference or registration fees. The money comes from the Jacobs School Ring Ceremony, and
          this year TESC runs the applications and reviews them.
        </p>

        <section>
          <h3>How it works</h3>
          <p>
            <b>Apply</b> with the Google Form. Leave at least four weeks before you travel: TESC reviews applications as they come in,
            which takes three to four weeks, and can't promise an answer for earlier trips. No email after three weeks? Write to{" "}
            <Mail to={TRAVEL_CONTACT} /> and the review will be finished as soon as possible.
          </p>
          <p>
            <b>If you are approved,</b> you get an email with a link to the Post-Travel Form.
          </p>
          <p>
            <b>After the trip,</b> send the Post-Travel Form within two weeks, with itemized receipts and proof of payment for every
            expense you want paid back. Requests after the two weeks are not processed and the award is lost. Money is paid back only
            after the trip, once your documents are in.
          </p>
          <p className="fund-note">
            TESC doesn't review applications over the summer. If you are traveling in the summer, apply before the end of the
            previous school year.
          </p>
        </section>

        <section>
          <h3>Reimbursement rules</h3>
          <ul>
            <li>This is a reimbursement program: you pay for everything first and send receipts afterward.</li>
            <li>Most reimbursements are $300 to $500, depending on your documented expenses and the money available.</li>
            <li>Only trips within the United States are funded.</li>
            <li>
              A student organization that gets Student Travel Funds can't get <Out href={LINKS.matchingFunds}>Matching Funds</Out> in the
              same school year.
            </li>
          </ul>
        </section>

        <section>
          <h3>Business travel form</h3>
          <p>
            The Dean's Office records your trip as business travel. Fill out the{" "}
            <Out href={businessTravelFormLink}>Student Certification for Business Travel form</Out>, upload it to Google Drive, and put a
            public link to it in your application.
          </p>
          <ul>
            <li>Not in a lab or under a faculty advisor? Leave the faculty signature blank.</li>
            <li>
              Not applying under a faculty member or lab? Leave the chart string fields (Fund, Financial Unit, Function, Project, Task)
              blank.
            </li>
          </ul>
          <p>
            UC San Diego's own rules for student travel are on <Out href={LINKS.blinkTravel}>this Blink page</Out>.
          </p>
        </section>

        <section>
          <h3>What the form asks</h3>
          <details>
            <summary>About you</summary>
            <p>
              Your student organization (if any), your name and UCSD email, your engineering department, how many students from your
              group are going, whether you have applied before, and your faculty advisor and fund manager if you are applying under a
              lab.
            </p>
          </details>
          <details>
            <summary>The event</summary>
            <p>Its name and location, the quarter, the start and end dates, and what you expect it to cost.</p>
          </details>
          <details>
            <summary>Why it matters</summary>
            <p>
              Why you are going (representing, competing or leading), how it helps your studies and career, how it helps your lab,
              organization or the engineering community, and two or three sentences on why the funding is important to you.
            </p>
          </details>
        </section>

        <section>
          <h3>Other funding</h3>
          <ul>
            <li>
              <Out href={LINKS.eceTravel}>ECE Undergraduate Travel Fund</Out>
            </li>
            <li>
              <Out href={LINKS.researchTravel}>Undergraduate Research Conference Travel Funding</Out>
            </li>
            <li>
              <Out href={LINKS.matchingFunds}>Matching Funds</Out>, best for student organizations
            </li>
          </ul>
        </section>
      </div>

    </div>
  );
}

export function ProjectFund() {
  return (
    <div className="fund-layout">
      <div className="fund-text">
        <p className="fund-lede">
          The Student Project Fund helps Jacobs School of Engineering undergraduates pay for engineering and technical projects, on
          their own or as part of a student organization or team.
        </p>

        <section>
          <h3>What it covers</h3>
          <ul>
            {PROJECT_FUND_EXPENSES.map((expense) => (
              <li key={expense}>{expense}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3>How it works</h3>
          {PROJECT_FUND_STEPS.map((step) => (
            <p key={step.title}>
              <b>{step.title}.</b> {step.detail}
            </p>
          ))}
        </section>

        <section>
          <h3>Reimbursement rules</h3>
          <p>The application asks you to agree to each of these:</p>
          <ul>
            {PROJECT_FUND_RULES.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3>Who reviews it</h3>
          <p>
            TESC aims to be a neutral resource for every engineering student at UC San Diego, so a TESC officer who is not part of you or
            your organization screens each application. Questions: <Mail to={PROJECT_FUND_CONTACT} />
          </p>
        </section>
      </div>

    </div>
  );
}
