import { useEffect } from "react";

/**
 * While `open` is true, pressing the Escape key calls `onClose`.
 * Use it for anything that opens over the page: a menu, a dialog, a chat panel.
 */
export function useEscapeToClose(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
}
