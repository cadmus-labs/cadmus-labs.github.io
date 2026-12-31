# Cadmus Labs Site

[![Deployment Check](https://github.com/cadmus-labs/cadmus-labs.github.io/workflows/Deployment%20Check/badge.svg)](https://github.com/cadmus-labs/cadmus-labs.github.io/actions/workflows/deployment-check.yaml)

[![Deploy Site](https://github.com/cadmus-labs/cadmus-labs.github.io/actions/workflows/deploy-site.yaml/badge.svg)](https://github.com/cadmus-labs/cadmus-labs.github.io/actions/workflows/deploy-site.yaml)

## Development

Install [pnpm](https://pnpm.io/installation), then run `pnpm install`. It also
installs the right Node.js version and the Git hooks.

| Command                          | What it does                              |
| -------------------------------- | ----------------------------------------- |
| `pnpm run dev`                   | Start the site on `http://localhost:3001` |
| `pnpm run build`                 | Build the static site into `out/`         |
| `pnpm run serve`                 | Serve the built site                      |
| `pnpm run lint`                  | Run ESLint and stylelint                  |
| `pnpm run format`                | Format all files                          |
| `pnpm run test:unit`             | Run the unit tests                        |
| `pnpm run cypress:component:run` | Run the component tests                   |
| `pnpm run cypress:e2e:run`       | Run the end-to-end tests (see below)      |

The end-to-end tests check the built site. Run `pnpm run build`, then
`pnpm run serve -l 3001` in another terminal, before starting them.

## Configuration

All settings are optional and are read at build time.

| Variable                                               | Purpose                                 |
| ------------------------------------------------------ | --------------------------------------- |
| `NEXT_PUBLIC_WEBSITE_URL`                              | Public URL, if not the GitHub Pages one |
| `NEXT_PUBLIC_SENTRY_DSN`                               | Turns on error reporting to Sentry      |
| `SENTRY_ORG`, `SENTRY_PROJECT` and `SENTRY_AUTH_TOKEN` | Upload source maps to Sentry            |
