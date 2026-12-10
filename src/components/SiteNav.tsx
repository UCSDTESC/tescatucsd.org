import { useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { BUTTON } from "./ui";
import { MAIN_LINKS, MORE_LINKS, PORTAL_URL, type SiteLink } from "../data/links";
import { useCloseOnWideScreen } from "../hooks/useCloseOnWideScreen";
import { useEscapeToClose } from "../hooks/useEscapeToClose";
import { useFocusOnOpen } from "../hooks/useFocusOnOpen";
import { useLockPageScroll } from "../hooks/useLockPageScroll";
import { useSlidingMarker } from "../hooks/useSlidingMarker";

// From this width up (Tailwind's `lg`), the links fit in the bar and the Menu button is hidden.
const WIDE_SCREEN = 1024;

// The "Menu" and "Close" buttons: an outlined pill, big enough for a thumb.
const MENU_BUTTON =
  "inline-flex min-h-12 items-center gap-2 rounded-pill border-[1.5px] border-ink px-5 font-body text-[16px] font-bold leading-none text-ink " +
  "transition-[background-color,color,scale] duration-200 hover:bg-ink hover:text-on-ink active:scale-[.96]";

// A link in the bar. Pointing at it draws a faint line under it from the left. The current page's link has
// the dark line (BAR_MARKER) under it, which slides from link to link when the page changes.
const BAR_LINK =
  "block py-2 bg-[linear-gradient(var(--color-hair),var(--color-hair))] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat " +
  "transition-[background-size,color] duration-300 ease-out-soft hover:bg-[length:100%_2px] active:text-ink-deep motion-reduce:transition-none";
const BAR_MARKER =
  "pointer-events-none absolute left-0 top-0 h-0.5 w-[var(--w)] translate-x-[var(--x)] translate-y-[calc(var(--y)+var(--h)-2px)] bg-ink opacity-0 " +
  "transition-[translate,width,opacity] duration-300 ease-out-soft data-[on='1']:opacity-100 motion-reduce:transition-none";

// A row of the phone menu: it moves a little to the right when pointed at or pressed.
const SHEET_ROW =
  "flex items-center justify-between gap-4 border-b border-line font-display font-bold leading-tight text-ink " +
  "transition-[padding,background-color] duration-200 hover:bg-soft hover:pl-3 active:bg-soft active:pl-3 motion-reduce:transition-none";

/** One row of the phone menu: a page of this site (marked when it is the open page) or another website. */
function SheetLink({ link, size, onNavigate }: { link: SiteLink; size: string; onNavigate: () => void }) {
  if (link.href) {
    return (
      <a href={link.href} className={`${SHEET_ROW} ${size}`}>
        {link.label}
        <Icon name="external" className="size-5 text-mute" />
      </a>
    );
  }
  return (
    <NavLink to={link.to ?? "/"} onClick={onNavigate} className={`group ${SHEET_ROW} ${size}`}>
      {link.label}
      {/* shown only on the link of the page that is open (NavLink sets aria-current="page" on it) */}
      <span className="hidden rounded-pill bg-turquoise-soft px-3 py-1.5 font-body text-[13px] leading-none text-ink group-aria-[current=page]:block">
        You are here
      </span>
    </NavLink>
  );
}

/**
 * The bar pinned to the top of every page: the TESC wordmark (goes home), a link to each page,
 * the Portal button and the light and dark mode switch. On phones and tablets the links do not fit,
 * so a "Menu" button opens them as a full-screen menu.
 */
export default function SiteNav() {
  const location = useLocation();
  // The menu remembers which page visit it was opened on. Going to any other page (also with Back) closes it
  // by itself, because the visit's key no longer matches.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const menuOpen = openedOn === location.key;
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  function openMenu() {
    setOpenedOn(location.key);
  }
  function closeMenu() {
    setOpenedOn(null);
  }

  useEscapeToClose(menuOpen, closeMenu);
  useCloseOnWideScreen(menuOpen, closeMenu, WIDE_SCREEN);
  useLockPageScroll(menuOpen);
  useFocusOnOpen(menuOpen, closeButton, menuButton);

  // the line under the current page's link in the bar
  const barLinks = useRef<HTMLUListElement>(null);
  const barMarker = useRef<HTMLLIElement>(null);
  useSlidingMarker(barLinks, barMarker, '[aria-current="page"]', location.pathname);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-card text-ink">
        <div className="mx-auto flex h-[72px] w-full max-w-[1400px] items-center gap-3 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-14">
          <Link
            to="/"
            aria-label="TESC home"
            className="mr-auto justify-self-start font-display text-[26px] font-bold leading-none tracking-[.2em] text-ink transition-colors duration-200 hover:text-ink-deep active:text-ink-deep lg:text-[28px]"
          >
            TESC
          </Link>

          {/* wide screens: the page links, in the middle of the bar */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul ref={barLinks} className="relative flex gap-[clamp(20px,2.6vw,44px)] whitespace-nowrap font-body text-[17px] font-bold leading-none">
              {MAIN_LINKS.map((link) => (
                <li key={link.label}>
                  <NavLink to={link.to ?? "/"} className={BAR_LINK}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li ref={barMarker} aria-hidden="true" className={BAR_MARKER} />
            </ul>
          </nav>

          <div className="hidden items-center gap-2.5 justify-self-end lg:flex">
            <a href={PORTAL_URL} className={BUTTON.line}>
              Portal <Icon name="external" className="size-4" />
            </a>
            <ThemeToggle />
          </div>

          {/* phones and tablets: the mode switch sits beside the Menu button */}
          <ThemeToggle className="lg:hidden" />
          <button type="button" ref={menuButton} aria-expanded={menuOpen} aria-controls="site-menu" onClick={openMenu} className={`${MENU_BUTTON} lg:hidden`}>
            <Icon name="menu" className="size-5" />
            Menu
          </button>
        </div>
      </header>

      {/* The phone menu. It is always in the page so it can fade in and out; while shut it is hidden from the
          keyboard, the mouse and screen readers (`inert`), and see-through, so it is not really there. */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menuOpen}
        {...(menuOpen ? {} : { inert: "" })}
        className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-card px-5 pb-7 text-ink transition-[opacity,translate] duration-200 motion-reduce:transition-none sm:px-8 lg:hidden ${
          menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex h-[72px] flex-none items-center justify-between">
          <b className="font-display text-[26px] leading-none tracking-[.2em]">TESC</b>
          <button type="button" ref={closeButton} onClick={closeMenu} className={MENU_BUTTON}>
            <Icon name="close" className="size-5" />
            Close
          </button>
        </div>

        <nav aria-label="Pages">
          <ul className="mt-5 flex flex-col">
            {MAIN_LINKS.map((link) => (
              <li key={link.label}>
                <SheetLink link={link} size="py-3.5 text-[32px]" onNavigate={closeMenu} />
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="More from TESC">
          <ul className="mt-5 flex flex-col">
            {MORE_LINKS.map((link) => (
              <li key={link.label}>
                <SheetLink link={link} size="py-3 text-[20px]" onNavigate={closeMenu} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-2.5 pt-8">
          <a href={PORTAL_URL} className={`${BUTTON.line} py-4`}>
            Open the TESC portal <Icon name="external" className="size-[18px]" />
          </a>
          <Link to="/discord" onClick={closeMenu} className={`${BUTTON.solid} py-4`}>
            Join the Discord
          </Link>
        </div>
      </div>
    </>
  );
}
