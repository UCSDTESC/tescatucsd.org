import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import { CONTAINER } from "./ui";
import { FOOTER_COLUMNS, type SiteLink, CONTACT_EMAIL } from "../data/links";
import { prefersReducedMotion } from "../utils/motion";

// Brand logos. They are filled shapes, unlike the line icons in Icon.tsx, so they are drawn here.
const DISCORD_PATH =
  "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z";
const X_PATH = "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z";

// A text link on the navy band: underlined, so it reads as a link; turquoise when pointed at or pressed.
const FOOT_LINK =
  "underline decoration-white/35 decoration-1 underline-offset-[5px] transition-colors duration-200 " +
  "hover:text-turquoise hover:decoration-turquoise active:text-turquoise focus-visible:outline-turquoise";

// A round button for one social network.
const SOCIAL =
  "grid size-12 place-items-center rounded-pill border-[1.5px] border-white/40 text-white transition-[background-color,border-color,color,translate,scale] duration-200 " +
  "hover:-translate-y-[3px] hover:border-turquoise hover:bg-turquoise hover:text-navy-deep active:translate-y-0 active:scale-[.92] " +
  "focus-visible:outline-turquoise motion-reduce:transition-none";

/** A filled brand logo (Discord, X), drawn in the color of the text around it. */
function BrandIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
      <path d={path} />
    </svg>
  );
}

/** One link of a footer column: a page of this site, or another website. */
function FootLink({ link }: { link: SiteLink }) {
  if (link.href) {
    return (
      <a href={link.href} className={FOOT_LINK}>
        {link.label}
      </a>
    );
  }
  return (
    <Link to={link.to ?? "/"} className={FOOT_LINK}>
      {link.label}
    </Link>
  );
}

/** The navy footer at the bottom of every page: TESC's name, how to reach it, and every link of the site. */
export default function SiteFooter() {
  /** "Back to top" scrolls up (smoothly, unless the device asks for less motion) and puts the keyboard at the top too. */
  function backToTop(event: MouseEvent) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    document.getElementById("top")?.focus({ preventScroll: true });
  }

  return (
    // in dark mode a solid blue block would glare against the near-black page, so the footer is a dark surface with a line on top
    <footer className="bg-navy text-white dark:border-t dark:border-line dark:bg-card">
      <div className={`${CONTAINER} pt-14 lg:pt-20`}>
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-20">
          <div className="flex max-w-[46ch] flex-col items-start gap-6">
            <h2 className="font-display text-[clamp(24px,2.4vw,32px)] font-bold leading-tight">Triton Engineering Student Council</h2>
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${FOOT_LINK} font-display text-[clamp(22px,2.3vw,34px)] font-bold leading-tight [overflow-wrap:anywhere]`}>
              {CONTACT_EMAIL}
            </a>
            <ul className="flex gap-3">
              <li>
                <Link to="/discord" aria-label="TESC on Discord" className={SOCIAL}>
                  <BrandIcon path={DISCORD_PATH} />
                </Link>
              </li>
              <li>
                <a href="https://www.instagram.com/tesc.at.ucsd" aria-label="TESC on Instagram" className={SOCIAL}>
                  <Icon name="instagram" className="size-5" />
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/tescatucsd" aria-label="TESC on LinkedIn" className={SOCIAL}>
                  <Icon name="linkedin" className="size-5" />
                </a>
              </li>
              <li>
                <a href="https://x.com/UCSDTESC/" aria-label="TESC on X" className={SOCIAL}>
                  <BrandIcon path={X_PATH} />
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:flex sm:gap-[clamp(48px,7vw,112px)]">
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="font-body text-[14px] font-normal leading-none text-white/70">{column.title}</h3>
                <ul className="mt-4 flex flex-col gap-1 text-[17px] sm:gap-0">
                  {column.links.map((link) => (
                    <li key={link.label} className="py-1.5">
                      <FootLink link={link} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start gap-6 border-t border-white/20 pb-8 pt-7 lg:mt-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          {/* the non-discrimination policy from the old homepage, word for word */}
          <p className="max-w-[76ch] text-[13px] leading-normal text-white/75 max-lg:order-2">
            In accordance with applicable Federal and State law and University policy, TESC does not discriminate, or grant preferences, on the
            basis of race, color, national origin, religion, sex, gender identity, citizenship, disability, and/or other protected categories. All
            enrolled students are encouraged to participate in TESC events and activities.
          </p>
          <div className="flex flex-none flex-col items-start gap-3 lg:items-end lg:text-right">
            <a href="#top" onClick={backToTop} className={`${FOOT_LINK} inline-flex items-center gap-1.5 py-1 text-[15px] font-bold`}>
              Back to top <Icon name="up" className="size-4" />
            </a>
            <small className="text-[13px] text-white/75">© {new Date().getFullYear()} Triton Engineering Student Council at UC San Diego</small>
          </div>
        </div>
      </div>
    </footer>
  );
}
