# al0tak.github.io

Personal "business card" website, built with Astro. It deploys to GitHub Pages, so the output is fully static: no server, no SSR, no API routes.

## Ways of working

- `main` is live: every merge into it deploys the site to GitHub Pages. Never push to it directly (a ruleset blocks it).
- Work in progress lives in `dev`. Open PRs against `dev`.
- To release, open a PR from `dev` into `main`. CI (`.github/workflows/checks.yml`: astro check, build, dependency review) runs on it, and only `dev` may target `main`.
- On merge, `deploy.yml` runs the same checks, uploads `dist/` as a Pages artifact, and GitHub Pages publishes it.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Components

shadcn/ui components live in `src/components/primitives/<name>/<name>.tsx` (the CLI emits flat files into `primitives/`, so move each into its folder after adding). We tweak them there to fit our design; more component folders will come later.

Composites, which combine primitives and plain HTML elements, live in `src/components/composites/<name>/<name>.tsx`.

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
