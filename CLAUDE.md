# Working on @badelellc/ui

Read `project.md` first. It holds the goals, every architectural decision and
the roadmap. This file only lists the rules that are easy to break.

## Commands

pnpm is not installed globally on this machine; prefix with `npx -y pnpm@12.26.0`.

- `pnpm check` — lint, build, typecheck, test. Must pass before every commit.
- `pnpm dev:docs` — documentation site on http://localhost:4000, runs the library
  from source with hot reload. The main place to look at components.
- `pnpm dev` / `pnpm dev:nuxt` — Vite (SPA) / Nuxt (SSR) playground.
- `pnpm gen:tokens` — regenerate `css/tokens/*.colors.css` after touching
  `src/color/` or a default seed.
- Publish from `packages/ui` with `npx -y pnpm@12.26.0 publish --access public`, never
  `npm publish`: only pnpm turns `catalog:` into real versions. A `prepublishOnly` check
  stops npm.
- The Nuxt playground and `vite.config.ts` use the built package: run
  `pnpm build` after changing `src/module.ts`, `src/vite.ts` or `src/build/`.

## Rules

- Commit after every completed step, with a message that says why.
- Tailwind utilities only. No SCSS, no `<style>` blocks in components, no
  literal colours, radii or shadows, no `dark:` variant in library code.
- Use VueUse before writing a composable. Use Reka UI for focus management,
  dismissable layers and ARIA patterns.
- Components follow the nine-point contract in `project.md` §5.9.
  `components/button/` is the reference.
- Read props as `props.x` in templates too. A bare `x` skips provider defaults.
- A utility added to `css/index.css` must be registered in `utils/tv.ts`.
- A new component or composable must be added to `build/manifest.ts`.
- A new component gets a docs page in the same step: a `DocsPlayground` first, demos in
  `docs/app/demos/<name>/`, a page in `docs/app/pages/components/`, an entry in
  its group in `docs/app/utils/nav.ts`. Props are documented by their JSDoc; the API table
  and playground are generated from it.
- Never use `duration-*` in a component. Use `motion-*`, and resolve the
  `disableAnimation` prop with `useMotionSetting`.
- Overlays render through `internal/Portal.vue`, never a bare `<Teleport>`. A
  component that wraps its own parts in `MProvider` marks it `local`.
- Lengths are in `rem`, also in arbitrary values (`text-[0.6875rem]`), so everything
  grows with the root size. `px` is for lines, focus rings, shadows and positions that
  a script has measured. A `size` prop that takes a number goes through `toLength`.
- Components declare `class` as a prop and merge it through the recipe.
- Class names must appear as complete strings in `.vue`, `*.material.ts`,
  `*.normal.ts` or `utils/`. Tailwind only scans those.
- Nothing may read `window`, `document` or storage during setup or render.
  Server and first client render must match.
- Every dependency version goes in the catalog in `pnpm-workspace.yaml`.
- The Normal theme is provisional until its references arrive. Keep its slots
  and variants identical to Material's.
- Material behaviour and tokens follow
  https://github.com/material-components/material-web/tree/main/docs.
  References for the Normal theme are guidance, not something to copy.
