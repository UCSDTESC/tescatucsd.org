import { useEffect } from "react";

/**
 * Sends the visitor to another website (`url`) as soon as the component is shown.
 * Pass `active = false` to do nothing. The current page is replaced in the browser's history,
 * so pressing Back afterwards does not bounce the visitor forward again.
 */
export function useRedirect(url: string, active = true) {
  useEffect(() => {
    if (active) window.location.replace(url);
  }, [url, active]);
}
