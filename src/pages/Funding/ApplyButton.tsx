import { BUTTON } from "../../components/ui";
import { TRAVEL_FUND_FORM_URL } from "../../data/travelFund";

/** The button that opens the Student Travel Fund application (a Google Form) in a new tab. The page shows it twice. */
export default function ApplyButton() {
  return (
    <a
      href={TRAVEL_FUND_FORM_URL}
      target="_blank"
      rel="noreferrer"
      className={`${BUTTON.solid} text-center leading-snug max-sm:px-5 max-sm:text-[15px]`}
      aria-label="Open Student Travel Funds application form"
    >
      Apply: Student Travel Funds (Google Form)
    </a>
  );
}
