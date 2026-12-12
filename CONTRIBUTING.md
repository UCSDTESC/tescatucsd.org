# Contributing to tescatucsd.org

How the site is put together, and what to check before you open a pull request.

```bash
npm run check      # type check + lint + tests + build, in that order
npm run typecheck  # only the type check
npm run lint       # only ESLint (rules in eslint.config.js)
npm test           # only the tests (files named *.test.ts or *.test.tsx in src/)
```

Run `npm run check` before every commit. It catches most of what is on this page. The table at the end says which parts.

## Where code goes

- **A page** is a folder in `src/pages/`. `src/App.tsx` loads each one with `React.lazy`, so a visitor downloads only the page they open. A new page needs its folder, a `lazy` line and a `<Route>` in `src/App.tsx`, and a link in `src/data/links.ts`.
- **Anything two pages share** goes in `src/components/`.
- **Text, lists and links** go in `src/data/` as `.ts` files with no JSX. Pages import from there, so changing what the site says does not mean editing a component.
- **Effects** go in `src/hooks/`, one hook per file, named for what it does (`useEscapeToClose`). Component files do not call `useEffect` or `useLayoutEffect`.
- **Styles** are Tailwind classes on the element they style. `src/index.css` is the only CSS file. It holds the colors, fonts and corner sizes (the `@theme` block), their dark-mode values and the keyframes.
- **`style={...}`** is for a value that is only known while the page runs, such as a position that comes from data. A file that needs it is listed in `MAY_USE_STYLE` in `eslint.config.js`.

Named functions, components and hooks are `function` declarations. Arrow functions are for inline callbacks.

```tsx
export default function BoardList() { ... }   // a component
function groupsFor(filter: string) { ... }    // a helper
export function useEscapeToClose() { ... }    // a hook
members.map((member) => member.name)          // an inline callback
```

## How the site looks

- The colors are navy, white, off-white and light turquoise. There is no yellow or gold.
- One animation plays on a screen at a time. It can start when its section scrolls into view. Motion that answers a click or a drag does not count.
- Content sits flat on the page: logos, posters, cards and photos have no shadow. A shadow is for something that floats above the page, such as the phone menu or the chat panel.
- A visitor can tell what is clickable without hovering: it has a button shape, a label or a visible instruction.
- Member organizations appear as logos, with the name as the image's `alt` text.
- Pages have no large empty areas. At 1440x900, no row is half empty and there is no blank block above the footer.
- The site stays fast. Try a change on a throttled "Fast 4G" connection and scroll the page before you open a pull request.

## How the site reads

- A heading names what is under it: "Member Organizations", not "Find a club to join".
- Companies that support TESC are "partners". The words "sponsors", "backing" and "backed by" do not appear in text a visitor reads, because of the campus gift policy.
- The Student Travel Fund page carries its complete policy, timelines and requirements. The IDEA Center and TESC link straight to it, so it is never summarized or shortened.

## What the checks cover

| Checked by | What |
| --- | --- |
| `npm run lint` | Function declarations, effects in hooks, the `style` attribute, extra CSS imports |
| `npm test` (`src/tests/`) | No yellow, "partners" wording, data in `src/data/`, one CSS file, lazy pages, complete Student Travel Fund text |
| A person | Animation count, shadows, headings, empty areas, speed |
