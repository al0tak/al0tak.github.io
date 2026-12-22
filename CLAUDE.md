# al0tak.github.io

Personal "business card" website, built with Astro. It deploys to GitHub Pages, so the output is fully static: no server, no SSR, no API routes.

## Ways of working

- `main` is the only long-lived branch and it is live: every merge into it deploys the site.
- Work on a feature branch and open a PR into `main`. CI (`.github/workflows/checks.yml`: dependency review, astro check, build) runs on every PR, and it must pass before merging. PRs are squash-merged.
- For bigger work, collect PRs in a buffer branch made from `main` (the same CI runs on PRs into it), then merge the buffer into `main` when it's ready to go live.
- On merge, `deploy.yml` runs the same checks on `main`, uploads `dist/` as a Pages artifact, and GitHub Pages publishes it. Never push to `main` directly (a ruleset blocks it).
- Preview locally with `pnpm build && pnpm preview`: it serves exactly the files that get deployed.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Components

shadcn/ui components live in `src/components/primitives/<name>/<name>.tsx` (the CLI emits flat files into `primitives/`, so move each into its folder after adding). We tweak them there to fit our design; more component folders will come later.

Composites, which combine primitives and plain HTML elements, live in `src/components/composites/<name>/<name>.tsx`.

Layouts live in `src/layouts/<name>.astro`; every page wraps itself in one. `sheet-layout` is for pages on the animated grid sheet (`/`, `/home`); `base-layout` is for the rest. Use `.astro` for page structure (pages, layouts) and React `.tsx` for UI components.

## Theming

The theme is `light`, `dark` or `system` (the default, which follows `prefers-color-scheme` live). The choice is stored in `localStorage` key `theme` and mirrored to `data-theme` on `<html>`; the resulting look is the `dark` class on `<html>`. An inline script in `base-layout`'s head sets both before paint and exposes `window.setTheme(theme)`; change the theme only through it.

`sheet-layout` pages are light only for now and don't run the theme script.

## Page transitions

`sheet-layout` pages use Astro's `<ClientRouter />` and share one `Sheet` island that persists across navigation (`transition:persist`). Each page only passes its `view`; when it changes, the sheet animates there from its current state, so direct opens, links and back/forward need no special handling. Motion is plain ease-out, never overshooting.

## Naming

All files and folders use kebab-case. Exception: names a tool or convention requires (`CLAUDE.md`, `README.md`, `package.json`, `astro.config.mjs`, `components.json`, Astro dynamic route files).

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
