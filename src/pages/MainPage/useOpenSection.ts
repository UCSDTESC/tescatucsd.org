import { useLocation, useNavigate, useNavigationType, type Location } from "react-router-dom";

/**
 * The site is one page. A homepage section can open in place to show everything (for example every past event),
 * and while it is open the address is that section's own path, so the link can be shared and Back closes it.
 * Section id (the <section id> in Main.tsx) → its path.
 */
export const SECTION_PATHS: Record<string, string> = {
  mission: "/about-us",
  events: "/events",
  orgs: "/council-members",
  wins: "/accomplishments",
  funding: "/funding",
};

/** The section a path opens ("/events" → "events"), or null. */
export function sectionForPath(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return Object.keys(SECTION_PATHS).find((id) => SECTION_PATHS[id] === path) ?? null;
}

/** Which section is open, and a function that opens or closes one without moving the page. */
export function useOpenSection() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const open = sectionForPath(pathname);
  const toggle = (id: string) => navigate(open === id ? "/" : SECTION_PATHS[id], { state: { keepScroll: true } });
  return { open, toggle };
}

let opened: Location | null = null; // the address the site was opened at

/**
 * True when the visitor got to this address with the browser's Back or Forward button. The page then stays where
 * it is (a section opens or closes in place) instead of jumping. Opening the site also counts as "POP" for
 * React Router, so the first address is told apart.
 */
export function useWentBack() {
  const location = useLocation();
  const type = useNavigationType();
  if (!opened) opened = location;
  return type === "POP" && location !== opened;
}
