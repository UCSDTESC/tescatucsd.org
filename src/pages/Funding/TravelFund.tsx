import RichText from "../../components/RichText";
import TextLink from "../../components/TextLink";
import {
  BLINK_STUDENT_TRAVEL_URL,
  BUSINESS_TRAVEL_FORM_NOTES,
  BUSINESS_TRAVEL_FORM_URL,
  OTHER_FUNDING_RESOURCES,
  TRAVEL_FUND_APPLICATION,
  TRAVEL_FUND_EMAIL,
  TRAVEL_FUND_FORM_URL,
  TRAVEL_FUND_POLICIES,
  TRAVEL_FUND_SECTIONS,
  TRAVEL_FUND_SUMMARY,
  TRAVEL_FUND_TIMELINE,
} from "../../data/travelFund";
import ApplyButton from "./ApplyButton";
import FundPart from "./FundPart";
import FundSection from "./FundSection";
import { BULLET_LIST, NOTE_BOX, NUMBER_LIST, PARAGRAPH, SUB_HEADING, SUMMARY } from "./fundingStyles";
import OnThisPage from "./OnThisPage";

/** The apply button with the line above it: the Google Form only opens for a UCSD account. */
function Apply() {
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-[15px] leading-relaxed text-mute">Sign in to your UCSD email address to access the form below.</p>
      <ApplyButton
        href={TRAVEL_FUND_FORM_URL}
        label="Apply: Student Travel Funds (Google Form)"
        ariaLabel="Open Student Travel Funds application form"
      />
    </div>
  );
}

/** The column beside the policy: the fund in three sentences, the apply button and the list of the page's parts. */
function Rail() {
  return (
    // h-full makes the column as tall as the policy beside it, so the list of parts can stay in view all the way down
    <div className="h-full">
      <p className={SUMMARY}>
        <RichText text={TRAVEL_FUND_SUMMARY} />
      </p>
      <div className="mb-10 mt-6">
        <Apply />
      </div>
      <OnThisPage className="lg:sticky lg:top-24" />
    </div>
  );
}

/**
 * The complete Student Travel Fund policy, word for word. The IDEA Center and TESC link to this text,
 * so nothing here may be summarized or left out. The list-like parts come from src/data/travelFund.ts.
 * The column beside it sums the policy up in three sentences; it does not replace any of it.
 */
export default function TravelFund() {
  return (
    <FundSection id="travel-fund" title="Student Travel Fund" rail={<Rail />}>
      <FundPart {...TRAVEL_FUND_SECTIONS.about}>
        <p className={`${PARAGRAPH} mt-4`}>
          The Student Travel Fund is a financial resource providing support for Jacobs School of Engineering undergraduate students to
          attend conferences and competitions. It covers travel expenses like transportation and hotel costs, as well as conference or
          registration fees. This fund is a gift derived from proceeds of the Jacobs School Ring Ceremony and is intended to support
          student development opportunities. This year, TESC is responsible for managing the application process and reviewing
          applications. Contact us at <TextLink href={`mailto:${TRAVEL_FUND_EMAIL}`}>{TRAVEL_FUND_EMAIL}</TextLink> if you have
          questions, concerns, or feedback about the process.
        </p>
      </FundPart>

      <FundPart {...TRAVEL_FUND_SECTIONS.timeline}>
        <ol className={`${NUMBER_LIST} mt-5`}>
          {TRAVEL_FUND_TIMELINE.map((step, index) => (
            <li key={index}>
              <RichText text={step} />
            </li>
          ))}
        </ol>
        <p className={`${NOTE_BOX} mt-6 text-[17px] leading-[1.7] text-text`}>
          <strong>Please note:</strong> Although applications are reviewed on a rolling basis, we do not screen applicants during the
          summer.{" "}
          <strong>
            Applicants who are thinking of traveling over the summer should apply before the end of the previous academic year in order
            to be processed.
          </strong>
        </p>
      </FundPart>

      <FundPart {...TRAVEL_FUND_SECTIONS.policies}>
        <div className={`${NOTE_BOX} mt-5`}>
          <ul className={BULLET_LIST}>
            {TRAVEL_FUND_POLICIES.map((policy, index) => (
              <li key={index}>
                <RichText text={policy} />
              </li>
            ))}
          </ul>
        </div>
      </FundPart>

      <FundPart {...TRAVEL_FUND_SECTIONS.documentation}>
        <p className={`${PARAGRAPH} mt-5`}>
          For the Dean&apos;s Office Financial Operations team to document your travel as business-related travel, please complete the{" "}
          <TextLink href={BUSINESS_TRAVEL_FORM_URL}>Student Certification for Business Travel form</TextLink> and include a public
          google drive link on the application form.
        </p>
        <p className={`${PARAGRAPH} mt-5 font-bold`}>Notes on completing the form:</p>
        <ul className={`${BULLET_LIST} mt-3`}>
          {BUSINESS_TRAVEL_FORM_NOTES.map((note, index) => (
            <li key={index}>
              <RichText text={note} />
            </li>
          ))}
        </ul>
        <p className={`${PARAGRAPH} mt-5`}>
          For more information about UC San Diego student travel policies and procedures, visit{" "}
          <TextLink href={BLINK_STUDENT_TRAVEL_URL}>this Blink page</TextLink>.
        </p>
      </FundPart>

      <FundPart {...TRAVEL_FUND_SECTIONS.application}>
        <p className={`${PARAGRAPH} mt-5`}>
          Below is a draft of the application sections and questions. Use the Google Form linked at the bottom to submit an application.
        </p>
        {/* the form's four sections, two beside two from 768px up */}
        <div className="mt-8 grid gap-x-10 gap-y-9 md:grid-cols-2">
          {TRAVEL_FUND_APPLICATION.map((section) => (
            <div key={section.title}>
              <h4 className={SUB_HEADING}>{section.title}</h4>
              <ul className={`${BULLET_LIST} mt-3`}>
                {section.items.map((item, index) => (
                  <li key={index}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </FundPart>

      <FundPart {...TRAVEL_FUND_SECTIONS.otherFunding}>
        <ul className={`${BULLET_LIST} mt-5`}>
          {OTHER_FUNDING_RESOURCES.map((resource) => (
            <li key={resource.href}>
              <TextLink href={resource.href}>{resource.label}</TextLink>
            </li>
          ))}
        </ul>
        {/* the policy says the form is "linked at the bottom": this is that link */}
        <div id="apply" className="mt-10">
          <Apply />
        </div>
      </FundPart>
    </FundSection>
  );
}
