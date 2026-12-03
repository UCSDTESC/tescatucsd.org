import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import SectionLink from "./SectionLink";
import { FOOTER_COLUMNS } from "./links";
import BandShader from "./BandShader";
import { gsap, prefersReducedMotion } from "../../pages/MainPage/motion";

// brand logos (filled shapes, unlike the line icons in Icon.tsx)
const DISCORD_PATH =
  "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z";
const X_PATH = "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z";

const BrandIcon = ({ path }: { path: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d={path} />
  </svg>
);

/** The blue footer at the bottom of every page. */
export default function SiteFooter() {
  const footRef = useRef<HTMLElement>(null);

  // the link columns rise in one after another as the footer scrolls in
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".cols > div", { y: 24, opacity: 0, duration: 0.8, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: ".foot-top", start: "top 88%" } });
    }, footRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer className="foot on-dark has-shader" id="footer" ref={footRef}>
      <BandShader tone="blue" />
      <div className="foot-top">
        <div className="foot-cta">
          <h2 className="visually-hidden">Contact and links</h2>
          <a className="foot-mail" href="mailto:contact@tescatucsd.org">
            contact@tescatucsd.org
          </a>
          <ul className="social">
            <li>
              <Link to="/discord" aria-label="TESC on Discord">
                <BrandIcon path={DISCORD_PATH} />
              </Link>
            </li>
            <li>
              <a href="https://www.instagram.com/tesc.at.ucsd" aria-label="TESC on Instagram">
                <Icon name="instagram" />
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/company/tescatucsd" aria-label="TESC on LinkedIn">
                <Icon name="linkedin" />
              </a>
            </li>
            <li>
              <a href="https://x.com/UCSDTESC/" aria-label="TESC on X">
                <BrandIcon path={X_PATH} />
              </a>
            </li>
          </ul>
        </div>
        <div className="cols">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>{l.href ? <a href={l.href}>{l.label}</a> : <Link to={l.to!}>{l.label}</Link>}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="foot-base">
        {/* the non-discrimination policy from the old homepage, word for word */}
        <p className="policy">
          In accordance with applicable Federal and State law and University policy, TESC does not discriminate, or grant preferences, on the
          basis of race, color, national origin, religion, sex, gender identity, citizenship, disability, and/or other protected categories. All
          enrolled students are encouraged to participate in TESC events and activities.
        </p>
        <div className="legal">
          <SectionLink className="top-link" to="#top">
            Back to top <Icon name="up" />
          </SectionLink>
          <small>© {new Date().getFullYear()} Triton Engineering Student Council at UC San Diego</small>
        </div>
      </div>
    </footer>
  );
}
