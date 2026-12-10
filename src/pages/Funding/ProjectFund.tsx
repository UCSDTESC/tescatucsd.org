import RichText from "../../components/RichText";
import TextLink from "../../components/TextLink";
import { BUTTON } from "../../components/ui";
import {
  PROJECT_FUND_CONTACT,
  PROJECT_FUND_EXPENSES,
  PROJECT_FUND_FORM_URL,
  PROJECT_FUND_RULES,
  PROJECT_FUND_STEPS,
  PROJECT_FUND_SUMMARY,
} from "../../data/projectFund";
import FundPart from "./FundPart";
import FundSection from "./FundSection";
import { BULLET_LIST, NOTE_BOX, NUMBER_LIST, PARAGRAPH, SUMMARY } from "./fundingStyles";

/** The column beside the text: the fund in two sentences and the apply button. It stays in view while the reader scrolls the text. */
function Rail() {
  return (
    <div className="lg:sticky lg:top-24">
      <p className={SUMMARY}>
        <RichText text={PROJECT_FUND_SUMMARY} />
      </p>
      <a href={PROJECT_FUND_FORM_URL} target="_blank" rel="noreferrer" className={`${BUTTON.solid} mt-6 text-center leading-snug max-sm:px-5 max-sm:text-[15px]`}>
        Apply: Student Project Fund (Google Form)
      </a>
    </div>
  );
}

/**
 * The Student Project Fund: a second, separate fund on the same page, after the Student Travel Fund.
 * Every fact comes from src/data/projectFund.ts, which is copied from the fund's application form.
 */
export default function ProjectFund() {
  return (
    <FundSection id="project-fund" title="Student Project Fund" rail={<Rail />}>
      <FundPart title="About the Student Project Fund">
        <p className={`${PARAGRAPH} mt-4`}>
          The Student Project Fund helps Jacobs School of Engineering undergraduates pay for engineering and technical projects, on their
          own or as part of a student organization or team.
        </p>
      </FundPart>

      <FundPart title="What it covers">
        <ul className={`${BULLET_LIST} mt-4`}>
          {PROJECT_FUND_EXPENSES.map((expense) => (
            <li key={expense}>{expense}</li>
          ))}
        </ul>
      </FundPart>

      <FundPart title="How it works">
        <ol className={`${NUMBER_LIST} mt-4`}>
          {PROJECT_FUND_STEPS.map((step) => (
            <li key={step.title}>
              <strong>{step.title}.</strong> {step.detail}
            </li>
          ))}
        </ol>
      </FundPart>

      <FundPart title="Reimbursement rules">
        <p className={`${PARAGRAPH} mt-4`}>The application asks you to agree to each of these:</p>
        <div className={`${NOTE_BOX} mt-4`}>
          <ul className={BULLET_LIST}>
            {PROJECT_FUND_RULES.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
      </FundPart>

      <FundPart title="Who reviews it">
        <p className={`${PARAGRAPH} mt-4`}>
          TESC aims to be a neutral resource for every engineering student at UC San Diego, so a TESC officer who is not part of you or
          your organization screens each application. Questions:{" "}
          <TextLink href={`mailto:${PROJECT_FUND_CONTACT}`}>{PROJECT_FUND_CONTACT}</TextLink>
        </p>
      </FundPart>
    </FundSection>
  );
}
