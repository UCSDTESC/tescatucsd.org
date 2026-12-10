import { useEffect, useRef, type RefObject } from "react";

/**
 * Keeps the keyboard in the right place when something opens and closes:
 * when `open` becomes true the focus moves to `inside` (for example the Close button),
 * and when it becomes false again the focus goes back to `opener` (the button that opened it).
 * Nothing happens on the first render, so loading the page does not move the focus.
 */
export function useFocusOnOpen(open: boolean, inside: RefObject<HTMLElement>, opener: RefObject<HTMLElement>) {
  const wasOpen = useRef(open);
  useEffect(() => {
    if (wasOpen.current === open) return;
    wasOpen.current = open;
    (open ? inside : opener).current?.focus();
  }, [open, inside, opener]);
}
