/**
 * Puts items into rows of `columns` columns, keeping their order as far as it can.
 * `widthOf` says how many columns an item takes. An item that does not fit in what is left of a row waits
 * for the next row, and a later, narrower item takes the free place, so rows are not left with holes.
 *
 * Example with 3 columns and widths 1, 1, 2, 1: the rows are [1, 1, 1] and [2].
 */
export function packRows<T>(items: T[], columns: number, widthOf: (item: T) => number) {
  const rows: T[][] = [];
  let waiting = items;
  while (waiting.length > 0) {
    const row: T[] = [];
    const next: T[] = [];
    let free = columns;
    for (const item of waiting) {
      // an item wider than the whole grid takes one full row
      const width = Math.min(widthOf(item), columns);
      if (width <= free) {
        row.push(item);
        free -= width;
      } else {
        next.push(item);
      }
    }
    rows.push(row);
    waiting = next;
  }
  return rows;
}
