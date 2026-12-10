# Contributing to tescatucsd.org

These rules come from the team's review of the redesign (PR 109). `npm run check` checks most of them automatically. Run it before every commit.

```bash
npm run check      # type check + lint + tests + build, in that order
npm run typecheck  # only the type check
npm run lint       # only ESLint (rules in eslint.config.js)
npm test           # only the tests (files named *.test.ts or *.test.tsx in src/)
```

## Design rules

1. **Colors.** Navy, white and off-white, and light turquoise as the only third color. No yellow or gold.
2. **Animation.** At most one animation per screenful. It may start when its section scrolls into view, as long as it is the only one on that screen. An animation that answers a click or a drag is fine.
3. **Shadows.** No shadows under content (logos, posters, cards, photos). Only something that floats above the page (the phone menu, the chat panel) may have one.
4. **Headings describe the content.** "Member Organizations", not "Find a club to join".
5. **Companies are "partners".** Never "sponsors", "backing" or "backed by" in text a visitor reads. This is a campus HR gift policy requirement.
6. **Policy pages keep the complete text.** The Student Travel Fund page is linked to directly by the IDEA Center and by TESC. Do not summarize or shorten its policy, timelines or requirements.
7. **Clickable things look clickable** without hovering: a button shape, a label, or a visible instruction.
8. **Member organizations are shown as logos only**, with the name as the image's `alt` text.
9. **Speed is part of the design.** Check a change on a throttled "Fast 4G" connection and for smooth scrolling before asking for review.
10. **No large empty areas.** Check each page at 1440x900 before asking for review: no half-empty rows, and no big blank block above the footer.

## Code rules

1. **Separate pages.** Each page is a folder in `src/pages/` and is loaded with `React.lazy` in `src/App.tsx`, so a visitor only downloads the page they open.
2. **Tailwind for styling.** Classes go in the component, where they are used. Design tokens (colors, corner sizes, fonts) are in the `@theme` block of `src/index.css`, which is the only CSS file. Besides tokens it may hold keyframes and the dark-mode colors.
3. **No fixed-value inline styles.** `style={...}` is only for a value computed while the page runs (for example a position that comes from data). Such a file must be listed in `MAY_USE_STYLE` in `eslint.config.js`.
4. **Effects live in named hooks.** No `useEffect` or `useLayoutEffect` inside a component file. Put each one in a custom hook in `src/hooks/` whose name says what it does, for example `useEscapeToClose`.
5. **Data lives in `src/data/`** as `.ts` files with no JSX. Pages import from there.
6. **One way to define functions.** Every named function, component and hook is a `function` declaration:

   ```tsx
   export default function BoardList() { ... }   // a component
   function groupsFor(filter: string) { ... }    // a helper
   export function useEscapeToClose() { ... }    // a hook
   ```

   Arrow functions are only for inline callbacks: `members.map((member) => member.name)`.

## What the checks cover

| Rule | Checked by |
| --- | --- |
| Function style, effects in hooks, no `style` attribute, no extra CSS imports | `npm run lint` |
| No yellow, "partners" wording, data in `src/data/`, one CSS file, lazy pages, Student Travel Fund text complete | `npm test` (`src/tests/`) |
| Animation count, shadows, headings, speed | Review by a person |
