import { useEffect, type RefObject } from "react";

/**
 * Makes a text box as tall as the text typed in it, up to `maxHeight` pixels (after that it scrolls).
 * It measures again each time `value` (the text) changes.
 */
export function useAutoGrowTextarea(field: RefObject<HTMLTextAreaElement | null>, value: string, maxHeight: number) {
  useEffect(() => {
    const element = field.current;
    if (!element) return;
    // "auto" first, so the box can also shrink when text is deleted
    element.style.height = "auto";
    element.style.height = Math.min(element.scrollHeight, maxHeight) + "px";
  }, [field, value, maxHeight]);
}
