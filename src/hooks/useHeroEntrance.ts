import { useEffect, useState } from "react";

let entered = false; // the entrance has played: coming back to the homepage shows it at rest

/**
 * True on the visitor's first visit to the homepage in this tab, so the hero's entrance animation plays
 * once and stays at rest if they navigate away and come back. Marks the entrance as played only after
 * the intro screen finishes (`waiting` is false) and React has committed.
 */
export function useHeroEntrance(waiting: boolean) {
  const [animate] = useState(() => !entered);

  useEffect(() => {
    if (!waiting) entered = true;
  }, [waiting]);

  return animate;
}
