// Checks that the data files fit together, and the helper that lays out the logo grid.
import { describe, expect, it } from "vitest";
import { WINS_2025 } from "../data/accomplishments";
import { ORGS } from "../data/content";
import { packRows } from "../utils/packRows";

describe("the 2025 results", () => {
  it("each belong to an organization that is on the Organizations page", () => {
    const acronyms = ORGS.map((org) => org.acronym);
    const unknown = WINS_2025.map((wins) => wins.org).filter((org) => !acronyms.includes(org));
    expect(unknown).toEqual([]);
  });
});

describe("packRows", () => {
  function width(n: number) {
    return n;
  }

  it("fills the place a wide item could not take with a later, narrower one", () => {
    expect(packRows([1, 1, 2, 1], 3, width)).toEqual([[1, 1, 1], [2]]);
  });

  it("keeps the order when everything fits", () => {
    expect(packRows([2, 1, 1, 2, 2], 4, width)).toEqual([[2, 1, 1], [2, 2]]);
  });

  it("gives an item wider than the grid a row of its own", () => {
    expect(packRows([1, 5, 1], 2, width)).toEqual([[1, 1], [5]]);
  });

  it("returns no rows for no items", () => {
    expect(packRows([], 4, width)).toEqual([]);
  });
});
