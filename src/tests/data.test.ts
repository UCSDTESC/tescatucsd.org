// Checks that the data files fit together, and the pure helpers that lay out events and the logo grid.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { WINS_2025 } from "../data/accomplishments";
import { ORGS } from "../data/content";
import { PHOTOS, PHOTOS_SMALL } from "../data/home";
import { splitAndOrderEvents, type RawEvent } from "../utils/events";
import { packRows } from "../utils/packRows";

describe("the 2025 results", () => {
  it("each belong to an organization that is on the Organizations page", () => {
    const acronyms = ORGS.map((org) => org.acronym);
    const unknown = WINS_2025.map((wins) => wins.org).filter((org) => !acronyms.includes(org));
    expect(unknown).toEqual([]);
  });
});

describe("preload hints stay in sync with data and routes", () => {
  it("index.html preloads the first hero photo (both desktop and phone sizes)", () => {
    const html = readFileSync(join(process.cwd(), "index.html"), "utf8");
    expect(html).toContain(PHOTOS[0]);
    expect(html).toContain(PHOTOS_SMALL[0]);
  });

  it("every page route in App.tsx has an entry in vite.config.mts ROUTE_CHUNKS", () => {
    const app = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
    const viteConfig = readFileSync(join(process.cwd(), "vite.config.mts"), "utf8");
    const routes = [...app.matchAll(/<Route path="(\/[^"]*)"/g)]
      .map((match) => match[1])
      .filter((path) => path !== "/discord");
    for (const route of routes) {
      expect(viteConfig, route).toContain(`"${route}":`);
    }
  });
});

describe("splitAndOrderEvents", () => {
  function makeEvent(id: number, date: string): RawEvent {
    return { id, name: `Event ${id}`, date, location: "Warren Mall", image: "", link: `https://example.com/${id}` };
  }

  it("sorts upcoming soonest first, past newest first, and keeps undated events at the end of past", () => {
    const now = new Date("2026-05-01T00:00:00Z");
    const { upcoming, past, all } = splitAndOrderEvents(
      [
        makeEvent(1, "2026-06-15T18:00:00Z"),
        makeEvent(2, "2026-05-05T18:00:00Z"),
        makeEvent(3, "2026-02-01T18:00:00Z"),
        makeEvent(4, "2026-04-20T18:00:00Z"),
        makeEvent(5, ""),
      ],
      now,
    );

    expect(upcoming.map((e) => [e.id, e.upcoming])).toEqual([
      [2, true],
      [1, true],
    ]);
    expect(past.map((e) => [e.id, e.upcoming])).toEqual([
      [4, false],
      [3, false],
      [5, false],
    ]);
    expect(all.map((e) => e.id)).toEqual([2, 1, 4, 3, 5]);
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
