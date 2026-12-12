import { useEffect, useRef, type RefObject } from "react";

/**
 * Keeps keyboard focus in the right place when a panel opens and closes:
 * when `open` becomes true focus moves to `inside` (for example a Close button or input field),
 * and when it becomes false again focus returns to `opener` (if provided).
 * Nothing happens on the first render, so loading the page does not steal focus.
 */
export function useFocusOnOpen(
  open: boolean,
  inside: RefObject<HTMLElement | null>,
  opener?: RefObject<HTMLElement | null>,
) {
  const wasOpen = useRef(open);
  useEffect(() => {
    if (wasOpen.current === open) return;
    wasOpen.current = open;
    (open ? inside : opener)?.current?.focus();
  }, [open, inside, opener]);
}
