import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLocation } from "react-router-dom";
import StfChat from "../../components/StfChat/StfChat";
import Expand, { CloseBar, OpenButton } from "./Expand";
import { ProjectFund, TravelFund } from "./FundRules";
import { useOpenSection } from "./useOpenSection";
import { PROJECT_FUND_FORM_URL } from "../FundingPage/project-fund-info";
import BandShader from "../../components/site/BandShader";
import { ScrollTrigger, prefersReducedMotion } from "./motion";

// the same travel application form the Funding page links to
const TRAVEL_FORM_URL = "https://forms.gle/g6GC2MjhuTgNiB9k7";

type Fund = {
  name: string;
  /** the caption under the fund's photo */
  choice: string;
  photo: { src: string; alt: string };
  about: string;
  /** how applying and getting paid back works, in plain sentences */
  how: string;
  apply: { label: string; href: string };
};

const FUNDS: Record<"travel" | "project", Fund> = {
  travel: {
    name: "Student Travel Fund",
    choice: "Go to a conference",
    photo: { src: "/home/fund-travel.webp", alt: "Students listening to a talk in a lecture room" },
    about:
      "Covers transportation, hotels and registration fees for Jacobs School of Engineering undergraduates going to conferences and competitions in the United States.",
    how: "Apply with the Google Form at least four weeks before you leave, and link your signed business travel form. TESC reviews applications as they come in, which takes three to four weeks, but not over the summer. You pay for the trip, keep the itemized receipts, and send the Post-Travel Form within two weeks of getting back.",
    apply: { label: "Apply for travel funding", href: TRAVEL_FORM_URL },
  },
  project: {
    name: "Student Project Fund",
    choice: "Build a project",
    photo: { src: "/home/fund-project.webp", alt: "Students gathered around a robot built by a student team" },
    about:
      "Covers hardware, software, prototyping materials, cloud services and storage for Jacobs School of Engineering undergraduates building engineering projects, alone or as a team.",
    how: "Apply with the Google Form and an itemized budget. An officer outside your organization reviews it in three to four weeks. Once it is approved, buy the parts yourself and keep the itemized receipts. When the project is done, send the receipts with photos, video or a writeup to get paid back. You must be enrolled at UC San Diego the whole time.",
    apply: { label: "Apply for project funding", href: PROJECT_FUND_FORM_URL },
  },
};

const KEYS = ["travel", "project"] as const;
type Key = (typeof KEYS)[number];

/**
 * The homepage's one funding section, for both funds. Two photos are taped down like the archive posters;
 * the one you pick straightens up and comes to the front, and the details beside it crossfade to that fund.
 * Both funds' details sit in the same spot (the taller one sets the height), so switching never moves the buttons.
 * "Read the full rules" opens the section in place (/funding, or /funding#project-fund for the Project Fund).
 */
export default function HomeFunding() {
  const { hash } = useLocation();
  const [pick, setPick] = useState<Key>(hash === "#project-fund" ? "project" : "travel");
  // a link to /funding#project-fund or #travel-fund picks that fund
  useEffect(() => {
    if (hash === "#project-fund") setPick("project");
    else if (hash === "#travel-fund") setPick("travel");
  }, [hash]);
  const { open, toggle } = useOpenSection();
  const isOpen = open === "funding";
  // the two funds' rules differ in length, so switching funds while they are open changes the page's height
  useEffect(() => {
    if (isOpen) ScrollTrigger.refresh();
  }, [pick, isOpen]);

  // The first time the section scrolls into view, the two photos drop onto the page one after the other, as if
  // someone just taped them down, then the text beside them rises in. The motion itself is a CSS animation
  // (home.css, "funds-drop"); this only says when to start it. GSAP must not move the photos itself: it would
  // overwrite the CSS tilt and size that show which photo is picked.
  const sectionRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;
    el.dataset.enter = "wait";
    const trigger = ScrollTrigger.create({ trigger: el.querySelector(".funds-main"), start: "top 78%", once: true, onEnter: () => (el.dataset.enter = "go") });
    return () => {
      trigger.kill();
      delete el.dataset.enter;
    };
  }, []);

  // arrow keys move between the two photos, like any radio group
  const onKey = (e: KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next: Key = pick === "travel" ? "project" : "travel";
    setPick(next);
    document.getElementById(`fund-opt-${next}`)?.focus();
  };

  return (
    <section className="funds on-dark has-shader" id="funding" aria-labelledby="funds-h" ref={sectionRef}>
      <BandShader tone="blue" />
      <div className="sec-head">
        <div>
          <h2 className="h2" id="funds-h">
            Get paid back for a conference trip or a project
          </h2>
        </div>
        <OpenButton open={isOpen} onClick={() => toggle("funding")} more="Read the full rules" less="Hide the rules" controls="funding-more" />
      </div>

      <div className="funds-main">
        <div className="funds-pick" role="radiogroup" aria-label="What the money is for" onKeyDown={onKey}>
          {KEYS.map((key) => (
            <button
              key={key}
              id={`fund-opt-${key}`}
              className={`funds-photo funds-photo--${key}`}
              role="radio"
              aria-checked={pick === key}
              tabIndex={pick === key ? 0 : -1}
              onClick={() => setPick(key)}
            >
              <img src={FUNDS[key].photo.src} alt={FUNDS[key].photo.alt} width={720} height={540} loading="lazy" decoding="async" />
              <span>{FUNDS[key].choice}</span>
            </button>
          ))}
        </div>

        <div className="funds-stack">
          {KEYS.map((key) => (
            <div className="funds-body" key={key} aria-hidden={pick !== key} {...(pick !== key ? { inert: "" } : {})} data-on={pick === key}>
              <h3>{FUNDS[key].name}</h3>
              <p className="funds-about">{FUNDS[key].about}</p>
              <p className="funds-how">{FUNDS[key].how}</p>
              <div className="funds-act">
                <a className="btn btn--white" href={FUNDS[key].apply.href} target="_blank" rel="noreferrer">
                  {FUNDS[key].apply.label}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Expand open={isOpen} id="funding-more">
        <div className="funds-rules-stack">
          {KEYS.map((key) => (
            <div className="funds-rules-text" key={key} aria-hidden={pick !== key} {...(pick !== key ? { inert: "" } : {})} data-on={pick === key} data-stagger>
              {key === "travel" ? <TravelFund /> : <ProjectFund />}
            </div>
          ))}
        </div>
      </Expand>
      {/* the chat assistant only knows the Student Travel Fund */}
      {isOpen && pick === "travel" && <StfChat />}
      <CloseBar open={isOpen} section="funding" watch=".sec-head .open-btn" label="Hide the funding rules" onClose={() => toggle("funding")} />
    </section>
  );
}
