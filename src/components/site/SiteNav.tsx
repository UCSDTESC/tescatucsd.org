import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";
import SectionLink from "./SectionLink";
import ThemeToggle from "./ThemeToggle";
import { MAIN_LINKS, MORE_LINKS, PORTAL_URL, SECTION_OWNER, type NavLink as MainLink, type SiteLink } from "./links";
import { scroller, scrollToHash } from "../../pages/MainPage/motion";

/** A smaller link: a page of this site (marked "You are here" when open) or another website. */
function Item({ link, onNavigate }: { link: SiteLink; onNavigate?: () => void }) {
  if (link.href) return <a href={link.href}>{link.label}</a>;
  return (
    <NavLink to={link.to!} onClick={onNavigate}>
      {link.label}
    </NavLink>
  );
}

/**
 * A main link. The whole site is one page, so it scrolls to its section, and is marked while that section is on screen.
 */
function MainItem({ link, current, onNavigate }: { link: MainLink; current?: string; onNavigate?: () => void }) {
  if (link.href) return <a href={link.href}>{link.label}</a>;
  return (
    <SectionLink to={`#${link.section}`} aria-current={current === link.section ? "location" : undefined} onNavigate={onNavigate}>
      {link.label}
    </SectionLink>
  );
}

/**
 * The pinned bar at the top of every page, plus the full-screen menu on phones.
 * `fadeInBrand` (the homepage) hides the TESC wordmark until you scroll past the hero,
 * because the hero already shows a big TESC.
 */
export default function SiteNav({ fadeInBrand = false }: { fadeInBrand?: boolean }) {
  const [pastHero, setPastHero] = useState(!fadeInBrand);
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState<string | undefined>();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const navRef = useRef<HTMLElement>(null);
  const ink = useRef<HTMLSpanElement>(null);
  const { pathname } = useLocation();

  // the line under the current section's link slides from link to link
  useLayoutEffect(() => {
    const nav = navRef.current;
    const line = ink.current;
    if (!nav || !line) return;
    const place = () => {
      const on = nav.querySelector<HTMLElement>("ul a[aria-current]");
      if (!on) return void (line.style.opacity = "0");
      const n = nav.getBoundingClientRect();
      const a = on.getBoundingClientRect();
      const first = line.style.opacity !== "1";
      if (first) line.style.transition = "none"; // appear in place, then slide from there on
      line.style.width = `${a.width}px`;
      line.style.translate = `${a.left - n.left}px ${a.bottom - n.top + 3}px`;
      line.style.opacity = "1";
      if (first) {
        void line.offsetWidth;
        line.style.transition = "";
      }
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [current]);

  function setMenu(open: boolean) {
    setMenuOpen(open);
    // the page behind the menu must not scroll while it is open
    if (open) scroller.lenis?.stop();
    else scroller.lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
  }

  // the TESC wordmark goes home; on the homepage it scrolls back to the top
  const goHome = (e: MouseEvent) => {
    if (pathname !== "/") return;
    e.preventDefault();
    scrollToHash("#top");
  };

  // homepage only: past the hero, the wordmark fades in
  useEffect(() => {
    if (!fadeInBrand) return;
    const hero = document.querySelector<HTMLElement>(".tesc-home .hero");
    if (!hero) return;
    const stick = () => setPastHero(window.scrollY > hero.offsetHeight - 120);
    window.addEventListener("scroll", stick, { passive: true });
    stick();
    return () => window.removeEventListener("scroll", stick);
  }, [fadeInBrand]);

  // homepage only: mark the nav link of the section in the middle of the screen
  useEffect(() => {
    if (!fadeInBrand) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(SECTION_OWNER[entry.target.id]);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    // the hero and the sections without a nav link (sponsors, footer) clear the mark
    document.querySelectorAll(".tesc-home main > section, .tesc-home .hero, .tesc-home footer").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [fadeInBrand]);

  // keyboard: Escape closes the menu, and focus follows the menu as it opens and closes
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // the menu is for narrow screens: widening the window (or turning a tablet) past the phone layout closes it
  useEffect(() => {
    if (!menuOpen) return;
    const wide = window.matchMedia("(min-width: 901px)");
    const close = () => wide.matches && setMenu(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [menuOpen]);

  useEffect(() => {
    if (wasOpen.current === menuOpen) return; // nothing changed (the first render): leave the focus alone
    wasOpen.current = menuOpen;
    (menuOpen ? closeBtn : menuBtn).current?.focus();
  }, [menuOpen]);

  // leaving a page with the menu open must not leave the next page unable to scroll
  useEffect(() => () => void (document.body.style.overflow = ""), []);

  // "Skip to content" moves the keyboard past the nav bar, to the page itself
  const skip = (e: MouseEvent) => {
    e.preventDefault();
    document.querySelector<HTMLElement>(".tesc-site main")?.focus({ preventScroll: true });
  };

  return (
    <>
      <a className="skip" href="#top" onClick={skip}>
        Skip to content
      </a>
      <header className={`nav${pastHero ? " past-hero" : ""}${fadeInBrand ? "" : " is-solid"}`}>
        <div className="nav-bar">
          <Link className="brand" to="/" onClick={goHome} aria-label="TESC home">
            TESC
          </Link>
          <nav aria-label="Primary" ref={navRef}>
            <span className="nav-ink" aria-hidden="true" ref={ink} />
            <ul>
              {MAIN_LINKS.map((l) => (
                <li key={l.label}>
                  <MainItem link={l} current={current} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-actions">
            <a className="btn btn--line-blue" href={PORTAL_URL}>
              Portal <Icon name="external" />
            </a>
            <ThemeToggle />
          </div>
          {/* phones: the buttons above are hidden, so the mode switch sits beside the Menu button */}
          <ThemeToggle className="tt--bar" />
          <button
            className="menu-btn"
            ref={menuBtn}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenu(true)}
          >
            <Icon name="menu" className="ico" />
            Menu
          </button>
        </div>
      </header>

      {/* the menu is always in the page so it can slide open and shut; while shut it is hidden from the keyboard
          and from screen readers (inert) */}
      <div
        className={`sheet${menuOpen ? " is-open" : ""}`}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menuOpen}
        {...(!menuOpen ? { inert: "" } : {})}
      >
        <div className="sheet-bar">
          <b>TESC</b>
          <button className="menu-btn" ref={closeBtn} onClick={() => setMenu(false)}>
            <Icon name="close" className="ico" />
            Close
          </button>
        </div>
        <ul>
          {MAIN_LINKS.map((l) => (
            <li key={l.label}>
              <MainItem link={l} current={current} onNavigate={() => setMenu(false)} />
            </li>
          ))}
        </ul>
        <ul className="sheet-more">
          {MORE_LINKS.map((l) => (
            <li key={l.label}>
              <Item link={l} onNavigate={() => setMenu(false)} />
            </li>
          ))}
        </ul>
        <div className="sheet-actions">
          <a className="btn btn--line-blue" href={PORTAL_URL}>
            Open the TESC portal <Icon name="external" />
          </a>
          <Link className="btn btn--blue" to="/discord">
            Join the Discord
          </Link>
        </div>
      </div>
    </>
  );
}
