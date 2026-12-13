# al0tak.github.io

Personal website of Artem Trubin, built with [Astro](https://docs.astro.build) (React + MDX).

## Commands

Requires Node 24 (see `.nvmrc`) and pnpm.

| Command        | Action                                     |
| :------------- | :----------------------------------------- |
| `pnpm install` | Install dependencies                       |
| `pnpm dev`     | Start the dev server at `localhost:4321`   |
| `pnpm build`   | Build the static site to `./dist/`         |
| `pnpm preview` | Serve the build locally                    |
| `pnpm check`   | Type-check `.astro`, `.ts` and `.tsx` files |

## Branches

- `dev`: day-to-day work happens here.
- `main`: what's live. Changes reach it from `dev`, and pushes to `main` deploy to GitHub Pages.
