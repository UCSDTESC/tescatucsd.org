// Checks the rules in CONTRIBUTING.md that lint cannot check, by reading the source files as text.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");

/** Every file under a folder, as full paths. */
function filesIn(folder: string): string[] {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    return statSync(path).isDirectory() ? filesIn(path) : [path];
  });
}

const sources = filesIn(SRC)
  .filter((path) => /\.(ts|tsx|css)$/.test(path) && !path.includes("/tests/") && !/\.test\.tsx?$/.test(path))
  .map((path) => ({ path: path.slice(SRC.length + 1), text: readFileSync(path, "utf8") }));

/** The files whose text matches, as a list of paths (an empty list means the rule holds). */
function filesWith(pattern: RegExp, among = sources) {
  return among.filter((file) => pattern.test(file.text)).map((file) => file.path);
}

describe("design rules", () => {
  it("uses no yellow or gold (not a TESC brand color)", () => {
    expect(filesWith(/#FFCD00|255,\s*205,\s*0|#f5b700|--gold|--marker/i)).toEqual([]);
  });

  it('calls companies "partners", never sponsors or backers (campus gift policy)', () => {
    // text between JSX tags or inside quotes that a visitor would read
    // Checked where TESC's own partner companies are shown: the homepage and the shared nav bar and footer.
    // (A member organization's own sponsors in its 2025 results, and the "Sponsorship Lead" role, are fine.)
    const partnerAreas = sources.filter((file) => file.path.startsWith("pages/Home/") || file.path.startsWith("components/"));
    expect(filesWith(/sponsor|\bbacked by\b|companies backing/i, partnerAreas)).toEqual([]);
  });
});

describe("code rules", () => {
  it("keeps hard-coded data in src/data, not in src/pages", () => {
    const dataInPages = sources.filter((file) => file.path.startsWith("pages/") && /(-info|-data|databox)\.tsx?$/.test(file.path));
    expect(dataInPages.map((file) => file.path)).toEqual([]);
  });

  it("has one CSS file: src/index.css", () => {
    expect(sources.filter((file) => file.path.endsWith(".css")).map((file) => file.path)).toEqual(["index.css"]);
  });

  it("loads every page lazily in App.tsx", () => {
    const app = readFileSync(join(SRC, "App.tsx"), "utf8");
    const eager = [...app.matchAll(/^import \w+ from "\.\/pages\/[^"]+";$/gm)].map((match) => match[0]);
    expect(eager).toEqual([]);
  });
});
