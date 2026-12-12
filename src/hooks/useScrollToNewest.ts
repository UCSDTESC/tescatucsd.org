import { useEffect, type RefObject } from "react";

/**
 * Scrolls a list to its bottom, so the newest item can be seen.
 * It runs again each time one of the three watched values changes
 * (for the chat: the number of messages, whether an answer is on its way, and whether the panel is open).
 */
export function useScrollToNewest(list: RefObject<HTMLElement | null>, count: number, waiting: boolean, open: boolean) {
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [list, count, waiting, open]);
}
