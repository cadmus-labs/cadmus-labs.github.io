# Agent Knowledge Base

Conventions and gotchas for this repository. Keep it short: point to files
instead of repeating them, and update it when you learn something that the code
does not show.

## Overview

The Cadmus Labs website: a static Next.js export (`output: "export"`), published
to GitHub Pages from the `gh-pages` branch by
[`deploy-site.yaml`](./.github/workflows/deploy-site.yaml). Nothing runs on a
server, so request-time features such as middleware, redirects and response
headers do not work.

Cadmus Labs is an independent studio, not a registered company. Never describe
it as a company, and name its owner only in the privacy policy.

## Commands

See the [README](./README.md). Before finishing a change, run `pnpm run lint`,
`pnpm run format:check` and `pnpm run test:unit`.

- Never run `pnpm run instrument` in a working tree. It rewrites the source files
  in place, for coverage in CI only.
- Delete `.next` before a production build that checks styling. A stale cache can
  leave out newly used Tailwind classes.

## Structure

- `app/`: routes. The home page is in `(home)/` and the other pages are in
  `(content)/`. Each page exports its own `metadata`, with the title taken from
  `constants/routes.ts`. `layout.tsx` holds the metadata, scripts, providers and
  breadcrumbs. `(content)/layout.tsx` sets the width of the content pages.
- `components/content/`: the elements pages are written with. Use these instead
  of raw HTML elements where one exists. `Title` is the only `h1` on a page.
- `components/layout/`: the header, menu, breadcrumbs and footer.
  `ContentContainer` sets the page width; anything outside `(content)/` must use
  it itself.
- `shadcn/`: output of the shadcn CLI.
- `constants/routes.ts`: the pages in the menu, the footer, the breadcrumbs, the
  sitemap and the E2E tests. Add new pages here.
- `assets/`: images that code imports. `public/assets/` holds only files that
  need a fixed URL, such as the logo in the structured data.

## Styling

- Colours are tokens in `app/themes.css`, mapped to Tailwind in `app/app.css`.
  Never hardcode them.
- The `sm` and `md` breakpoints are 600px and 900px, not Tailwind's defaults.
- Dark mode follows the system setting. There is no switch.

## Gotchas

- **Webpack:** `next-pwa` needs it, so `dev` and `build` pass `--webpack`.
- **Images:** import `Image` from `next-image-export-optimizer`, not
  `next/image`. The optimized files are created after `next build`, so they
  exist only in a full `pnpm run build`.
- **Content security policy:** it is a `<meta>` tag built in
  `utils/common/csp.ts`. A new external host must be added there.
- **Sentry:** it is off unless `NEXT_PUBLIC_SENTRY_DSN` is set at build time.
- **Privacy policy:** `app/(content)/privacy/page.tsx` lists everything the site
  collects. Update it, and its date, whenever analytics, Sentry or hosting
  changes.
- **Unknown URLs:** `app/404/page.tsx` sends them to the home page.

## Tests

- Jest (`*.test.ts`, next to the code) is for logic without a DOM.
- Cypress component specs are in `cypress/component/`, which mirrors the source
  tree with one spec per component. E2E specs are in
  `cypress/e2e/`. A console error fails a spec; see
  `cypress/support/console-guard.ts`.
- The E2E specs need the built site on port 3001, not `pnpm run dev`: the sitemap
  they check contains the production URL.
- Separate the steps of longer tests with `GIVEN`, `WHEN` and `THEN` comments.
