import { useEffect, type RefObject } from "react";

/** Puts the keyboard cursor in a field as soon as the thing that holds it opens, so the visitor can type right away. */
export function useFocusWhenOpen(field: RefObject<HTMLElement | null>, open: boolean) {
  useEffect(() => {
    if (open) field.current?.focus();
  }, [field, open]);
}
