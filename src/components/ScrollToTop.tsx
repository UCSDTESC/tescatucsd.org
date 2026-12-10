import { useScrollToTopOnNavigate } from "../hooks/useScrollToTopOnNavigate";

/**
 * Draws nothing. It only makes each newly opened page start at its top (or at the #hash in the address).
 * Page.tsx renders it once, inside the router.
 */
export default function ScrollToTop() {
  useScrollToTopOnNavigate();
  return null;
}
