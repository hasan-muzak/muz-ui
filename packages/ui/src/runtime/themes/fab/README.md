# Fab theme

The look of fab.com, built on Epic's **fabkit** design system. This theme is an add-on: an app
that doesn't use it doesn't ship it.

```ts
// Nuxt
export default defineNuxtConfig({ muz: { theme: 'fab' } }) // or themes: ['fab'] to switch to it later
// Vue + Vite
app.use(createMuz({ theme: 'fab', addons: [fabTheme] })) // import { fabTheme } from '@badelellc/ui/themes/fab'
```

```css
@import "tailwindcss";
@import "@badelellc/ui";
@import "@badelellc/ui/themes/fab.css";
```

## How it works

- `fabTheme` (in `index.ts`) extends **Normal**. A component Fab has restyled uses its
  `*.fab.ts` recipe. Every other component uses Normal's recipe with Fab's tokens. Where themes
  behave differently, Fab behaves like Normal: the label sits above the field, there is no ripple,
  and a menu is plain. See `baseTheme()`.
- Each recipe is registered under the Material recipe it replaces:
  `themeRecipe(buttonMaterial, buttonFab)`. Components don't change. `useThemeRecipe({ material, normal })`
  looks up the add-on's recipe by the Material object (`utils/themes.ts`).
- The Nuxt module registers every add-on named in `theme` / `themes` (`THEME_ADDONS` in
  `build/manifest.ts`) through a plugin that runs before the others. Without Nuxt, pass it to
  `createMuz({ addons })` or call `registerTheme(fabTheme)`. A theme nobody registered renders as
  Material.
- Importing the entry adds `fab` to `ThemeRegistry`, so `theme: 'fab'` is typed.

## Adding a recipe

1. Create `components/<name>/<name>.fab.ts`. Use `tv({ extend: <name>Normal, … })` and override
   only what differs. Slots and variants must stay identical to Material's. The parity test in
   `test/themes.test.ts` checks this.
2. Add `themeRecipe(<name>Material, <name>Fab)` to `recipes` in `index.ts`.
3. Write class names as complete strings. `fab.css` has `@source "../../components/**/*.fab.*"`, so
   Tailwind finds them.
4. Add a row to the table below.

## Tokens and utilities

Dark values are fabkit's own, and each `--mz-*` line in `fab.css` names the fabkit token it
comes from. **Light is provisional.** Fab has no light scheme; the light values are derived from
the dark ones.

| Need                        | Use                                           | fabkit                                   |
| --------------------------- | --------------------------------------------- | ---------------------------------------- |
| Accent fill / text on it    | `bg-tone text-on-tone` (primary #33bfff / #0a2633) | fill-accent-primary                  |
| Accent hover                | `hover:bg-[color-mix(in_oklab,var(--mz-tone),white_25%)]` (≈ #69d0ff) | fill-accent-primary-hover |
| Neutral fill 5 / 10 / 15 %  | `bg-on-surface/5` · `/10` · `/15`             | fill-faint · subdued · subtle            |
| Neutral fill hover          | `bg-on-surface/35`                            | fill-subtle-hover                        |
| Text                        | `text-on-surface` · `text-on-surface-variant` | foreground-primary · secondary           |
| Lines                       | `border-outline` (35 %) · `border-outline-variant` (10 %), hover `border-on-surface/65` | border-strong · subdued |
| Page / raised surfaces      | `bg-surface` #101014 · `surface-container-low` #18181c · `container` #202024 · `highest` #303034 | background-default · elevated-* |
| Blurred material            | `bg-surface-container-highest/70 backdrop-blur-[2.34rem]`; `--mz-fab-blur` / `--mz-fab-blur-strong` | material-300, effect-material-blur-75 / 150 |
| Corners                     | `rounded-xs` 4 · `sm` 6 · `md` 8 · `lg` 10 · `xl` 12 · `2xl` 16 · `3xl` 24 · `4xl` 32 | border-radius-* |
| Depth                       | `shadow-elevation-1…5` (layers of 10 % black) | shadow-bottom-sm / md                    |
| Focus                       | `focus-ring` (2px solid foreground, 2px away) | border-focus-default                     |
| Font                        | Inter, set as `--font-sans`; not bundled      | font-family-base                         |

`theme-fab:` is a variant for markup that belongs only in Fab: `theme-fab:backdrop-blur-[2.34rem]`.

## State conventions

fabkit changes the fill and the line. It does not lay a state layer over them:

- **Hover:** the fill lightens (accent → +25 % white, 15 % → 35 %, 35 % line → 65 %).
- **Press:** goes back to the resting fill. There is no ripple; the theme's `ripple` is `'none'`.
- **Focus:** a 2px solid outline in the text colour, 2px outside the box, on every control.
- **Disabled:** 50 % opacity, no pointer events.
- **Invalid:** line and label in the error colour (#fd5e5e).
- **Motion:** 75 ms, `cubic-bezier(0.45, 0, 0.55, 1)` (`motion-75`).

## Components and fabkit

| Component                  | fabkit             | Status                                                                 |
| -------------------------- | ------------------ | ---------------------------------------------------------------------- |
| MButton                    | Button             | Done. filled→primary, tonal→secondary, outlined→outline, text→ghost, elevated→blurry |
| MTextField and every field | InputContainer + FormField | Done (`field.fab.ts`). Covers select, number, date and the other fields |
| MCheckbox, MRadio          | Checkbox           | Done (`choice.fab.ts`). 16/20/24px boxes, 4px corner                  |
| MSwitch                    | Toggle             | Normal look for now                                                    |
| MMenu, MSelect panel       | Dropdown / nav flyout | To do: blurred material-200, border-subtle, shadow-bottom-md        |
| MTooltip                   | Tooltip            | To do: inverse surface (white), 6px corner                             |
| MDialog, MDrawer           | Modal / Sheet      | To do: elevated-medium, 16px corner, backdrop blur                     |
| MTabs                      | Tabs               | To do                                                                  |
| MChip, MTag                | Tag / Pill         | To do                                                                  |
| MCard                      | Card               | To do                                                                  |
| Close buttons              | XButton            | To do: round, subtle fill                                              |
| Everything else            | —                  | Normal recipe with Fab tokens                                          |
