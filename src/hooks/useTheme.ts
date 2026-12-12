import { useSyncExternalStore } from "react";
import { getTheme, onThemeChange, type Theme } from "../utils/theme";

/** The current mode, "light" or "dark". The component re-renders when it changes. */
export function useTheme(): Theme {
  return useSyncExternalStore(onThemeChange, getTheme);
}
