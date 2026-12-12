import { useEffect, useState } from "react";
import { loadJson, saveJson } from "../utils/storage";

/**
 * Like `useState`, but the value is also kept in the browser tab's sessionStorage under `key`,
 * so it is still there after a reload or after visiting another page. It is forgotten when the tab closes.
 */
export function useSessionStorageState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => loadJson(() => sessionStorage, key, fallback));

  useEffect(() => {
    saveJson(() => sessionStorage, key, value);
  }, [key, value]);

  return [value, setValue] as const;
}
