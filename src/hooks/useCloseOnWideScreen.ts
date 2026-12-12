import { useEffect } from "react";

/**
 * While `open` is true, calls `onClose` as soon as the window becomes at least `minWidth` pixels wide.
 * The phone menu uses it: if a tablet is turned or the window is widened, the normal nav bar is back,
 * so the menu must not stay open on top of it.
 */
export function useCloseOnWideScreen(open: boolean, onClose: () => void, minWidth: number) {
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia(`(min-width: ${minWidth}px)`);
    function check() {
      if (wide.matches) onClose();
    }
    check();
    wide.addEventListener("change", check);
    return () => wide.removeEventListener("change", check);
  }, [open, onClose, minWidth]);
}
