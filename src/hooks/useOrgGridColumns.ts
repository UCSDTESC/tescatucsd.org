import { useMediaQuery } from "./useMediaQuery";

/**
 * How many columns the grid of organization logos has at the window's width:
 * 3 on phones, 4 from 640px, 6 from 1024px and 8 from 1280px.
 * The page needs the number itself (CSS alone is not enough), because it works out which logos are in
 * the same row, to open an organization's panel right under that row.
 */
export function useOrgGridColumns() {
  const from640 = useMediaQuery("(min-width: 640px)");
  const from1024 = useMediaQuery("(min-width: 1024px)");
  const from1280 = useMediaQuery("(min-width: 1280px)");
  if (from1280) return 8;
  if (from1024) return 6;
  return from640 ? 4 : 3;
}
