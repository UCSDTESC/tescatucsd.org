# tescatucsd.org

The public website of the Triton Engineering Student Council (TESC) at UC San Diego. React 18, TypeScript, Vite, Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # type check + lint + tests + build. Run this before every commit.
```

Events come from the TESC portal's database. For them to load, put `VITE_SUPABASE_URL` and `VITE_SUPABASE_API_KEY` in a file named `.env` in this folder. Without them the site still works; only the events are missing. `VITE_STF_CHAT_URL` turns on the Student Travel Fund chat on the Funding page.

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/App.tsx` | The list of pages. Each page is loaded only when a visitor opens it. |
| `src/pages/` | One folder per page: Home, Board, Events, Organizations, Funding, NotFound. |
| `src/components/` | Parts shared by pages: the nav bar, footer, light and dark mode switch, event cards, the chat. |
| `src/hooks/` | Custom hooks. Every `useEffect` lives here, in a hook whose name says what it does. |
| `src/data/` | All the site's content: board members, organizations and their 2025 results, partners, funding policy, links. |
| `src/utils/` | Small helper functions. |
| `src/index.css` | The only CSS file: the design tokens (colors, fonts, corners) and the dark-mode colors. |
| `src/tests/` | Tests run by `npm test`. |
| `public/` | Images and files served as they are. |

## Change the content

- Board members: `src/data/members.ts` (photos in `public/member-pictures/`).
- Member organizations: `src/data/organizations.ts` (logos in `public/council-member-logos/`).
- Partners: `src/data/partners.ts` (logos in `public/logos/`).
- An organization's 2025 results, shown when its logo is picked on the Organizations page: `src/data/accomplishments.ts`. TESC's own results (homepage) are in the same file.
- Student Travel Fund policy: `src/data/travelFund.ts` and `src/pages/Funding/TravelFund.tsx`. Keep the text complete; a test checks it.
- Student Project Fund: `src/data/projectFund.ts`. The two funds' short summaries on the homepage: `src/data/funds.ts`.
- Nav bar and footer links: `src/data/links.ts`.

## Contributing

How the site is put together, and what to check before a pull request: [CONTRIBUTING.md](CONTRIBUTING.md).
