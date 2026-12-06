# @muz/ui — project definition

A personal UI framework for building SaaS products quickly on Vue 3 and Nuxt 4.
It is opinionated on purpose: one owner, one set of needs, no configuration
surface that is not used.

Status: **Phase 0 (foundation) and the documentation site are built and verified.** See [Roadmap](#roadmap).

---

## 1. Goals

1. Start a new SaaS without choosing or tuning a UI library again.
2. Two visual themes behind one component API:
   - **Material**: Material Design 3, following the
     [Material Web docs](https://github.com/material-components/material-web/tree/main/docs).
   - **Normal**: a flat, neutral dashboard look based on references from the
     Cloudflare dashboard (references are used as guidance, never copied).
3. Two colour schemes, **light** and **dark**, for both themes.
4. Ready-to-use components, a provider, a layout system, charts, code blocks
   and form validation in one package.
5. Works the same in Nuxt (SSR) and in a plain Vite + Vue app (no SSR).
6. Small and fast: ship only what an app uses.

### Non-goals

- Supporting other frameworks, Vue 2, or Tailwind v3.
- Being a general-purpose public library. Backwards compatibility is not a
  constraint until the first SaaS is built on it.
- A third theme. The architecture allows one, but nothing is built for it.

---

## 2. Decisions

Each row is something that was requested or assumed, what was actually done,
and why. Rows marked **changed** are where the original idea was adjusted.

| Topic | Decision | Why |
|---|---|---|
| Styling | Tailwind CSS v4 only. Plain CSS files hold tokens and a handful of `@utility` / `@custom-variant` rules. No SCSS anywhere. | Tailwind v4's CSS-first config (`@theme`, `@utility`) covers everything SCSS was needed for. |
| Themes | One component per feature with **one recipe file per theme** (`button.material.ts`, `button.normal.ts`). Shared design tokens underneath. | Material and a Cloudflare-style UI differ in more than colours (state layers vs colour-change hover, pills vs small radii). Separate recipes keep each theme readable; shared tokens keep colours, shape and dark mode in one place. |
| Build order | Material first, then Normal. Normal already has tokens and a Button recipe as a working placeholder. | Proves the two-theme architecture now, so Normal can be filled in whenever the references arrive. |
| Dark / light | Every colour token is a CSS `light-dark()` pair. The scheme is the `color-scheme` property, set by a class on `<html>`. | No JavaScript runs to switch colours, no flash on server-rendered pages, and any subtree can be forced dark or light. |
| VueUse | A direct dependency, used for everything it covers (`useColorMode`, `useEventListener`, `useParentElement`, `usePreferredReducedMotion` so far). The Nuxt module installs `@vueuse/nuxt`; the Vite plugin auto-imports `@vueuse/core`. | As requested. Rule: before writing a composable, check VueUse. |
| Accessible behaviour (**added**) | [Reka UI](https://reka-ui.com) for complex primitives: dialog, menu, popover, tooltip, select, combobox, tabs, slider, date picker. | VueUse does not provide focus traps, roving focus, typeahead or ARIA wiring. Writing those by hand is the largest source of bugs in UI libraries. Reka is unstyled, SSR-safe, built on VueUse, and is what Nuxt UI and shadcn-vue use. Simple components (button, card, badge) do not use it. |
| Floating elements (**your Popper suggestion**) | Floating UI, through Reka UI. Not Popper. | Popper's last release was in May 2023; Floating UI is its successor by the same authors, and Reka UI already depends on it (`@floating-ui/vue`). Tooltips, popovers, menus and selects get positioning, flipping and collision handling from it with no extra dependency. Dialogs and drawers are not positioned against an anchor, so they need no positioning library; what they need is focus trapping, scroll locking and dismissal, which Reka's Dialog and Drawer provide. |
| Icons | Material Symbols **variable font** with ligatures, via `<MIcon>`. Fill, weight and grade are supported and animatable. | SVG icon sets only ship fixed weights and no grade, so they cannot meet the requirement. |
| Icon font size (**problem fixed**) | Full symbol fonts are 3.5–5.4 MB each (measured). `icons.names` subsets the font to the listed icons at build time. | Without subsetting the icon font would be the heaviest asset in every app. Automatic detection of used names is on the roadmap. |
| Fonts | Google Sans Flex and JetBrains Mono, self-hosted automatically: `@nuxt/fonts` in Nuxt, `fontless` in Vite (same engine). | No requests to Google at runtime, fallback metrics to avoid layout shift. |
| Base size | Root is 16px. Lengths are in `rem`, so an app or a reader can make everything larger at once. Buttons and inputs default to `text-sm` (14px), Material's size. Buttons are 36px high, fields 42px (48px with a floating label; `lg` 48 and 56px). Rows that were `min-h-9` are `min-h-11` (44px). | The user first asked for 12px, then went back to 14px (2026-12-07). |
| Shape | `shape: 'rounded' \| 'sharp'`. `sharp` sets every shape token to 0. | One attribute, no component changes. Works for both themes. |
| Ripple | `ripple: 'wave' \| 'sweep' \| 'none'`. `wave` is the Material ripple; `sweep` is the low-opacity bar from the leading edge. | `sweep` and all hover feedback are pure CSS. Only the `wave` press needs script, because it starts at the pointer. |
| Provider (**your Ant Design question**) | Both. App-wide settings go in `nuxt.config` / `createMuz()`. `<MProvider>` overrides a subtree, including raw tokens like Ant's `theme.token`. | App-wide settings are known at build time, so they compile to CSS with no runtime cost and no SSR flash. A provider is still needed for local overrides (a dark sidebar, a branded section). See [5.5](#55-configuration-and-provider). |
| Charts (**changed twice**) | Our own, with `d3-shape` for curves and `d3-array` for round numbers. | nuxt-charts was measured at ~169 KB, renders no SVG on the server and is for Nuxt only. TanStack Charts was the plan after that, until its code was read: the server draws for a guessed width of 640px and the browser draws again after measuring, so a chart jumps on every load. Ours is placed in percent, so what the server sends is already right and a new width is only layout. What is left to write, axes, tooltip and keys, is what we would have replaced anyway. |
| Code blocks | Shiki, exposed as `@muz/ui/code`. | As requested. A separate entry so apps without code blocks do not bundle it. |
| Documentation (**added on request**) | A Nuxt app in `docs/` with playgrounds, editable examples and API tables generated from source. See [5.15](#515-documentation-site). | Modelled on the structure of the Material UI component pages: lead, examples by topic, API. |
| Forms | [Regle](https://reglejs.dev) (`@regle/core`, `@regle/rules`, `@regle/nuxt`) installed and auto-imported by default. | As requested. Form components will read Regle field state directly. |
| Package name (**changed**) | `@muz/ui`. | `muz-ui` is already taken on npm by someone else. The name appears in imports, so say so early if you want a different scope. |
| Component prefix | `M` (`<MButton>`), configurable with `prefix`. | Short, and reads naturally for both "Muz" and "Material". |
| TypeScript | 5.9, not 7. | `@nuxt/module-builder` requires `^5.9.3`. Revisit when it supports 7. |

Decisions marked **added** or **changed** were made without asking because
they follow from the stated goals. Any of them can be reversed cheaply now and
expensively later, so they are also listed under [Open questions](#open-questions).

---

## 3. Stack

| Area | Choice | Version |
|---|---|---|
| Framework | Vue / Nuxt | 3.5 / 4.7 |
| Build | Vite (Rolldown) | 8 |
| Styling | Tailwind CSS | 4.3 |
| Recipes | tailwind-variants (built-in class merger) | 4.1 |
| Utilities | VueUse | 15 |
| Behaviour primitives | Reka UI | 2.12 |
| Forms | Regle | 1.30 |
| Charts | `d3-shape`, `d3-array` (only maths, no drawing) | 3 |
| Maps | `d3-geo` (projections and paths, only maths) | 3.1 |
| Code | Shiki *(Phase 6)* | 4 |
| Colour science | @material/material-color-utilities (bundled, build time) | 0.4 |
| Fonts | @nuxt/fonts / fontless | 1.2 / 1.4 |
| Tests | Vitest + @vue/test-utils + happy-dom | 5 |
| Lint | ESLint flat config (@antfu/eslint-config) | 10 |
| Package manager | pnpm workspaces with a catalog | 12 |

---

## 4. Repository layout

```
muz-ui/
├─ project.md                  this file
├─ CLAUDE.md                   working rules for AI sessions
├─ pnpm-workspace.yaml         workspace + version catalog
├─ packages/
│  └─ ui/                      the package: @muz/ui
│     ├─ build.config.ts
│     ├─ scripts/gen-tokens.ts writes css/tokens/*.colors.css
│     ├─ src/
│     │  ├─ module.ts          Nuxt module            → @muz/ui/nuxt
│     │  ├─ vite.ts            Vite plugin            → @muz/ui/vite
│     │  ├─ build/             options shared by the module and the plugin
│     │  ├─ color/             scheme generator       → @muz/ui/color
│     │  └─ runtime/           everything that ships to the browser → @muz/ui
│     │     ├─ index.ts
│     │     ├─ config.ts       types, defaults, injection keys
│     │     ├─ plugin.ts       createMuz()
│     │     ├─ color/roles.ts  the colour contract
│     │     ├─ composables/
│     │     ├─ components/<name>/
│     │     ├─ utils/
│     │     ├─ nuxt/plugin.ts  Nuxt runtime plugin
│     │     └─ css/            index.css, material.css, normal.css, icons-*.css
│     └─ test/
├─ docs/                       documentation site; runs the library from source
│  ├─ modules/component-meta.ts   props / slots / events read from the TypeScript source
│  └─ app/
│     ├─ components/Docs*.vue     page shell, demo, playground, API table, editor
│     ├─ demos/<component>/       one SFC per example
│     └─ pages/components/        one page per component
└─ playgrounds/
   ├─ shared/                  one showcase page used by both playgrounds
   ├─ vite/                    SPA, aliases library source for hot reload
   └─ nuxt/                    SSR, consumes the built package like a real app
```

Entry points of the package:

| Import | Contents |
|---|---|
| `@muz/ui` | Components, composables, `createMuz`. In CSS, `@import "@muz/ui"` resolves to the Tailwind bridge. |
| `@muz/ui/nuxt` | Nuxt module |
| `@muz/ui/vite` | Vite plugin and `MuzResolver` |
| `@muz/ui/material`, `@muz/ui/normal` | Theme CSS |
| `@muz/ui/color` | Scheme generation (build time, or opt-in at runtime) |
| `@muz/ui/code` | `MCodeBlock`, `highlight()`, `registerLanguages()` |
| `@muz/ui/geo` | `world` and `antarctica`: countries for `MGeoChart` (Natural Earth, public domain) |

---

## 5. Architecture

### 5.1 Four layers

```
1. Tokens        --mz-color-primary, --mz-shape-md, --mz-elevation-2 …   (CSS custom properties)
2. Bridge        bg-primary, rounded-md, shadow-elevation-2, tone-error  (Tailwind utilities)
3. Recipes       button.material.ts / button.normal.ts                   (variants → classes)
4. Components    Button.vue                                              (structure, behaviour, a11y)
```

- A **theme** assigns values to tokens (layer 1) and provides one recipe per
  component (layer 3). Layers 2 and 4 are shared.
- Components never contain colours, radii or shadows as literals, and never
  use Tailwind's `dark:` variant. They use bridge utilities only.

### 5.2 Themes

- The active theme is the `data-mz-theme` attribute. Token values are declared
  under `[data-mz-theme="material"]` / `[data-mz-theme="normal"]`.
- Each theme's CSS file scans only its own recipes
  (`@source "../components/**/*.material.*"`), so an app that imports only
  `@muz/ui/material` ships no Normal classes.
- A component picks its recipe with `useThemeRecipe({ material, normal })`.
  Both recipes must expose the same slots and variants, because the component's
  props are shared.
- Where the two themes need different markup (for example a floating label
  inside a Material text field versus a label above the field), the component
  branches in its template. This should stay rare.

Adding a theme later means: one CSS file with token values, one recipe per
component, one entry in `ThemeName`, and a role mapping in `src/color/generate.ts`.

### 5.3 Colour

**Contract.** `runtime/color/roles.ts` lists every colour role. It is the
Material 3 role set plus three status families that SaaS UIs need, and `background`:

- Accent families, four roles each (`x`, `on-x`, `x-container`, `on-x-container`):
  `primary`, `secondary`, `tertiary`, `error`, `success`, `warning`, `info`.
- Surfaces: `background`, `surface`, `surface-dim`, `surface-bright`,
  `surface-container-lowest … highest`, `on-surface`, `on-surface-variant`,
  `outline`, `outline-variant`, `inverse-*`, `scrim`, `shadow`.

Both themes implement the same contract, and since the palette changed (below) both use
the same default colours: Material and Normal differ in shape, motion and type, not colour.

**The palette (changed).** Material's generated schemes were dropped: every grey carried
the seed's hue (purple by default) and the user called it unusable. The default is now one
set of greys without a hue, taken from a reference the user chose, written by hand in
`src/color/generate.ts`:

| Role | Light | Dark | Used for |
|---|---|---|---|
| `background` | `#fafafa` | `#121213` | The page, under cards and panes. The body. `#f5f5f5` until the user found it too dark. |
| `surface` | `#ffffff` | `#1a1a1b` | Cards and what sits on the page. |
| `surface-container-lowest` | `#ffffff` | `#09090a` | The window a sidebar is on (`bg-app`). |
| `surface-bright` | `#ffffff` | `#1f1f21` | What floats: menus, popovers, dialogs, drawers, rich tooltips. |
| `surface-container-low … highest` | `#fff` to `#e9e9ea` | `#1e1e20` to `#2e2e31` | Wells, filled fields, chips, in steps. |
| `primary` / `on-primary` | `#1f1f21` / `#fff` | `#e3e4e6` / `#121213` | The text colour: a primary button is black in light and white in dark. |
| `secondary-container` | `#e7e7e7` | `#232325` | The indicator of the current row in a navigation. |

- `background` was added because the reference puts the cards a step **lighter** than the
  page in both schemes, and the window a sidebar is on white in light but the darkest in dark.
  No M3 role keeps either order in both, so the page has a role of its own and the window is
  `surface-container-lowest`, which in M3 is white in light and darkest in dark anyway.
- What floats moved from the container roles to `surface-bright` in every recipe: in light
  the containers are grey now, and a grey menu on a white card looks dirty.
- A layout's `bg-app` is `surface-container-lowest`, its `bg-pane` the `background`.
- `tertiary` and the status families still come from source colours through HCT tonal
  palettes; charts keep their own series colours (`--mz-chart-*`).
- A brand colour (`color: '#0b57d0'`) changes the primary family only; the greys stay.
  Material's `variant` and `contrast` options are gone with its schemes.

**Schemes.** Each token holds both values:

```css
--mz-color-primary: light-dark(#65558f, #cfbdfe);
```

`color-scheme` decides which one applies. `:root` is `light dark` (follow the
OS); `.light`, `.dark` and `[data-mz-scheme]` force one.

**Muted.** `text-muted` (`--mz-muted`) is `on-surface-variant` made as faint as
4.5:1 allows, per theme and scheme. For the headings of groups and other text
that should step back behind the rows it belongs to.

**Generation.** `generateScheme({ seed })` in `@muz/ui/color` gives the full light and dark
scheme: the greys above, with the primary family from a brand colour when there is one (its
own tone in light when it can carry white text). `theme` only scopes the CSS.

- Default palettes are generated by `pnpm gen:tokens` into
  `css/tokens/*.colors.css` and committed. A test fails if they drift.
- An app's brand colour is set with `color: '#0b57d0'` in the module or plugin
  options. The scheme is generated **at build time** and shipped as plain CSS.
- Per-tenant branding at runtime: import `@muz/ui/color` in the app and pass
  the result to `<MProvider :tokens>`. This is opt-in because it bundles the
  colour library (~260 KB unminified).

**Tone.** A component's `color` prop maps to a `tone-*` utility that points four
variables at one accent family. Recipes then write `bg-tone text-on-tone` once
instead of a compound variant per colour.

**Tonal** means a 10% wash of the accent over the surface behind it
(`bg-tone-tint`), with accent-coloured icons and labels, in both themes. This
deliberately departs from Material, whose solid `*-container` colours are too
strong at the size of an alert, above all in dark mode. The strength is one
token, `--mz-tint-opacity`. The container roles stay in the contract for small
areas. A tint is see-through: anything floating over content needs an opaque
surface instead.

### 5.4 Shape, elevation, state, motion, type

| Token group | Tokens | Tailwind |
|---|---|---|
| Shape | `--mz-shape-xs … 4xl`, `--mz-shape-full` | `rounded-xs … rounded-4xl`, `rounded-pill` |
| Elevation | `--mz-elevation-1 … 5` | `shadow-elevation-1 … 5` |
| Elevation of a panel with an arrow | `--mz-elevation-drop-1 … 5` | `drop-elevation-1 … 5` |
| State layers | `--mz-state-hover / focus / pressed / dragged` | `opacity-hover` … |
| Focus ring | `--mz-focus-ring-width / offset / color` | `focus-ring` |
| Easing | `--mz-ease-standard`, `--mz-ease-emphasized` (+ accelerate / decelerate) | `ease-standard` … |
| Type roles | — | `text-display-lg … text-label-sm` next to Tailwind's `text-xs …` |

Things to know:

- **Type scale (the user's rule).** At a component's default size (`md`) everything is 14px
  (`text-sm`): rows, labels, fields, buttons, body text. It was 12px (`text-xs`) until
  2026-12-07, when the user asked for 14px; `sm` and the 11px secondary text did not change. Secondary text (descriptions, group
  labels, counts, key hints) is 11px (`text-[0.6875rem]`). One step up, 14px (`text-sm`,
  medium), is only for the title of a container: a card, dialog, drawer, the notifications
  panel, the app bar, and for a search field. A page's title (`MPageHeader`) is one step more,
  16px. Larger sizes come with `size="lg"`, and figures
  (a metric's value, a clock) are display type. Components that defaulted to `lg` (the
  sidebar, the command center's rows) are `md` now; the user found 14px and 16px text
  inconsistent with the fields and buttons.
- **An avatar in a menu row is as wide as an icon**: it keeps its size and reaches into the
  gaps (`-mx`), so the text of every row starts in one place. The same for the tonal circle
  of a coloured command.
- **Tailwind's radius scale is re-pointed at the shape tokens.** `rounded-md`
  in app code means "the theme's medium corner" and becomes square in `sharp`
  mode. This is deliberate, so app code follows the shape setting too.
- **`radius` prop**: components with a visible container take
  `radius="none | xs | sm | md | lg | xl | full"`, mapped through
  `RADIUS_CLASS` to the shape tokens. Unset means the recipe decides. `shape`
  stays the app-wide switch: in `sharp` mode every radius is 0. To change one
  kind of component everywhere, use `defaults: { MButton: { radius: 'md' } }`.
- `rounded-pill` is the fully-rounded *token* and goes square in `sharp` mode.
  `rounded-full` stays a true circle; use it for avatars and radio buttons.

**Elevation is soft and the same in both themes** (the user's call). Material's shadows were
too heavy, and a first softer try (`0 8px 24px` at 8%) too faint. Every level is two shadows:
a near one that draws the edge and a wide one that lifts, from `--mz-shadow-near` (10% of the
shadow colour) and `--mz-shadow-far` (14%); level 3 is `0 2px 5px` and `0 6px 18px`. The
shadow colour is a blue-black (`#11111a`) in light. In dark both are about four times as
strong (40% and 55% of black), because a shadow on a dark page otherwise does not show.
The drop versions halve the blur, as a filter blurs twice as much per pixel.

**Motion can be switched off** at four levels, nearest wins:
`disableAnimation` in the config, on `<MProvider>`, in `defaults` for one kind
of component, and as a prop on every component (`false` turns it back on).

- It sets `data-mz-motion="none"`, which sets `--mz-motion-scale` to 0. Every
  library duration is a `motion-200`-style utility multiplied by that token, so
  CSS transitions need no further work, nesting works, and the app's own
  animations are untouched. The OS "reduce motion" setting does the same.
- Script-driven motion (the wave ripple, Vue transitions, spinners) reads
  `useMotionSetting(props).animationDisabled`.
- Feedback is never removed, only its movement: hover and press states are
  instant, the spinner becomes a still hourglass, `closed` still fires.

**Rows and hovers are light** (the user's call, said more than once and with feeling). A
row under the pointer is `bg-row-hover`, 3% of black in light and of white in dark. A
chosen row (checked in a menu, the current page, an expanded log line) is `bg-row-selected`,
5%. Both, or pressed, is `bg-row-pressed`, 7%. Menus, lists, the command center,
notifications, the log viewer and small hover targets (calendar days, clock cells, the
buttons in fields and dialogs) all take these; a row is never tinted with its tone, and
no hover is a literal `on-surface/8`. State layers of ripples are lighter than the spec's
8 / 12 / 12 / 16 too: 5, 8, 10 and 12% in both themes.

**Scroll bars** are styled everywhere, as far as each browser allows (the user's wish).

- Every element gets a thin scroll bar with a faint thumb (`on-surface` at 24%) and no
  track. The rule is on `*` and not on the root: `scrollbar-color` is inherited as a
  computed colour, so a dark part of a light page would get the page's light thumb.
  Measured in Chrome and WebKit, a `.dark` box in a light page gets the light thumb.
- The standard `scrollbar-width` and `scrollbar-color` are for Chrome, Edge, Firefox and a
  Safari that has them (27 does). Older Safari gets the same slim pill through `::-webkit-scrollbar`
  (a transparent border around a clipped background, darker under the pointer), behind
  `@supports not (scrollbar-color: auto)`, because Chrome ignores those pseudo-elements
  once the standard properties are set anyway.
- Styling a scroll bar does not turn off the overlay scroll bars of macOS; they still only
  show while scrolling, now in these colours.
- `--mz-scrollbar-thumb`, `--mz-scrollbar-thumb-hover` and `--mz-scrollbar-track` change
  the colours. `scrollbar-none` hides a scroll bar in every engine, for rows of tabs and
  chips. It replaces `[scrollbar-width:none]`, which old Safari ignored.

### 5.5 Configuration and provider

There are three levels. Use the highest one that works.

**1. Build options** (`muz` in `nuxt.config`, or `muz({...})` in `vite.config`).
Things that produce CSS or affect the bundle:

```ts
muz: {
  theme: 'material',          // default theme
  themes: ['normal'],         // extra themes switchable at runtime
  color: '#0b57d0',           // brand seed → generated scheme CSS
  scheme: 'auto',             // default until the visitor chooses
  shape: 'rounded',
  ripple: 'wave',             // default: wave for Material, none for Normal
  disableAnimation: false,
  icons: { style: 'outlined', weight: 400, grade: 0, fill: false, names: [...] },
  defaults: { MButton: { variant: 'tonal' } },
  prefix: 'M',
}
```

**2. Runtime settings** (`createMuz()` in a Vue app; `app.config.ts` in Nuxt).
The same keys minus the build-only ones. They are reactive:
`useMuzConfig().theme = 'normal'` re-themes the app.

**3. `<MProvider>`** for a subtree:

```vue
<MProvider scheme="dark">…a dark sidebar in a light app…</MProvider>

<MProvider
  :tokens="{ 'color-primary': '#00b96b', 'shape-md': '2px' }"
  :defaults="{ MButton: { size: 'lg' } }"
>
  …a branded section…
</MProvider>
```

`MProvider` writes only the attributes and custom properties it was given, on
an element with `display: contents`, so the CSS cascade does the rest. It also
provides a derived context for the settings components read in script (theme,
ripple mode, icon family, default props).

Compared with Ant Design's `a-config-provider`: Ant computes styles in
JavaScript from the token object at runtime. Here tokens are CSS custom
properties, so the app-wide case costs nothing at runtime and the provider is
only needed for exceptions.

**Default props.** `defaults` sets default props per component, from the app or
from any provider. Precedence: prop passed by the parent → nearest provider's
`defaults` → the component's built-in default.

### 5.6 Colour scheme and server rendering

- The visitor's choice (`light`, `dark`, `auto`) is stored in `localStorage`
  by VueUse `useColorMode`, which also puts `light` / `dark` on `<html>`.
- A small blocking script in `<head>` applies the stored choice before first
  paint. The Nuxt plugin and the Vite plugin inject it automatically.
- The server cannot know the stored choice. Until the app has hydrated,
  `useColorScheme()` reports the configured default, so markup that depends on
  it (a toggle's icon) matches the server output. Colours are already correct
  at that point because they come from CSS.

```ts
const { preference, resolved, isDark, toggle } = useColorScheme()
```

### 5.7 Icons

```vue
<MIcon name="home" />
<MIcon name="favorite" fill :weight="600" :grade="-25" :size="32" label="Favourite" />
```

- Rendered as a ligature in a fixed 1em box (no layout shift, decorative by
  default, `label` makes it an image for assistive tech).
- Fill, weight and grade are inherited custom properties (`--mz-icon-fill`,
  `--mz-icon-weight`, `--mz-icon-grade`). A parent can restyle every icon
  inside it with one class, e.g. `data-selected:[--mz-icon-fill:1]`, and the
  change animates. Optical size follows font size automatically.
- Three families: `outlined` (default), `rounded`, `sharp`. Only the families
  listed in `icons.style` / `icons.styles` are loaded.
- The symbol font uses `font-display: block` and no fallback fonts, so icon
  names never flash as text. Only the default family is preloaded.
- **Set `icons.names` before shipping an app.** The full font is 3.5–5.4 MB
  per family; a subset of 15 icons measured about 19 KB.

### 5.8 Ripple

`<MRipple />` is a child of any `position: relative` control and reacts to its
parent.

| Mode | Hover | Press |
|---|---|---|
| `wave` | state layer fades in (CSS) | circle grows from the pointer (Web Animations API), timings from Material Web |
| `sweep` | bar slides in from the leading edge (CSS) | bar opacity increases (CSS) |
| `none` | nothing rendered | the recipe's own hover styles |

Feedback uses `currentColor`, so it matches the control's content colour as
Material specifies. It is hidden in forced-colors mode and respects
reduced-motion.

### 5.9 Component authoring contract

Every component is a folder:

```
components/button/
  Button.vue            structure, behaviour, accessibility
  button.ts             prop and slot types
  button.material.ts    Material recipe
  button.normal.ts      Normal recipe
```

Rules:

1. Props go through `useDefaults(_props, 'MButton')`, and are read as
   `props.x` **everywhere including the template**. A bare `x` in the template
   bypasses provider defaults.
2. Classes come from the recipe via `useThemeRecipe`. Classes shared by both
   themes may sit in the template.
3. Every component accepts `ui` (extra classes per named part) and `class`
   (extra classes for the root), and merges both through the recipe with
   conflict resolution, so `class="rounded-none"` replaces the recipe's
   `rounded-pill`. `class` must be declared as a prop for this; an undeclared
   class would fall through and merely sit next to the recipe's classes.
4. State is exposed as `data-*` attributes (`data-disabled`, `data-loading`,
   `data-selected`) and styled with Tailwind's `data-*:` variants.
5. Colour comes from a `color` prop mapped through `TONE_CLASS`, corners from
   a `radius` prop mapped through `RADIUS_CLASS`. A component with a container
   of its own also extends `SurfaceProps` (`elevation`, `bordered`) and merges
   `surfaceClass(props)` after the recipe. Buttons do not: their variants are
   that choice, and their shadow reacts to hovering. There is no `ring` option,
   because a ring is the same line; `class="ring-2 ring-primary"` works.
6. New utilities added to `css/index.css` must also be registered in
   `utils/tv.ts`, or the class merger will mis-resolve them. `test/tv.test.ts`
   covers this.
7. Add the component to `build/manifest.ts` and `runtime/index.ts`. A test
   fails if they disagree.
8. Tests: behaviour, both themes, provider defaults, server render, hydration.
   `test/server.test.ts` renders every component without a DOM; the other tests
   have one even when they render for the server.
9. Every component has `disableAnimation` (default `undefined`) resolved by
   `useMotionSetting`, binds `motionAttr` on its root, and uses `motion-*`
   instead of `duration-*`. `test/motion.test.ts` fails otherwise.

`MButton` is the reference implementation of all nine rules.

**Components that contain other components.** `MAlert` sets the pattern. It
wraps its contents in an `MProvider` that (a) gives nested buttons a fitting
size, colour and variant through `defaults`, which explicit props still
override, and (b) on a coloured container remaps the accent tokens to the
container's content colour, so a nested button of the same colour stays
visible. Cards, snackbars and dialogs should do the same instead of adding
"on dark" props to buttons.

**Things that can be dismissed** use `v-model:open` (default `true`, works
uncontrolled), a `close` event that `preventDefault()` can veto, and a `closed`
event after the exit animation. Slots that can dismiss receive `close`.

**Things that can be removed from a list** (tags, chips) only emit `remove`. The
list belongs to the app, so they never hide themselves; `MTagGroup` does it for
`v-model:tags`. `internal/useRemoval.ts` adds Delete and Backspace and moves
focus to the next one, `internal/RemoveButton.vue` is the button.

**Badge, tag or chip.** A badge is a status or a count and cannot be pressed. A
tag is a label on a thing; it can be a link and can be removed. A chip is a
control: a button, or a checkbox or radio button when it is selected. Badges and
tags also take `color="neutral"` (`tone-neutral`). `tonal` is `bg-tone-tint`
everywhere, 10% of the accent.

**Avatars.** `MAvatar` is a picture, the initials of `name`, or an icon, in this order.

- The picture is in the server's markup, so it can fail before hydration. It is
  asked again on mount (`decode()`), and the initials take its place.
- The holes around a dot and between the avatars of a group are cut with masks. A
  ring in the background's colour would be wrong in dialogs and on hovered rows.
  The mask is on the box inside: on the root it would also cut the dot.
- Sizes inside are shares of the avatar (`cqw`, `%`), so `class="size-16"` is enough.
- Tags, chips, rows and options render their `avatar` with it
  (`partAvatarProps`), in the colour of the text around it (`color="inherit"`).
- A circle also in `sharp` mode, unless `radius` is set.

**Kbd.** `MKbd keys="mod+shift+k"` shows a shortcut and does not listen for one; VueUse
does that. Names and signs of keys are in `utils/keys.ts`.

- Everything is mixed from `currentColor`, so it has no `color` prop and fits on a filled
  button, in a tooltip and in a disabled row.
- Keys with a sign have an icon. Control has one only on a Mac, because elsewhere the key
  says Ctrl. A screen reader always gets the name.
- The platform is known after the first render, as the server cannot know it.

**Breadcrumb and skeleton.** `MBreadcrumb` takes `items`, the current page last and
without a link. `max` puts the middle into an `MMenu`. `MSkeleton` is a tint of the
text colour, as tall as a line of it (`1lh`), so it fits on every background and
nothing moves when the text arrives. Deliberately without ready-made cards and
tables: they would never have the size of the real ones.

**Pagination.** `MPagination` takes `total` and `v-model:page` (from 1), and `pageSizes` adds a
select for `v-model:page-size`. Our own and not Reka's: which pages get a button is one function
(`utils/pagination.ts`), and that is all Reka's would do.
- Once there are enough pages there are always as many buttons, so they do not move away under the
  pointer. A gap of one page is that page.
- A new page size keeps the first thing that was shown on the page.
- Buttons have no neutral colour, so those of other pages take the colour of the text. The current
  page is tonal in Material and in a box in Normal, as on Cloudflare.

**Table.** `MTable` takes `rows` and `columns` and sorts, pages, selects and expands them in the
browser, or with `server` only says what a server should send (`v-model:sort`, `page`,
`page-size`, and `total`). Our own and not TanStack Table: what that does here (sort, slice, sets
of keys) is a few lines each, what is hard (fixed cells, virtual rows, cards, dragging) it leaves
to the app, and its API would show through ours.
- A real `<table>` with a `<tbody>` per row and its expanded part: the virtualizer measures one
  element, and below `stack` that element is the card. The space around virtual rows is a
  `<tbody>` above and below.
- Cards are a container query (`stacked:` in css/index.css), so the server sends what fits and the
  width of the table counts, not that of the screen. The cost: with `stack` the table is as wide
  as what it is in, never as wide as its content. `:stack="false"` gives that back.
- Fixed columns are `position: sticky` with offsets from the widths before them: declared ones
  until the headers are measured, so the server has them. Cells are opaque with
  `--mz-row-bg`, mixed from `--mz-table-bg`, which a card sets to its own (`--mz-card-bg`).
- `resizable` and `virtual` freeze the widths the browser gave the first rows and use a fixed
  layout, with an empty column for what is left over, so a narrower column does not widen the others.
- Moving a column: dragging its header, or the arrows on a handle that shows on hover. It moves
  among the columns on its side. `v-model:order` and `v-model:widths` are plain data to keep.
- Clicks on buttons, links and fields in a row are theirs. Without `@row-click` a click selects
  or expands. Rows that can be used are one stop of Tab and the arrows move between them.
- With `server`, sorting and paging wait while `loading` (`lockWhileLoading`), with
  `aria-disabled` and not `disabled`, so focus stays where it is.
- Without rows while loading, the cells of the real columns are skeletons: there they have the
  size of the real ones. A value that is not there is `-`.

**Log viewer.** `MLogViewer` shows log entries, the oldest first as a log is written, and begins
at the newest, at the bottom. Google Cloud's Logs Explorer was the reference for what it holds
(severity icons, timestamp with its zone, a source chip before the message, a chevron that opens
the entry, Jump to now, Configure, full screen), not for how it looks. Not a mode of `MTable`: a
table pages and sorts what it has, a log is a stream that is never all there.
- Always virtual (TanStack Virtual, as `MTable`), one measured element per entry, its expanded part
  included, so expanded and wrapped lines have their own height. 20,000 entries kept 20 to 29
  elements in the page while scrolled end to end in two seconds, with no frame over 17ms.
- The server and the first render have the newest 50 lines (the oldest with `start="oldest"`) in
  plain flow, in a scroller that is `flex-col-reverse` until mounting, so the browser shows the
  bottom before any script runs. Nothing is measured on the server.
- With `server` it never thinks it has everything: `hasOlder` and `hasNewer` say there is more,
  and near an end (`loadDistance`, 600px) it calls `@load-older` or `@load-newer`. These are props
  (`onLoadOlder`), as `MForm`'s `onSubmit`, so a promise is awaited: the edge shows that it loads,
  and a failure offers to try again. A listener without a promise is asked once until the entries
  at that end change, so it cannot be called on every scroll event. `search` and `minSeverity` are
  models the server reads, as in `MTable`; without `server` the viewer filters itself.
- Entries that come in above keep the line in view where it was, to the pixel (measured). The
  viewer keeps the first line in view and its offset on every scroll and writes the place after
  Vue has rendered. TanStack's own `anchorTo: 'end'` was tried and dropped: the Vue adapter hands
  it the new count before the list is taller, so the browser clamped the place (3,956px instead of 4,700).
- `live` (a model; the header switch is there once it is set) follows new entries while the list
  is at the bottom. Scrolled away, it counts them on a floating button that goes back. Jump to now
  does the same; with `hasNewer` it also sends `@jump-to-now`, as only the app can load the newest.
- Severity is the nine levels of Cloud Logging, the names of other loggers read as these (`warn`,
  `fatal`, `trace`), each an icon in a status colour, filled for the more severe. The filter is the
  lowest level shown (`Warning+`), the convention of log levels, and not a set of checkboxes.
- Timestamps are `2026-12-05 14:03:21.123`, the same in every language, in `UTC` until the
  visitor chooses `local`, which is known only after mounting. The column is as wide as that text
  in the monospace font (0.6em a character), and below 36rem of its own width it drops the date
  (a container query, so the server sends it right).
- An expanded entry shows its **fields** first (the user found a block of JSON on a white box
  with a lone copy button too heavy): one line per value by its path (`httpRequest.status`),
  without what the line already says (time, severity, message, source), and the payload's
  own keys at the top, as the prefix `payload.` says nothing. **JSON** is the other view,
  one choice for all entries (`v-model:detail-view`). Both hang under the line from its
  severity on, beside a guide line as in nested lists, with Fields, JSON and Copy in one row.
- The JSON view is pretty-printed JSON cut into keys, strings, numbers and literals by one
  regular expression and coloured with status roles; the field values take the same colours. `MCodeBlock` was not used: it is in
  `@muz/ui/code` with Shiki (134 KB gzip), and the log viewer is in the main entry. The `detail`
  slot takes an `MCodeBlock` when an app wants one.
- An ARIA feed: lines are `article`s with `aria-posinset` and `aria-setsize` (-1 while more can
  be loaded), one stop of Tab, the arrows and Page keys between them; Enter, Space and the side
  arrows open a line, Ctrl+C or Cmd+C copies it when no text is selected. A click with selected
  text does not open the line, so messages can be copied with the mouse. No checkboxes:
  `@row-click` is the selection, for a panel beside it.
- Full screen is `fixed inset-0 z-40` with the body's scroll locked, not the Fullscreen API: in
  that, menus in a portal at the end of `<body>` would not be seen. Escape leaves it.
- `@viewing` gives the times of the lines in view for `MHistogram`'s `viewing`; `scrollToTime`
  goes to a bar that was clicked.

**Stepper.** One component for both directions, driven by `steps`. A step counts as
done once someone has been past it, and going back does not undo that; `complete`
on the step decides otherwise. It is a list of buttons with `aria-current="step"`,
not tabs, because the steps have an order and a state. A vertical line folds its
panels out between the steps, the other variants have them beside. `next` in the
last step sends `finish`. When the button that was pressed disappears with its
panel, focus goes to the new panel.

**Timeline.** For what happened; what someone has to do is a stepper. `items` or
`MTimelineItem`s, which know nothing of each other, so everything between two of them is CSS:

**Card.** What tables, charts and metrics are put in, so it knows nothing about any of them.
- Two questions are kept apart: `variant` is what the box looks like, `layout` where the
  header and footer are (in the box, on a tray around it, or outside). Every mix works, as the
  box is a class on either the root or the panel.
- `title-variant="label"` is the quiet title of a metric. `media` goes to the edges, `flush`
  takes the space away for a table or list, `MCardSection` draws the lines between parts. A
  `flush` card tells a `flush` list its space (`--mz-list-inset`), so their text lines up.
- **`--mz-card-bg` is the colour of the surface under something**, for parts that must
  cover what scrolls below them (fixed cells of a table or a cohort table, gaps of a heatmap,
  a pill over a bar list). Cards, dialogs, drawers, popovers, a filled sidebar and the parts
  of `MAppLayout` set it. Without one it is the page (`background`), not `surface`: a table
  put straight on the page painted white cells on the grey page.
  A data table should read the same variable.
- A card that can be pressed is not itself a button: that may not hold other buttons. A button
  or link lies behind the content, the content lets the pointer through, and what can be used
  in it does not. Attributes and listeners meant for a button go to it.
- A collapsible header is the same thing once more. The accordion stays for several that
  belong together.
- `MCardGroup` is a grid: as many cards as fit, at most `columns`, or as many as `columns`
  says per screen width. Its settings reach its own cards and not the cards in those. `joined`
  draws the lines as a one pixel shadow past the end and the bottom of each card, which the
  group cuts off at its edge. Borders pulled out by a pixel were rounded back in at some zooms,
  as a sliver beside the group's own line. Forced colours have no shadows and use the borders.
- `MButton` with an icon and no label is square.

- An event is a subgrid of its list. Circles and times share a column, however wide.
- The line above a circle belongs to the event before. It takes its look from there
  through a sibling selector (`data-mz-line`, `data-mz-dashed`).
- Sides and ends are custom properties and not `group-*`, because an event can have a
  timeline in it.
- `alternate` becomes one side in a container narrower than 28rem.

**Progress.** `MProgressBar` and `MProgressCircle` are two components, because a bar
has a label and a buffer and a circle has a middle. They share `useProgress`. No
`value` means nobody knows how long it takes. The bar moves by one transform, which
carries both the part that is done and the rest behind Material's gap. The
percentage is rounded down, so nothing says 100% before it is done. Without
animations an unknown value is stripes or an hourglass. `internal/Spinner.vue` stays
the busy mark inside controls. A file that is sent has one of them in its row, which
keeps its height.

**Lists and menus.** Vuetify, MUI and the rest build menus out of list items,
and a row turns up everywhere: settings, sidebars, rails, submenus. So there is
one row, `MListItem`, and what is around it decides what it is:

| Around it | The row | With items inside |
|---|---|---|
| `MList` | `button` or link in a real `ul` | folds out below it; a link gets a separate arrow button |
| `MList rail` | an icon with its text as tooltip | a menu beside it |
| `MMenu` | `menuitem`, `menuitemradio`, `menuitemcheckbox` (Reka) | a submenu |

- The list or menu provides `LIST` (`list/context.ts`); the row reads it once
  and branches on `kind`. Anything new that holds rows provides the same.
- `items` takes the same thing as data: rows, groups and dividers, to any depth.
  `ListEntries.ts` renders it for all of them.
- `v-model` on a list, group or menu selects the row's `value`. A menu starts
  without the selection around it, except the one a rail opens.
- What is selected is `data-active` on the row, and a `to` link is marked by the
  router through `aria-current`. `current:` styles both without script.
- Menu rows are 32px with 12px text. Material's go from edge to edge, as in the
  spec, Normal's are inset.
- A dialog opened from a menu gives focus back to the menu's trigger, because
  the row is gone by then (`useOverlay`).

**Tabs.** `MTabs` holds `MTab`s and `MTabPanel`s, or takes `items`.

- Reka does roles, keys and the ids between tab and panel. With `nav` the same
  tabs are links in a `nav`, without any of it: links are not `role="tab"`.
- The first tab is selected without a model. It is read from the slot, so that
  the server selects it too.
- As in Material Web, every tab has its own indicator and CSS shows the one of
  the selected tab (`current:`). It is there before hydration and nothing has to
  be measured. Only a change is animated, from the old tab to the new one
  (`useIndicator`).
- `plain` takes away the hover and press layer of tabs on a line (the user's wish).
  Text colour and indicator stay.
- `primary` and `secondary` are from the spec. `tonal` and `segmented` are ours,
  for toolbars and cards. Their mark is a box that slides, so they have no
  state layer: it would show as a second box under it. Hover changes the text.
- Tabs on a line are square. `radius` rounds the corners away from it.
- `useDirection` gives Reka the page's direction, which it otherwise takes to be
  left to right. Anything on Reka with arrow keys to the side needs it.
- `useLink` turns `to` and `href` into an element; `useLinkResolver` does the same for
  rows of items (breadcrumb, rail, bar list, command center). Every `to` in the library goes
  through it. In Nuxt it is `NuxtLink`, which prefetches and treats `https://…` as external; the
  module marks `NuxtLink` global, because a component looks it up by name at runtime and Nuxt
  otherwise imports it only into templates that name it. In a Vue app it is vue-router's
  `RouterLink`, except for an address outside the app, which RouterLink cannot take and which
  becomes a plain anchor. Without a router every `to` is an anchor. `href` is always an anchor.
- `MButton` takes `to` (the user's call: a link button should be the app's link, not
  `as="NuxtLink"`). A disabled or loading link is an anchor without an address.

**Command center.** `MCommandCenter` opens with ⌘K or Ctrl+K and searches everything the
app can do or go to. Material has no command palette, so it is Material's search view: a
search line over a divider, results below, docked near the top of the screen and full screen
on a phone. The AlignUI pages showed what such a box holds (filters, groups with "see all",
pages, quick actions, columns, a list beside), not how it looks (the user's call).

- The rows are our menus' rows (`list` recipe, `kind: 'menu'`), so a highlighted row, a
  badge, a shortcut and a disabled row look as they do in a select. Focus stays in the search,
  a combobox pointing at the highlighted option (`aria-activedescendant`), as in our pickers.
- Searching uses `createRank` from the pickers. What is inside a page is found from the start,
  after its path (`Billing › Tax IDs`), a little after what is on the first page.
- A row with `items` or `groups` opens a page in the box, as an opened notification does:
  a button back, Backspace in an empty search and Escape go back before Escape closes.
- A group with `max` ends with a row that opens all of it: a row and not a button in the
  heading, so it is reached with the arrows and the listbox holds only options.
- Filters are filter chips with counts, or the drawer's pills beside the results; on a phone
  always chips. `idle` groups (recent, quick actions) leave once something is typed.
- `inline` is the box alone, which the docs use so the demos can be tried in place.
- `loading` is a 2px line on the field's bottom edge, as Material's search, with no text of its
  own (`loadingLabel` is for screen readers). With nothing to show yet, it holds the place of the
  results with that label, so the box does not shrink to a strip and nothing says there are none.

**Notifications.** `MNotifications` is a bell with the count of unread ones that opens a
box, or the box alone with `inline` (a drawer, a page, a card). The AlignUI pages were
references for what such a box holds, not for how it looks (the user's call).

- A notification is a three-line Material list item: an icon in a tonal circle or an avatar,
  where it comes from and when above a title and two lines. Unread is a dot and a medium title,
  so it is not colour alone; the dot has a hidden word for screen readers.
- `All` and `Unread` are our primary tabs, as everywhere (secondary ones looked like another
  component, the user's eye), their line from edge to edge, the button to mark all as read beside them;
  without tabs that button is in the header. The bell's badge sits beside the button and not
  in it, so the button stays the popover's trigger.
- One opens in the box, as a page of a top app bar: a button back, where it comes from as
  the title, the whole `body` and its `actions`. Focus goes to the button back, and back to
  the row it came from. The way in slides from the end, the way back from the start.
- Opening one reads it at once and sends `@read`; the app keeps it. The box remembers what it
  read until the items say so too, so it never waits on a server.
- "2 minutes ago" depends on the clock, so it is written after mounting, with its
  `datetime`; `now` lets the server write it. It ticks once a minute (`relativeTime`).

**Navigation rail and sidebar.** `MNavigationRail` is Material's rail; `MSidebar` is a
whole navigation, ready to use, made of it, `MList`, `MTabs` and `MMenu`.

- The rail is 80dp: the current place in a pill behind a filled icon, its name below. The
  state layer is on the pill but reacts to the whole place, which is the target; so is the
  focus ring. A place with `items` opens them in a menu (`v-model:selected`). A place is a
  function and not a template, so what the menu puts on its trigger reaches the element.
- `sections` are parts of an app with rows of their own, `items` one list. Sections are in
  the rail beside the rows; the rows are an `MList` with pills (Material's drawer), so groups,
  rows that fold out and counts are the list's. Tabs above the rows were tried and removed:
  four of them do not fit a drawer and looked cramped (the user's call).
- Folded: with a rail the drawer goes and the rail stays, its sections open their rows in a
  menu; without a rail the list becomes `MList rail`. The toggle is at the top, as Material's menu button. A row chosen anywhere,
  also in such a menu, shows its section.
- It does not decide what the app around it looks like: `plain` sits on what it is on (a page
  in a box beside it), `bordered` has a line at its end, `filled` a colour of its own. Every
  project has another layout, so that is the layouts' work (5.12).
- `fontSize`/`iconSize` set the text and icons of the rows, `railFontSize`/`railIconSize` those
  of the rail (12 and 24 by the spec; its pill grows with the icon), as numbers in px written
  in `rem`. The rows' sizes are variables read by their button.
- The names in the rail are regular, and medium only when current. The spec's medium weight
  made 12px in the rail look larger than 12px in the rows beside it (the user's eye).
- A group of `MList` folds with `collapsible` (and `v-model:open`): its heading is the
  button, with Reka's Collapsible and the same animation as a row with items. A group with the
  current row starts open. In a rail and a menu it does not fold.
- A place or section with `end` is at the bottom of the rail, such as settings, and `account`
  is who is signed in below everything: an avatar that opens a menu headed by the name and
  the email (`internal/Account.vue`). Without a rail it is a row at the bottom of the sidebar,
  and its avatar when folded. The `footer` slots stay for anything else.
- Its rows are `MList navigation`, Material's navigation drawer: quiet text (`on-surface-variant`)
  that is full on hover, and the current row in the `secondary-container` indicator with
  `on-secondary-container` text. With the grey palette the tinted look made the current row
  the quietest of all (the user's report). The rail keeps its own look.
- In an `MAppLayout` it folds with the layout, which keeps that between visits; in the layout's
  drawer it never folds and a row closes the drawer (5.12).

**Snackbars.** `useSnackbar()` gives the app's queue, `<MSnackbarHost />` in the
root component shows it, and `MSnackbar` is the bar alone.

- `components/snackbar/queue.ts` decides who is shown. It belongs to the app
  (`createMuz`), never to the module, or server requests would share it. Outside
  components it is `muz.snackbar`. On the server it takes no messages.
- Three at once, the others wait. One leaves completely before the next comes.
  The same plain message starts its time again instead of repeating, an error
  passes others that wait, and an `id` replaces a message in place.
- Reka's Toast does the timers and their pauses, swipes, F8 and what is read out.
  Its own list has a limit but hides what is over it, so it is not used: each
  `ToastRoot` gets an object of ours in the `toast` prop.
- The host is `z-60`, above dialogs. It is inside an element with `aria-live`,
  which a modal does not hide. A press on it does not close what is open.
- Focus goes back to where it was before someone pressed something in a snackbar.

### 5.10 Forms (Phase 2)

**Checkbox, radio and switch (built)** are native inputs, not Reka's. The browser then
does form submission, validation, labels and arrow keys, and they work before
hydration. How it fits together:

- `internal/Choice.vue` draws all three, from one recipe in `components/choice/`.
  `useChoice` keeps the native input and the model equal, `useChoiceGroup` is
  the state of the two groups.
- The input is invisible and covers the whole component. Every press is one
  native click, and links and buttons sit above it (`z-2`). A `<label>` around
  everything could not contain buttons.
- State styles use `peer-*` and `has-*` on the native input, so a click shows
  before hydration. On mount the model adopts such a click. `checked` is bound
  through `v-bind="object"`, because Vue resets a plain `:checked` on hydration.
- A control whose input covers more than its state layer marks the input
  `data-mz-host` and the part with the layer `data-mz-control`, and `MRipple`
  then follows the input.
- Everything in the control is a fraction of `--mz-choice-size`, which
  `controlSize` sets; `size` sets the text and, by default, the control. The
  state layer reaches 7px past the control, and the gap before the text is 14px.
- The switch differs from Material 3 on purpose: the thumb never changes size
  and only slides, by a transform, in 150ms. The state layer around the thumb is
  there with a `thin` track only; it would cover half of an `inset` one.
- `track` is the style of a switch: `inset` (the default) or `thin`, a line
  behind a larger thumb. `thin` has no room for `checkedText`. It is not called
  `variant`, because that is `plain` or `card` for every choice.
- `loading` is not `disabled`: the input keeps focus and its value in the form,
  and a prevented click leaves it as it was. In a group the spinner is on the
  choice that was changed last.
- `internal/Spinner.vue` is the busy mark of every control, buttons included. A
  glyph from the icon font wobbles when it turns.
- `MOtpField` is one native input over the boxes, not one per character. So paste,
  Backspace and the code a phone offers from a message are the browser's. Its
  selection is what says which box is meant: a character in it is always selected, so
  typing replaces it. A `useTextControl` masker leaves out what is not in the code.
- `MSlider` draws its own line and thumbs. Each thumb has an invisible
  `<input type="range">` for the keyboard, the form and screen readers. Two native
  ranges on one line cannot be pressed reliably. Our own pointer code also gives the
  thumb its grip (it does not jump), takes apart two thumbs in one place, and goes back
  when a finger scrolls the page instead. A model with two numbers is a range.
- **Dates** are text: `2026-12-05`, `2026-12`, `14:30`, `2026-12-05T14:30`, as an API
  and a native input have them. Not `Date`, which is a moment and another day in
  another time zone. A range is `[start, end]` or `null`, never half of one. We
  calculate with `@internationalized/date`, which Reka needs anyway, and whose table of
  first weekdays is the same on the server and in each browser. It is not in the API.
- `MCalendar` is our own and not Reka's: one grid for days, months and years, in which
  the same code chooses and moves. The server does not know which day it is for the
  visitor, so nothing that depends on today is rendered before mount (`useToday`).
- With `confirm` a calendar keeps what is chosen to itself until Apply. The form, `v-model`
  and `select` know nothing of it. Its footer can be replaced in parts or as a whole.
- `MClock` is columns, or a dial that is one `slider` for a screen reader. Whatever is
  pressed, the result is a time that can be chosen: the nearest one in that hour.
- The four **date and time fields** are one engine: `internal/DateInput.vue` has the model,
  the rules and the panel, and `useDateInput` one native text input of which always one
  part is selected. The parts are what is true, and the model is read from them: `null`
  while something is missing. Nothing typed stays in the element, so it can hold nothing
  but a date. One input and not a row of spinbuttons, because phones, password managers
  and paste know what to do with it.
- In between there is only wall time, text without a zone. `timeZone` converts at the edge.
- What cannot be chosen can be typed, and then `setCustomValidity` and a message say so,
  once the field is left. A panel that has a time waits for Apply, since a time is chosen
  in several presses.
- A range of times has both clocks beside each other. A switch between them hid the half
  that matters for the other.
- A checkbox, radio or switch without a description has an ordinary label, one size
  smaller than with one, where it is the title of two lines.
- **Chips** that can be selected use the same `useChoice` and `useChoiceGroup`,
  with markup of their own: the input lies in the chip's `<label>`, below the
  remove button. With `v-model` or a `value` in an `MChipGroup` a chip is an input,
  decided once in setup; otherwise it is a button. A group without `multiple` is
  radio buttons, and a second press clears it unless it is `required`.
  `selected:` styles a chip that is on and needs no script. `color` has no default:
  grey as in Material when it is not set, the whole chip in colour when it is.
- `error`, `invalid`, `required` and `disabled` are plain props. `MField` will
  set them from Regle.
- A group hands its look down through `MProvider` defaults, so one choice can
  still differ. A checkbox with its own `v-model` inside a group is not part of it.

**Text field and textarea (built)** are native elements in `internal/Field.vue`, which
Select and the others will use too. `internal/useTextControl.ts` is the model.

- `labelPlacement` is `floating`, `top` or `start`. Material floats, Normal is above.
  A provider default changes it for an app.
- The label floats with CSS only. `--mz-rest` is 1 while the control is
  `:placeholder-shown` without focus or autofill, so there is always a
  placeholder, if only a space. Nothing waits for a script.
- The gap in an outlined field is a `<legend>`, so it works on any background.
- Placeholder, prefix and suffix appear after the label has left and are gone at
  once when it comes back. Fading them out would put two texts on top of each other.
- Lines are quieter than Material's until the pointer or focus is there (the
  user's wish). They are below 3:1; label, text and focus carry the field.
- `surface` is a see-through background (5% of `on-surface`, 7% under the pointer, 3%
  with focus) for any variant, so that a field fits on a dialog or card of any
  colour. With `variant="text"` it is the look of Squarespace's forms, which the
  user likes: label above, no line until focus.
- A field is as tall as a button of its size. `filled` and `underlined` with a
  floating label need two lines and are taller.
- Text is 16px on iOS in every size, because Safari zooms in on less.
- `value` is in the server's markup only. Vue writes it while hydrating, which
  would undo what was typed before. On mount the model adopts that text.
- Browser validation shows its message where `error` goes. Forms with Regle set
  `novalidate`.
- `MTextarea` grows through a hidden copy of the text in the same grid cell, not
  `field-sizing`, which not every browser has, and not a script.
- `mask` is our own (`utils/mask.ts`), not maska: it knows letters of every alphabet,
  keeps no copy of what is typed, and compares with the text before the change,
  so digits of the pattern (`+90`) are not mistaken for the visitor's. The model
  is the text as shown, or only what was filled in with `unmasked`.
- Dates and codes will be components of their own, as numbers are. Their models
  are not strings.
- `MNumberField` has `number | null` as its model. It is a text input with
  `role="spinbutton"`, not `type="number"`, which has no separators, loses what it
  cannot read and changes with the mouse wheel.
- It is not built on Reka's NumberField: that one knows the number only when the
  field is left, and does not have what `useTextControl` does (text typed before
  hydration, form reset, browser validation). The number's text is a masker
  (`utils/number.ts`), so both fields share one control.
- A point and a comma both start the decimals while typing, because a phone has
  only one of them. Typing `1,234` in full in English still gives 1234, unless three
  decimals are allowed. Pasted text may have either notation.
- Currency, unit and percent sign are beside the number and not in its text. The
  cursor cannot get between them, and they follow the plural (`1 day`, `2 days`).
- `min` and `max` apply when the field is left, since 5 is on the way to 50. Only a
  number that was typed is corrected; one from the model stays as it is.
- With `name`, a hidden input carries the plain number. Until the page is
  hydrated it has the number from the server, so this field needs a script.
- `MSelect`, `MAutocomplete` and `MCombobox` are one component inside
  (`internal/Picker.vue`, with its state in `usePicker.ts`). Three names, because
  they answer three questions: read a list, search a list, or type with suggestions.
- The list is data and not elements. Focus stays in the field and
  `aria-activedescendant` says which option is meant, so an option does not have to
  be in the page to be the one Enter takes. Reka's Select and Combobox register
  elements; of Reka it uses the popover: position, Escape, layers.
- Virtual without a prop: above 100 rows only those in view are in the page (TanStack
  Virtual, which Reka brings along anyway). Below that all of them are, which costs
  nothing and lets a short list be wider than its field.
- The space around virtual rows is the height and padding of the list, not elements
  above and below: while Vue swaps rows the list would be short for a moment and
  the browser would scroll back.
- Search ignores capitals and accents, with Turkish `ı` and `İ` (`utils/search.ts`).
  Every word must be there, and better matches come first. `MHighlight` marks them
  and is exported, for rows and search results of an app. Its mark is the `warning` container by
  default, a marker's yellow: it took the tone of what it was in, and on a page without
  one it had none (the user saw nothing). Another `color` gives that family's container.
- An autocomplete highlights the first match, so Enter takes it. A combobox does
  not: there Enter means the text.
- A hidden native `<select>` with only the chosen values gives the form its data,
  `required` and reset.
- Options are `value` and `label` as in the groups of choices. No `item-title` props:
  one `map` in the app says the same.
- A field for tags is `MCombobox multiple` without `options`.
- `locale` is a setting of the app and provider, `en` when not set. It is never
  read from the browser: the server would not know it and the markup would differ.

**File upload (built)** is a native `<input type="file">` that covers the box, so
the keyboard, `required` and the form are the browser's. `internal/useUploads.ts`
sends the files.

- `v-model` has `File`s, and plain objects for what is on the server. `upload` is a
  function of the app, not a URL: every backend wants something else. Its answer
  takes the place of the file, so a form ends up with what the server knows.
- Dropped and pasted files are written back into the input through
  `DataTransfer`, so a form without any script of its own sends them.
- `accept` is checked by us as well, because the browser only applies it to its own
  window. A file without a type is judged by its name (`utils/file.ts`).
- A file that does not fit is left out with a message. It does not make the field
  invalid: what is in it is fine.
- The box catches every drop, also when it is disabled. Otherwise the browser
  leaves the page to show the file.
- `MFileIcon` is exported, for lists of files in an app.

**File field (built)** is the same native input in a field as high as the others, for a
file among other questions. `internal/useFiles.ts` has everything that does not depend
on the look (limits, dropping, pasting, sending, previews, the form) and is shared with
`MFileUpload`.

- `multiple` shows tags, as in a select. Text with a count is `:tags="false"`.
- A name is cut before its last letters and its extension, which tell files apart.
- A refused file does colour the field: there is only one line for messages. It goes
  with the next choice, and the native validity does not change.
- The progress of all files is one circle, and one button sends all that failed again.
  Whoever needs that per file uses `MFileUpload`.

- Regle owns validation state. `useRegle` and its helpers are auto-imported in
  both Nuxt and Vite; individual rules are imported from `@regle/rules`.

**Form and form field (built).** `MForm` sends, `MFormField` hands one Regle field to the
control inside it. Named `MFormField` and not `MField`: `FieldProps` and `internal/Field.vue`
are already the text fields' shared box.

- **The control reads them through `useDefaults`**, the one place where a component's props
  come from: a prop passed to the control, then the field and the form around it, then the
  provider's defaults, then its own. So no control has code for forms, every one works at
  once, and a prop on the control still wins. `internal/formContext.ts` has the list of
  controls (`CONTROLS`); the first of them inside a field takes it and provides `null`, so
  the checkboxes of a group do not each show the group's message.
- The field gives `error` (Regle's first message once the field is touched, or its own
  `error`, such as the server's, which wins), `invalid`, `required` (from an active
  `required` or `requiredIf` rule) and `disabled`. Regle's types are not imported: a field
  is anything with `$errors`, `$error`, `$touch` and `$rules`.
- **Leaving a field touches it**, on `focusout` of its element, a tick later: not while focus
  is still inside, or in a panel it opened (something in it is `aria-expanded`). With
  `autoDirty: false` nothing complains before that, which is what the docs recommend.
- `MForm` with `regle` sets `novalidate`, runs `$validate()`, puts focus on the first
  `[aria-invalid="true"]` (or the first control in that group), and calls `@submit` with
  Regle's `data` only when it is valid. Without `regle` the browser validates and
  `@submit` gets the `FormData`.
- `@submit` is a prop (`onSubmit`), not an event, so the form can wait for the promise it
  returns. Meanwhile the form is `aria-busy`, a second submit does nothing, and every
  `type="submit"` `MButton` in it is `loading`, also through `useDefaults`.
- A reset puts back the first values (the controls listen for it) and then
  `$reset({ toInitialState: true })`, after them, so what they write is not touched.
- `disabled` on the form turns off every control and button in it.

### 5.11 Charts and code (Phase 6)

- **`MLineChart`, `MAreaChart` and `MBarChart`** are three thin components over
  `internal/Chart.vue`. They are in the main entry: two small packages that are only
  loaded by who uses a chart are no reason for a second one.
- **Percent, never pixels.** `utils/chart.ts` turns data into positions from 0 to 100.
  Curves are drawn into a box of 100 by 100 that is stretched, with lines that keep
  their thickness (`vector-effect`). Bars, dots, the grid and labels are elements. So
  nothing is measured to draw, and server and browser say the same. The width is
  measured for one thing: how many labels fit below.
- **The axis of the values is a column that fits its text.** It keeps the room for what it
  would say with all series and with each alone, so hiding a large series in the legend
  does not make the chart wider.
- **Labels below are at times people count in**: midnight, a Monday, the first of a month.
  Moments are read in `timeZone` (UTC), as the server does not know the visitor's.
- **Colours.** `--mz-chart-1 … 8` per theme and scheme, checked for colour blindness
  beside their neighbours and for 3:1 on the surface. A series keeps its colour when
  others are hidden. One that is alone is `primary`. `success`, `warning` and so on have
  their own chart version, because the text colours are too heavy for a large shape.
- **Pointing.** A broken line behind the marks and a tooltip beside it. The tooltip is in
  a portal, as cards cut off what sticks out. `v-model:active` is the row, so charts can
  point together and a card can show the value itself. The plot is a `slider` for screen
  readers: arrow keys go from row to row and the values are its text.
- **Bars are placed in whole pixels of the screen** once the plot is measured, always as many
  apart. Edges at fractions of a pixel are each rounded on their own, and the gaps of a dense
  bar sparkline were one and two pixels wide in turn. The bars differ by a pixel instead.
- **The grid is at 5%**, like the guides of a nested list. The line at zero is at 15%.
- Thickness is in pixels (`lineWidth`, or `width` of a series): it is a line. Dots and
  dashes grow with it.
- **`MDonutChart` and `MRadarChart`** draw themselves, as nothing about a circle is like an
  axis. What all five share is in `internal/`: `useChartPointer` (mouse, finger, keys and
  what a screen reader hears), `ChartLegend` and `ChartTooltip`.
- **Donut.** A pie is a donut with `thickness` 100, so there is no second component. The
  slices turn by a value that is tweened, not by CSS: between two arcs the browser would
  take the short way through the middle. Above `max` (8) the smallest rows are one slice,
  as more colours cannot be told apart. A slice that is almost nothing still gets two
  pixels. `active` and `hidden` are names, because the order of the rows can change.
- **Radar.** Its size is container units: the height, or the width without the room that
  the names need at the sides. Its scale is of all series, also the hidden ones, because
  without an axis nobody would see that it has changed. Sines are rounded: their last
  digits are not the same in Node and in the browser.
- **`MHistogram`** (`components/histogram/`) is for logs and other events in real time. It
  is not a bar chart with more props: its axis is continuous time, and what it changes is a
  range. Everything goes through `v-model:range`: the handles, a drag across the bars,
  zooming and moving. A drag is only a new range when it is done, as each one is a request.
  - It counts by itself, single events (`by`) as well as counts in any steps. Bars take
    round times of the zone. `histogramInterval(range)` says which, for a server that counts.
  - `live` moves a track, not the bars, so it is one transform for all of them. It waits
    while someone reads a bar. Zooming keeps it, as that only says how far to look back.
    It steps a whole second at a time and does not slide: a slide that never stops looked
    restless. The server never reads the clock.
  - A handle writes its time only while it is pointed at, has focus or the range changes.
    Always written, the two ends hid the ends of the axis.
  - Times are given back like they were given: a number, a `Date`, or text with or
    without a zone.
  - `MHistogramControls` with `:for` puts the buttons in the header of a card. A card knows
    nothing about a histogram, and the other way round.
  - Time goes from left to right, also in a page that does not.
- **`MChartCard`** (`components/chart-card/`) is the large chart of a dashboard: an `MCard`
  with the title as a label, actions such as what to group by, and a line, area or bar chart.
  - The legend is there also for one series, as it says the total: `summary` is `sum` by
    default, or `average`, `min`, `max`, `last`, a function, `false`. Written with `format`,
    as the axis. A series with its own `value` keeps it, and without values there is none.
  - Its props are those of the charts, and it hands on only what the chosen one knows.
  - Lines are `linear` here: a dashboard has many values that go up and down, and a curve
    makes waves of them.
  - The Normal theme draws the grid broken, as Cloudflare does.
  - `layout="layered"` puts the title, `info` and actions on the tray of `MCard`, as an
    analytics page with filters above. `total` begins the legend with the sum of all values
    of all series: an entry that is not a button, as it hides nothing.
  - A title that chooses what is shown is a control in the `title` slot: `MSelect` with
    `variant="text"` and `w-fit`, or an `MMenu` with a button, which can have submenus.
    There is no title select of its own: any control fits, and the chart then needs `label`.
- **`MBarList`** (`components/bar-list/`) is how many of each: a name, a bar for its share and
  the number, as the top statistics of an analytics page. A list and not a card, as it fits
  in a popover or a panel too; in a card it takes the card's size.
  - The bars are one column of a grid with subgrid rows, so they begin and end in one line
    whatever the names are. `total` makes them shares of a whole the list shows a part of;
    without it the largest fills its bar.
  - Numbers are short as in `MMetric`. A row is a button only with `@select`, a link with
    `to` or `href`. Skeletons only while loading without rows.
  - Without rows, made-up faint rows with `emptyText` over them, as charts do: a dashboard
    keeps its cards in line, and an empty card does not look broken.
  - `v-model:active` is the key of the row that is pointed at or has focus, so a map beside it
    (`MGeoChart`) points together with it. Rows are marked only when it is bound: a list alone
    has no reason to light up rows that are not buttons.
- **`MCohortTable`** (`components/cohort-table/`) is how groups that started together go on:
  cohorts in rows, periods in columns, each value a tile coloured from low to high.
  - Data is `{ label, size, values }`: one value per period, fewer for a young cohort, so the
    table ends in a triangle. `relative` shows counts as a share of `size` or of the first
    value; without it values are shown as given (revenue, a share worked out elsewhere).
  - The maths is in `utils/cohort.ts`, without the DOM. The mean of a period is weighted by
    size when every cohort has one. Heat is rounded to four places: server and browser
    differed in the last digits, which broke hydration.
  - `scale="period"` compares one column, as later periods are always lower and would all be
    pale against the first. The colour is the accent mixed into the card's own background, and
    the text turns light from 60% on.
  - Header and means are one sticky `thead`; names and sizes are sticky at the start, with a
    shadow once something is under them. Tiles are apart by clear borders and not by spacing,
    so nothing shows through gaps while scrolling.
  - Pointing at a value (or focus) marks the tile, its row name, its column header and the
    empty cells of the column through `<col>`, so only those re-render. The values are a grid
    with one stop of Tab; a shorter row keeps the arrow in its last value.
  - Not a card: it goes in a `flush` card and takes its size, as `MTable` does.
- **`MHeatmapChart`** (`components/chart/HeatmapChart.vue`) is a value for two things at once,
  such as the hour and the day, as tiles. It is a chart and not a table: rows of `data` with an
  `x`, a `y` and a value, the chart recipe, `ChartTooltip` and `useChartPointer`.
  - Grid and scale are in `utils/heatmap.ts`, without the DOM. Rows with the same `x` and `y`
    add up, so raw events can be given. `xValues`/`yValues` give every column and row, also
    those without data. A missing value is fainter than a 0, as 0 is something measured.
  - A tile is the accent mixed into a faint grey of the card's background, as in
    `MCohortTable`. With `center` both sides go as far and the other side is `colorBelow`
    (diverging); `steps` makes a few colours that can be found in the legend. Heat is rounded
    to four places, for hydration.
  - `useChartPointer` got `columns`: the plot is still one `slider`, walked as a grid.
  - Tiles are square and at most 4rem, and the chart is as wide as they are, so a few columns
    are not giant squares. `cellHeight` gives rows a height and lets tiles fill the width.
  - It is always left to right: hours and days read that way in every language.
- **`MGeoChart`** (`components/chart/GeoChart.vue`) is a value for each place: countries, or
  the regions of one, coloured from faint to full (a choropleth). The user asked for a "country
  chart"; it is named for what it draws, which is any GeoJSON, as the other charts are named.
  - **`d3-geo` draws it** (ISC, about 11 KB compressed, only in apps that use the chart, as the
    runtime ships per file). Projections, clipping at 180° and fitting are cartography that would
    take long to get right by hand. Like the other charts it is only maths: the paths are in the
    server's HTML, in a box 1000 wide and as high as the shape (`viewBox`), so nothing is measured
    and a new width is only layout. Places are rounded to a tenth (`digits(1)`), as the last
    digits of sines differ between engines.
  - **`projection="auto"`**: Equal Earth for the world, as it keeps areas, and a choropleth is read
    by area; for a part of it an azimuthal equal-area view from above its middle, so a country
    is neither stretched (Mercator) nor sheared (Equal Earth away from its middle). Named ones and
    any projection of d3-geo (`geoAlbersUsa()`) can be given.
  - **GeoJSON from apps is wound the other way.** RFC 7946 has outlines anticlockwise, d3-geo
    clockwise, and a polygon wound the wrong way is the whole earth without it. A polygon that
    covers more than half of the earth is turned (`utils/geo.ts`), so files from anywhere work.
  - **The world is `@muz/ui/geo`**, a separate entry like `@muz/ui/code`, and is passed in as
    `geo`. A default world inside the chart would be in every app that draws only its own regions.
    It is Natural Earth 5.1.2 (public domain): the 1:110m countries at a tenth of a degree, which is
    a third of a pixel at a dashboard's width, and the 62 that 1:110m leaves out (Singapore, Malta,
    Bahrain …) from 1:50m, so that a country in the data has a place. `scripts/gen-world.ts` writes
    it (`pnpm gen:world`), as whole steps from place to place: 236 countries in 27 KB compressed, half of
    GeoJSON. Not `world-atlas`: its TopoJSON needs a decoder too and has no ISO codes but numbers.
  - **Keys**: `id` is ISO 3166-1 alpha-2, as analytics services send, and `iso_a2`, `iso_a3`,
    `iso_n3` are properties; `featureKey` says which one the data has, or is a function. Keys are
    compared as text without case. Natural Earth's own codes are `-99` for France and Norway; its
    `_EH` codes are used. Northern Cyprus and Somaliland have no code and are drawn as part of
    Cyprus and Somalia, where data keyed by ISO counts them. Kosovo is `XK`. Antarctica is left
    out of `world` (a dashboard has no visitors there, and it would take a sixth of the height)
    and is exported on its own.
  - **Colour** is one hue from faint to full, `color` mixed into the faint grey of a heatmap
    tile, so it fits the card in both schemes and is lighter, not darker, for more in dark. The
    least value is still 12% of the colour and a place without one is grey (`on-surface/6`), so
    a small value is not taken for none. `scale` is `linear`, `log` or `quantile`: web traffic is
    one or two countries and a long tail, which a linear scale leaves pale. `steps` (and always
    `quantile`) make a few classes. Borders are hairlines in the card's colour: places are apart,
    and the line is not one more thing to read.
  - **The legend** is under the map, as with a heatmap: a ramp, or steps with each value centred
    under the edge where it begins, as an axis. Written short to two figures (640, not 644.5).
    The place that is pointed at is marked on it. "No data" has a key of its own.
  - **Pointing** is `useChartPointer`: a `slider` that the arrow keys walk from the largest value
    down, as a list of the places is ordered, and round. `v-model:active` is the place's key, not
    an index, so `MBarList` (which got `v-model:active` for this) points together with it. The
    place is outlined by a path drawn again over all of them, as SVG has no z-index, on a ring in
    the card's colour, so the line is seen on the darkest place too.
    `selected` outlines places a dashboard is filtered to; `@select` is a click or Enter.
  - **The card is composition**, not a prop: `MCard` with a container query puts `MBarList`
    beside the map from `@2xl` and below it under that. A card that knew about maps and lists
    would have to grow a prop for every layout.
  - Zooming and panning are left out: a dashboard map is read at a glance, gestures would fight
    with scrolling the page, and a closer look is a map of the regions. No flags: emoji flags are
    two letters on Windows, and pictures of 250 flags are not small.
- **`info`** is a prop of `MCard`: an icon after the title with a tooltip. `MMetric` and
  `MChartCard` hand theirs on, so it looks the same on every card of a dashboard.
- **`MMetric`** (`components/metric/`) is an `MCard` made for one number: its title as a
  label, the value short (`1.01K`), the change from `previous` coloured by `better`, a
  limit with `max`, and a chart along the bottom from `trend`.
  - There is no row component. `MCardGroup` already lays cards out: one card each, or
    `joined` in one box with lines that follow the columns. Its `columns` takes
    `{ base, sm, md, lg, xl, 2xl }`, in CSS through custom properties and not with
    `useBreakpoints`, so the server renders the same columns as the browser.
  - Its box is that of `MCard`: `variant="tonal"` with `bordered` is the quiet filled look.
  - The chart is the shape only: no tooltip, no cursor, not focusable. The number is above it.
  - The chart's own settings that matter for a small one are props of the metric:
    `lineWidth`, `curve`, `fill`, `points`, `dashed`, `connect`, `chartMin`, `chartMax`,
    `barWidth` and `barRadius`. Named props and not an object handed on, so the docs, the
    types and provider defaults know them. Each chart is given only what it takes.
  - Nothing is `-` (never a dash of another length). A chart without values draws a made-up
    line, its own in each chart from `useId`, so the server draws the same one.
  - `loader`: `skeleton` stands in for the numbers on the first load, `progress` keeps them.
    Skeletons stand still by default everywhere: a page with many of them flickered.
- `@muz/ui/code` (**built**): `MCodeBlock` with filename and copy button.
  Highlighting is synchronous, so server and client render the same markup
  with no flash of plain text. Token colours are **VS Code's Light+ and Dark+** (changed:
  they were nine `--mz-code-*` variables from the colour roles, too coarse, and with the
  grey palette nearly colourless). Shiki writes both colours of each token as
  `--shiki-light`/`--shiki-dark` and `light-dark()` picks one, so one pass still serves both
  schemes. Dark+ is made for a neutral grey, which One Dark's blue-grey is not. The
  background is the block's own role. Built-in grammars: `vue`, `vue-html`
  (template fragments), `html`, `css`, `js`, `ts`, `json`, `bash`; more through
  `registerLanguages()`. Still to add: inline `MCode`, line highlighting.

### 5.12 Layout system (Phase 4)

Every project has a layout of its own (a Cloudflare-like dashboard in one, panes in another),
so the library gives the frame they share and lets the parts be ours: `MAppLayout` (**done**)
places a navigation, a header, the content and a footer; `MAppBar` (**done**) is the header;
the navigation is an `MSidebar` or an `MNavigationRail`.

- **The layout owns the lines between its parts.** `bordered` (the default) is one surface with
  lines, `inset` Material's panes, `plain` neither. A sidebar in it is `plain`, so nothing is
  drawn twice. `headerWidth`: `content` above the content only, `full` above the navigation
  too.
- **Two roles for panes**, `bg-app` and `bg-pane` (`--mz-app`, `--mz-pane`). No pair of the
  surface roles keeps its order in both schemes (`surface-container` is darker than
  `surface` in light and lighter in dark), so the pane would sink in dark. They are
  `light-dark()` of two roles each: a container window with the lowest pane in light, the
  lowest window with a low pane in dark.
- **Container queries, not media queries.** The root is `@container/app` and `breakpoint`
  (`md` 768, `lg` 1024, `xl` 1280; `utils/layout.ts`) is its width, so a layout in a box
  behaves as on a screen that wide, the server renders the right thing and nothing measures.
  The one script that measures is a resize observer that closes the drawer when the layout
  grows past the breakpoint.
- **Under the breakpoint** the navigation is Material's modal navigation drawer
  (`internal/LayoutDrawer.vue`, an `MDrawer` on the start side), opened by the menu button
  that `MAppBar` has inside a layout with a navigation. The navigation slot is rendered again
  in it, with a context (`APP_LAYOUT`, `inDrawer`) that tells a sidebar not to fold and a
  sidebar or rail to close the drawer on a choice. A sidebar gives its own rail `null`, as
  its sections only show rows. Without a `header` slot the layout has a bar with `title` on a
  narrow layout only.
- With `headerWidth="full"` the bar's menu button folds the navigation on a wide layout, as in
  a mail app, and the sidebar drops its own button. Which of the two it does is read from
  whether the navigation is shown, at the click, as CSS decides that.
- **Kept between visits** with `persist` (`true` or a name, for more than one layout): the
  folded state goes through `MuzStorage` (`get`/`set` of strings), given to `createMuz` as
  `storage` and provided as `MUZ_STORAGE`. Vite uses `localStorageAdapter()`; Nuxt a cookie
  (`utils/cookie.ts`, a year, `SameSite=Lax`) read from the request, so the server renders it
  folded and the first render matches. Nuxt's `useCookie` was tried and dropped: inside the
  plugin it did not see the request's cookies. Names are `<name>-collapsed`, as a colon is
  not allowed in a cookie's name. Read once in setup; `v-model:collapsed` works with or
  without it.
- A link to the content is the first thing a keyboard reaches; the content is `main`.
- `MPageHeader` (**done**) is the top of a page: breadcrumb, a back button (`back`, a route or
  an address), an icon, the title as `h1` (`level` for another), `meta` beside it, a
  description, actions, and below them tabs or filters. The actions wrap below the title when
  there is no room: flex-wrap with a basis for the text, no container query. The back button
  and the actions reach above and below by the difference to the title's line, so they stand
  on it.
- `MEmptyState` (**done**) is what a place shows while there is nothing in it: a picture, a
  title, a description, actions, and a footer slot. Decisions:
  - **The picture is drawn from the theme's own parts, not from image files.** Rings that fade
    out, small boxes around them (`orbit`: icon names, or people as avatars) and a scene in the
    middle (`icon`, `list`, `chart`, or `none`). Illustration sets (unDraw, Storyset and the
    like) were weighed and left out: each has its own style and palette, does not follow the
    theme, the dark scheme or the corners, and their licences do not all allow shipping them
    inside a library. An app that has its own illustrations puts them in the `illustration`
    slot (the whole picture) or the `scene` slot (the middle, rings stay); drawn in
    `currentColor` and the token colours they follow the scheme.
  - Every length of the picture is a number of `--mz-empty-u`, which the size sets (`sm` 0.75,
    `md` 1, `lg` 1.25 of 1px in rem). Where the boxes of `orbit` are is a fixed list in the
    component, nearest and largest first, with a wider list for the wide scenes. Fixed places
    look composed; a random or computed layout did not.
  - `loading` sends waves out from the middle (an infinite animation, left out without
    animations and with reduced motion) and sets `aria-busy`. The boxes come in one after the
    other, scaled by the motion setting.
  - The title is a paragraph, a heading only with `level`: inside a card it is not part of the
    page's outline.
  - `MTable` without rows and `MCommandCenter` without results (and while loading) show a
    small one, so every empty place in the library looks the same. A table's own takes
    `emptyDescription` and an `empty-actions` slot.
- `MDescriptionList` (**done**) is the labels and values on the page of one thing, a `dl` of
  `items`. The label is beside its value and goes below it by flex-wrap once the value has
  less than 10rem; `vertical` puts it above. `columns` (1–4) is a container query on the list's
  own width, not a breakpoint of the screen, so a list in a narrow card stays one column.
  `divided` gives every item a line below and cuts the last row's off with `overflow-clip`, so
  it works in any number of columns. An empty value says `emptyText`; `copy` and `mono` are
  per item, for IDs and keys; `loading` keeps the labels and shows skeletons for the values.
- `MFab` (**done**) is Material's floating action button, a component of its own and not a
  variant of `MButton`. Sizes: `sm` 40, `md` 56 and `xl` 96px are the spec's (corners 12, 16
  and 28px), `lg` 80px is Material 3 Expressive's medium FAB, and `xs` 32px is ours for dense
  screens (the user asked for it). All measured in the docs.
  - Text and icons are the library's and not the spec's 24px icons: 12px
    (`text-xs`) and 16px icons up to `sm`, 14px (`text-sm`) at `md`, `text-sm` and 20px at `lg`, `text-base` and 24px at
    `xl` (the user's call; it holds for every component, as on `MButton`). The box sizes stay,
    so an icon alone sits in the middle with more room around it.
  - `elevation` (0–5, the same scale as every surface) defaults to the spec's 3; hover rises
    one level. `lowered` is Material's name for level 1 and loses to `elevation`.
  - `tonal` (the tone's container) is the default, as Material's primary FAB; `filled` and
    `surface` are the others, and `color` picks the tone. Material Web's default is
    `surface`, but a FAB should be the most visible thing on a screen.
  - `label` makes it extended, with more room at the end than at the start. `extended: false`
    folds the label into the icon by animating the columns of a grid from `1fr` to `0fr`, so
    nothing is measured and the server renders it the same; the text stays its name.
  - `position` (the snackbar's six places) makes it `fixed` 16px from the edges, clear of a
    notch and home bar through `env(safe-area-inset-*)`, at `z-40` under dialogs and
    snackbars; `absolute` places it in the nearest positioned box. The user found a FAB the
    page has to place by hand lacking, so the first version's "the page places it" is gone.
  - `:visible="false"` scales it to nothing and makes it `inert`, so it leaves the tab order
    too. `loading` puts the spinner in the icon's place, as on `MButton`.
  - `scroll="fold"` or `"hide"` does what a page otherwise writes itself: on the way down the
    label folds or the FAB hides, on the way up or at the top it comes back. A move of 4px or
    less is not a direction. What scrolls is the nearest box with `overflow-y` auto or scroll
    around the FAB (the content of `MAppLayout`), else the window; `scrollTarget` names
    another and may arrive late, as a template ref does. It listens only after mounting, so
    the server and the first client render match.
- `MFabMenu` (**done**) is Material 3 Expressive's FAB menu: up to six actions as pills of the
  FAB's colour in a column beside it, each with a shadow of level 2 because nothing is behind
  them. They rise out of the FAB one after another (`animate-rise-in`, 30ms apart, the
  nearest first). The FAB becomes their close button: filled, round, its label folded and its
  icon turning into `close`. Reka's dropdown menu does the roles, arrow keys, Escape, the press
  outside and focus going back, as `MMenu`, without its panel: the look has nothing in common
  with a list menu. Not modal, so the page still scrolls; a FAB that hides or folds on scroll
  closes it. The actions open away from the edge `position` puts the FAB at.
- `MNavigationRail`'s header holds a FAB, `lowered` as the rail is already a surface.
- `MCopyButton` (**done**) is the one copy button: `MCodeBlock` and the field demos use it.
  VueUse's `useClipboard` with `legacy`, so a page without HTTPS (an app on a local network)
  copies too. The tooltip says `label`, and stays open with `copiedLabel` after a press,
  which would otherwise close it; a separate `role="status"` says it to a screen reader,
  because a changed name on a focused button is not read again.
- `MTable`'s toolbar and bulk actions (**done**) are slots and props of the table, not a
  component beside it, because they need its selection, its total and its columns:
  - `#toolbar` (for `MFilters`; without it, how many results) and `#toolbar-actions` at the
    end. `searchable` adds a search field that looks in the shown text of the shown columns
    (`format` included), except `searchable: false`; with `server` it only gives the words.
    `column-picker` is an `MMenu` of checkboxes with `v-model:hidden-columns`; `hideable:
    false` keeps a column.
  - Once rows are selected, the toolbar becomes the bar of `#bulk-actions`, the count and Clear
    selection (Carbon's and Polaris's pattern, not Linear's floating bar, which covers the
    last rows and the pagination). It takes the toolbar's place at the same height, so the
    row under the pointer does not move; in a card the actions go to a second line so it
    stays two lines as the toolbar does.
  - When the page is selected, "Select all N" offers the rest (Gmail). Without `server` it adds
    every key; with `server` it sets `v-model:all-selected`, because the table has no keys of
    rows it never loaded, and the slot's `all` tells the action to mean every match.
    Unselecting a row clears it. Clear selection moves focus to the select-all checkbox, as
    the bar that had it is gone. The count is said through a live region, and is quiet
    (`on-surface-variant`) so the actions stand out.
  - A checkbox without a label (`bare`) has no top margin: that margin lines the box up with
    the first line of its label, and without one it put the box 1px below the middle of a
    cell. A number in a small circle (the count of `MFilters`) is in an inner element with
    `text-trim-cap`, `text-box: trim-both cap alphabetic`: the font has more room above its
    digits than below, so centred by its line it sat 0.5px high. Measured in the browser:
    the ink went from 7.5 to 8.0 of a 16px circle. Not on `MBadge`, whose text is truncated
    and may have descenders.
- `MFilters` (**done**) narrows a list. Stripe, Linear, Shopify Polaris and Carbon were
  compared; what they share became the rules here:
  - One button, `Filters` with how many are set, opens a popover dialog with a section per
    filter, each with its own Reset, and Reset all and Apply at the bottom. Each filter
    that is set is a tag `Label: value` (input chip): pressing it opens that filter alone,
    anchored to the tag; its `×` removes it at once; Clear all removes them all. A tag says
    a list as its first two and `+N`, and its `title` has all of it.
  - `mode: 'apply'` (default) works on a copy taken when the popover opens: nothing changes
    until Apply, and closing forgets it, because a server query per click is expensive and
    a half-made choice should not move the table. `instant` writes every change, for lists
    that filter in the browser. Removing a tag is at once in both.
  - `pinned` filters are also a dashed `+ Label` tag while not set, as Stripe's, so the
    usual ones are one press away.
  - Types are `select`, `multiselect`, `daterange`, `numberrange`, `boolean`, `text` and
    `custom` (the `#filter-<key>` slot, which also replaces any built-in control). Up to
    eight options are radios or checkboxes in sight; more are an `MAutocomplete` to search.
    `control` (`list`, `select`, `search`) overrides it per filter.
    An option's `count` shows beside it and `0` cannot be chosen.
  - A filter is set when it is not empty and not at its `default`; Reset goes back to the
    default, so "Sort: Newest" never shows as a filter. The model holds only filters that
    are set, plain data, so `filtersToQuery` / `filtersFromQuery` put it in the URL (a list
    as the key again, a range as `a..b`) and a filtered list can be shared and reloaded.
  - `results` goes to a `role="status"` region; the empty table's `empty-actions` is where a
    "Clear filters" button goes. After the last tag is removed, focus moves to the trigger.
  - Not in version 1: a query builder (and/or groups), saved views, and a bottom sheet on a
    phone instead of the popover.
- `MAuth` (**done**) is the whole sign-in page: sign in, sign up, forgot and new password,
  a code (two-factor), a sign-in link, "check your email" and single sign-on. Login pages of
  several SaaS products were compared for layout, spacing and states only; nothing of
  theirs is copied. The decisions:
  - **One component, one state machine.** `v-model:step` is one of `sign-in`, `sign-up`,
    `forgot`, `reset`, `otp`, `magic-link`, `check-email`, `sso`. One component, because the
    steps share the brand, layout, providers, email and busy state, and moving between them
    is the work most auth pages get wrong (focus, kept email, emptied password). The step
    is a model, so a page can start at `reset` from a link in an email, or put it in the
    URL. With `routes`, a step with a route is a link instead (`/sign-up`), for apps that
    want one URL per step. Custom steps are not supported; the `fields` slot adds fields.
  - **The page answers, the component moves.** `onSubmit({ step, values })` may return an
    `AuthResult`, `{ step, error, errors, notice, retryAfter }`, or a promise of one. The
    component is busy while it waits, so the page writes no loading state. Without an
    answer it moves on by itself: `forgot` and `magic-link` to `check-email`, `reset` to
    `sign-in` with "Your password is changed". A throw is the `unknown` error. Taking a
    result instead of emitting and waiting for props keeps the flow in one place and testable.
  - **Errors are codes.** `invalid-credentials`, `invalid-code`, `rate-limited`, `locked`,
    `expired`, `exists`, `not-found`, `sso-unknown`, `network`, `unknown`, or any code the
    page adds to `messages.errors`. The code decides the behaviour: a wrong password
    empties the password and focuses it; a wrong code is a message on the code field,
    which is emptied; `retryAfter` counts down in the message and disables submit. `errors`
    puts messages on fields by name and focuses the first. One alert for the page, never
    one per field from the server, so a screen reader hears it once.
  - **Busy.** While a request runs, submit shows a spinner and "Signing in…", fields are
    readonly (not disabled, so they keep focus and their value is still sent), provider
    buttons are disabled, and the root has `aria-busy`. Following a provider shows
    "Taking you to Google…" until the page leaves; `pageshow` clears it on back.
  - **Own validation, not Regle.** The checks are a handful (required, email, length,
    match) and fixed per step; a Regle schema per step was more code than the checks.
    The validator has Regle's shape (`$validate`, `$reset`, `$errors`, `$touch`), so
    `MForm` and `MFormField` take it unchanged.
  - **Focus and announcements.** When the step changes through the component's own
    controls or a result, focus moves to the new step's first field, or to its title
    (`tabindex="-1"`) when it has none, such as "check your email". A step set from
    outside does not take focus, so a page that loads on `reset` does not jump. The title
    goes to a `role="status"` region. The email is kept across steps; the password and
    the code are not.
  - **Providers.** A string (`'google'`) or an `AuthProvider` (`id`, `label`, `logo`,
    `src`, `icon`, `href`, `step`). `href` makes a plain link (OAuth needs a full page
    load); `step` opens a step (`sso` opens the SSO step); otherwise `onProvider` runs.
    Up to three are a list of "Continue with X", four or more a grid of names.
    `providerPosition` puts them above or below the form. `passkey` and `sso` are built in
    with icons.
    A `logo` may also be SVG markup as icones.js.org copies it (the user's ask: add a
    provider with its logo and text in the array); `parseSvg` splits it into `viewBox` and
    body. It is drawn as given, so it must be the app's own, not a visitor's.
  - **The header** (the user's call) is a `<header>` across the top of the page with the
    brand at the start and `actions` at the end, also in `cover`, where it is over the
    visual in the visual's scheme. `align="center"` centres the form, never the header: a
    logo and a back link in the middle of the top looked lost. Only `plain`, a page in a
    box, keeps it in the box. The `bar` slot replaces all of it. The visual has a ground
    of its own (`surface-container-lowest` in its scheme), so a visual of only colour and
    the text over it can be read.
  - **Props of the parts as objects** (the user's call): `fieldProps` for every text field,
    also those of the `fields` slot (through the provider's defaults), `otpProps`,
    `buttonProps` for the main button and `providerProps` for the providers. What a part
    is for (label, name, type, loading, disabled) stays the page's and is left out of
    their types.
  - **Logos.** Real SVGs from Iconify's `logos` set by Gil Barbara (svglogos.dev), copied
    into `auth/logos.ts` for google, apple, microsoft, github, gitlab, bitbucket, atlassian,
    slack, discord, x, facebook, linkedin, twitch, figma, notion, okta, auth0 and zoom.
    The set is **CC0 1.0** (checked in its LICENSE.txt and Iconify's metadata); the marks
    remain trademarks of their owners and are used only to name the provider. About 19 KB,
    so only these are bundled; anything else is passed as `logo` (an `AuthLogoArt`), `src`
    or `icon`. Their literal brand colours are the one exception to "no literal colours":
    a logo must look like itself. Black marks (Apple, GitHub, X, Okta, Auth0) are drawn in
    `currentColor`, so they follow the text in dark mode without `dark:`. Gradient and clip
    ids are made unique per instance with `useId`, so two of the same logo do not clash.
  - **Layouts.** `card` (a box on the background; on a narrow container the box goes away),
    `split` (the form beside a visual), `cover` (a box on a full-bleed visual) and `plain`
    (the content alone, for a dialog or a page's own frame). They are container queries
    on the root (`@container/auth`), so a split in a narrow column stacks as on a phone.
    A container cannot query itself, so the grid of `split` is an inner `frame`.
    The brand and actions are a bar above the box in `card` and `split`, and inside the
    box in `cover` and `plain`, where there is no page edge to hold them.
  - **The visual is a slot.** `#visual` fills the visual area and stays behind the form
    (`-z-10` in `cover`, its own column in `split`), so a shader or a canvas can go there
    without touching the form; without it a token gradient is drawn. `visualScheme`
    (default `dark`) wraps it in its own `MProvider`, so text on the visual and the
    `#aside` slot have contrast. `visualSide` puts it before or after the form.
  - **Words.** Every text is in `messages` (`AUTH_MESSAGES` is the English default), with
    `{app}`, `{email}`, `{seconds}`, `{length}` and `{links}`. Legal links are joined with
    `Intl.ListFormat` in the provider's locale, so "A and B" is right in every language.
  - **Tabs.** `tabs` shows Sign in and Sign up as a segmented `MTabs` with one panel whose
    content follows the step, so the two forms are never both in the DOM.
  - `size` (`sm`, `md`, `lg`) sets the gap, the title and the size of every field and button.
  - Not in version 1: recovery codes, a password strength meter, a "trust this device"
    choice on the code step, and a WebAuthn flow (a `passkey` provider calls the page).
- **Landing: pricing and FAQ** (**done**): `MPricingPlans`, `MPricingCalculator`,
  `MPricingTable` and `MFaq`, the blocks of a pricing page. Pricing pages of several SaaS and
  cloud products were compared for structure and states only; names, words, prices and
  looks are invented (Acme, Hobby, Pro, Scale, Enterprise). The decisions:
  - **The look is the page's.** Every landing block takes `look` (`lined`, `plain`, `cards`,
    `contrast`, `soft`), resolved by `useLandingLook` from `utils/landing.ts`: its own, else
    the frame's (`LANDING_LOOK`), else `lined`. It is a `look` variant in both recipes, so a
    page changes style with one word. For plans: `lined` cells between the frame's lines
    (shadow lines in a clipped grid, as `MCardGroup` joined), `plain` columns without lines,
    `cards` floating cards with the recommended one raised and ringed, `contrast` the
    recommended plan (and the calculator's summary, the table's column, a footer band)
    dark, `soft` tinted boxes with a glow and pill buttons. Lines are
    `--mz-frame-line` with `outline-variant` as fallback, so they meet the frame's.
  - **Contrast is always a scheme, never inverted colours.** The dark part is an
    `MProvider local` with `contrastScheme` (default `dark`), so its buttons, tooltips and
    text are the real dark tokens. A fixed scheme, because the page's scheme is not known on
    the server. Inside it every part sets `text-on-surface`: with `light-dark()` tokens an
    inherited colour is computed outside the provider.
  - **Soft needs an accent.** Its tints are of the tone; with the default black primary they
    were grey. The tone is now the frame's (`useLandingTone`, 5.12a), and `soft` falls back to
    `tertiary` when no colour was chosen anywhere.
  - **Plans are data, prices are numbers.** A plan has one `price` (monthly, `discount` off
    per period) or one per period, `priceText` for "Custom", and `tiers` for a price by use.
    Prices are written by `Intl.NumberFormat` in the provider's `locale` (`formatToParts`,
    so the sign is small and the number large in the language's order), never the
    browser's, so server and client agree. A screen reader gets the whole price as one
    text. Every word is in `messages` (`PRICING_MESSAGES`).
  - **The period switch is native radios** in a `fieldset`, not tabs: there are no panels,
    it is one Tab stop with arrows, and it works before hydration. The table's plan picker
    on a phone is the same. `v-model:period` lets plans and table share one period.
  - **By use.** `meter` puts a slider of steps (index based, `step="marks"`) above the plans;
    each plan takes the price of the tier that reaches it, the first that fits is
    highlighted with "Fits your use", plans that end below are faded, and a `custom` stop
    beyond the steps (`Infinity`) highlights the plan without tiers.
  - **Calculator.** Fields are sliders, number fields, choices (native radio cards) or a
    select. A field with `rate` or `tiers` is a meter over `included`; tiers are
    `graduated` (each tier at its rate) or `volume` (all at the rate reached), in
    `tieredCost`, exported. Any other model (GPU hours, credits) is an `estimate` function.
    The detail of a line must add up to its amount ("1.3M over 250K included, down to
    $0.30 per 1K"). The total is a polite live region. `sidebar` (sticky summary) or
    `inline`.
  - **The comparison is a real `table`**: plans are column headers (sticky, with price and
    button, under `--mz-pricing-sticky-top`; the corner sticks with them, or the rows show beside
    the plans. The offset is from the nearest box that scrolls, so a demo in a box that does
    not scroll pushed the header over the first rows), sections a `th` over their rows, cells
    `true` (check), `false` (minus) with hidden words, text, or `{ value, note, info }`.
    Below 42rem of its own width one plan shows, chosen by a switch: hidden cells are
    `display: none`, so the shown one moves to the first plan column, which a `colgroup`
    keeps at half the width. Nothing is measured, so the server renders the same.
  - **FAQ** is an `MAccordion` (answers stay in the DOM for search and find-in-page) with
    `side` (heading beside, sticky), `columns` (two accordions) or `stack`. `structuredData`
    renders a schema.org `FAQPage` JSON-LD script on the server, with `<` escaped.
  - **Info tooltips** are buttons with an `MTooltip`. Reka opens them on hover and keyboard
    focus, not on a tap, so on touch the text is not reachable; important facts belong in
    the row's `description` instead.
  - An enterprise or discount strip is the plans' `footer` slot, not a component.
  - Not in version 1: a currency switch, prices per seat with a seat stepper on a plan, and
    a usage slider on a log scale.
- **Landing blocks: features, logos, stats, testimonials, CTA and footer.** `MFeatureGrid`,
  `MLogoCloud`, `MStats`, `MTestimonials`, `MCta` and `MSiteFooter` are the sections a
  landing page repeats; the page frame, section header, hero, site header and pricing are
  separate blocks.
  - **One look axis.** Every block has `look` (`lined`, `plain`, `cards`, `contrast`,
    `soft`), resolved by `useLandingLook` from `utils/landing.ts`: its own prop, else the
    frame's `LANDING_LOOK`, else `lined`. It is a `look` variant in both recipes, with the
    same slots. `contrast` wraps the block in a local `MProvider` with `scheme="dark"`, so
    a dark band needs no `dark:`; a `featured` cell is `data-mz-scheme="dark"` (light inside
    the band). Big headings and figures use `--mz-font-display`, falling back to the sans.
  - **Alignment with the frame.** Blocks never draw the page's outer rails. Lines are 1px
    of `--mz-frame-line` (else `outline-variant`), kept in a local `--mz-cell-line`. Cells
    are divided as in `MCardGroup joined`: a 1px shadow after and below every cell, clipped
    by the grid, so any count of cells, spans included, has no doubled or stray line.
    Cells are `z-1` and a featured cell `z-0`, so its fill does not cover its neighbour's
    line. `bordered` adds the outer box for a block used outside a frame.
  - **Intersection marks are measured.** `internal/FrameMarks.vue` reads the cells' corners
    after mount (`useResizeObserver`) and draws small squares where lines cross, in an
    overlay beside the grid so the grid's clip does not cut them. The server renders an
    empty overlay, so the first client render matches; marks appear after hydration.
    They are the frame's marks (`frame-mark-*` of the frame's `mark`, a hollow square without
    one), placed at the cell's edge unrounded so they snap to the same pixel as the line.
  - **Marquee.** `internal/Marquee.vue` is a CSS animation (`animate-marquee-x` and `-y`,
    keyframes in `css/index.css`, registered in `tv.ts`) over two copies of the content.
    The copy is `aria-hidden` and `inert`, so screen readers and Tab meet each logo once.
    It pauses on hover and on focus within, has a fade mask at the ends, and in RTL runs
    the other way. `motion-reduce:` hides the copy and wraps the track before any script;
    `disableAnimation` (through `useMotionSetting`) renders one still, wrapped row.
    The brand marquee is `MLogoCloud marquee`, not its own component: logos, label,
    monochrome and looks are the same, so one API is simpler. `rows` deals the logos
    among rows that alternate direction at slightly different speeds.
  - **Logos.** A logo is SVG markup, a name we ship (the auth page's `logos` set, plus
    YouTube and Bluesky from the same CC0 set) or an `AuthLogoArt`. They are drawn
    `aria-hidden` with the name in `sr-only` text, grey until hovered (`monochrome`). The
    docs' wordmarks (Acme, Globex, Initech and so on) are invented.
  - **Testimonials.** Each quote is a `figure` with a `blockquote` and its author in the
    `figcaption`; one with a `platform` is a post (author on top, platform logo, date in
    `time`, "Posted on X" for screen readers, no quotation marks). Stars are `role="img"`
    labelled "4.5 out of 5". The carousel is a snap scroller (swipe works), with named
    arrow and dot buttons; slides out of view are `inert`; `v-model:current`. The marquee
    deals quotes into vertical columns; on a narrow container only the first shows.
  - **CTA and footer forms.** `MCta input` and `MSiteFooter newsletter` share
    `internal/SubscribeForm.vue`: an email field and a button of one height, busy while the
    page's promise runs; a string it returns replaces the thank you, a throw shows the
    error, both in a `role="status"` line that is always in the DOM. The CTA's pattern
    follows the look (dots, grid lines, a glow, none); the `pattern` slot takes a canvas.
  - **Footer.** Columns, one row (`simple`, links without column titles) or `centered`.
    The status pill maps `operational`, `degraded`, `outage` and `maintenance` to tones.
    `scheme-switch` is three buttons with `aria-pressed` on `useColorScheme`. `wordmark` is
    the brand in giant letters sized in `cqw`, cut off by the bottom edge, `aria-hidden`.
  - Not in version 1: a feature section with tabs and a window frame around screenshots
    (`MFeatureTabs`, `MWindowFrame`); the six blocks came first.
- Still to come: a side panel beside the content, and a ready-made settings layout, when a
  project needs them.

### 5.12a Landing pages

A landing page is read, not worked in, so it is the one place where type is large. It is a
frame with sections in it, one after the other; every ready-made block (header, hero,
pricing, footer, features, CTA) is the content of a section. Firecrawl, Context.dev,
Cloudflare, Laurence and OpenRelay were compared for structure, spacing and patterns only;
nothing of theirs is copied.

- **`MLandingFrame`** (**done**) is the page: its background, the two rails at the edges of
  the column (behind the sections), the look, and the defaults of the sections in it (`mark`,
  `lines`, `rails`, `guides`). **`MLandingSection`** (**done**) is a band: lines at its edges,
  marks where they meet the rails, a pattern or a `background` slot, a band of its own scheme,
  and a grid of cells. **`MSectionHeader`** (**done**) is the eyebrow, title, description and
  actions that every block starts with. **`MHero`** (**done**) is the first band.
- **The shared contract**, for every block, in `css/index.css` `:root`:
  `--mz-page-width` (75rem, the width between the rails), `--mz-page-gutter` (1.5rem inside
  the rails, 1rem on a phone), `--mz-page-margin` (outside the rails at least, 1.5rem and
  0.75rem), `--mz-section-pad` (6rem, 4rem on a phone; a look changes it), `--mz-frame-line`
  (`outline-variant`), `--mz-frame-mark` (`outline`), `--mz-frame-bg` (what hollow marks are
  filled with) and `--mz-font-display` (the sans font; an app points it at a serif for an
  editorial page). Lines are 1px of `--mz-frame-line`, so a block draws its dividers with
  `border-(--mz-frame-line)` and never its own rails.
- **The look** (the user's call: the range of styles must be wide). `LandingLook` is `lined`
  (rails, lines, marks, small corners), `plain` (no lines, more space), `cards` (floating cards
  on a muted page), `contrast` (strong lines, square corners, heavy type, dark bands) or
  `soft` (tinted surfaces and glows of the tone, round shapes). `utils/landing.ts` is the same
  file in every landing block: `LANDING_LOOK` is provided by the frame and by a section, and
  `useLandingLook(() => props.look)` gives a block its own look, else the frame's, else
  `lined`. Each recipe has a `look` variant, identical in both themes.
  - The frame gives buttons the corners of the look through a local `MProvider` (`sm` in
    `lined`, none in `contrast`, `lg` in `cards`, full in `soft`); a button's own `radius` wins.
  - `cards` puts the page on `surface-container`, not `surface-container-low` as first asked:
    in this palette `low` is white in light, the same as the cards.
  - **One tone for the page.** `useLandingTone(() => props.color, look)` in `utils/landing.ts`
    (exported, beside `useLandingLook`) gives every landing block, the site header included,
    its own `color`, else the one given to the frame or section around it (`LANDING_TONE`,
    provided by both through `provideLandingTone`), else the look's (`lookTone`). So one
    `color` on the frame tints a whole `soft` page: before, every block set its own
    `primary`, and in `soft` only the frame's parts were tinted. Each block sets the tone
    class again on its root and passes the name to its buttons and accordions, so a dark band
    or a nested provider never keeps a stale tone.
  - **`soft` falls back to `tertiary`.** Its tints of the near-black default `primary` are grey
    (the pricing, blocks and header work each hit it), so when no colour was chosen anywhere
    `soft` takes `tertiary`, the palette's first colourful accent; the other looks take
    `primary`. One rule for every block, alone or in a frame. A site whose `primary` is a
    brand colour sets `color="primary"` on its frame, or once as a default of `MLandingFrame`.
- **Every box that lines up with the rails is one box**: centred, `--mz-page-margin` from the
  window at least, `--mz-page-width` plus 2px wide, with a transparent 1px border where the
  rails are. The frame's rails, a section's rails and body, its background and its guides are
  all this box, so the browser snaps their edges to the same pixel at every width. Nothing is
  measured; the server sends the final picture.
- **Marks are pixels, not rem** (`frame-mark-plus | square | dot | circle | diamond`, utilities in
  `index.css`): 9, 9, 9 and 7px, odd, so a 1px line runs through the middle pixel. In rem
  they would be 6.5 or 7.5px at some root sizes and miss the line by half a pixel. A mark is
  placed at the corner of the crossing pixel and centred by a negative margin, not a
  transform, which would be drawn between pixels. Hollow marks are filled with
  `--mz-frame-bg` to cut the lines. Checked in Chrome at 1440 and 390, at 1x and 2x.
  A cell's marks are `z-2`: the rails are drawn in the section's lines layer (`z-1`), after
  the cells, and ran through the hollow marks at the edge (the user saw a line inside the
  circles).
- **`diamond`** (the user's wish, as on a reference page): an 11px star, four quarter circles
  cut from the corners of a filled square by a mask, so its points thin into the lines and
  they seem to flare where they meet. Filled, so nothing shows through.
- **One kind of mark on a page, drawn one way.** The default in `lined` and `contrast` is the
  hollow `square` in `--mz-frame-mark`. `plus`, `dot` and `circle` are for a page that wants
  another. The section's marks, the site header's and those the blocks measure in their grids
  (`FrameMarks.vue`) are all the same utility of the frame's `mark`, filled with
  `--mz-frame-bg`. Before, the blocks drew an 8px square filled with `--mz-card-bg` and
  centred by a transform, so it sat half a pixel off the line, and was rounded to whole
  pixels where a row of `auto` height ends between two, a pixel off; the header's was 7px in
  rem. A block on a surface of its own (a card) sets `--mz-frame-bg` to it. Cells divide with
  `--mz-cell-line`, falling back to `--mz-frame-line`, as the blocks' grids do.
- **Lines are drawn by the section**, in a layer over its content (`z-1`, no pointer events),
  in the section's own scheme, so a dark band has dark lines. The frame's rails behind are
  for what is not in a section; where both are, the same opaque pixel is drawn twice.
- **Cells.** `columns` (1–6, fewer by container query on the section) makes each child a
  cell. In `lined` and `contrast` cells touch: a 1px gap with the line drawn into it as the
  cell's shadow, and a mark at the cell's top-left (`::before`) and bottom-right (`::after`).
  Those two corners of every cell reach every crossing of the grid, spans included; the two
  left (top-right and bottom-left of the grid) are the section's own rail marks. The classes
  reach the children through the `cell:` variant (`:where(.x) > *`), without specificity, so
  a class on the cell itself wins. In `cards` and `soft` the cells are cards, in `plain` only
  space.
- **A block in a section.** Blocks with lines of their own (feature grid, stats,
  testimonials, pricing plans) go in a `flush` section: in `lined` the section drops its
  gutter so the block's lines meet the rails, as the pricing page did by hand; in the other
  looks the gutter stays, except in a dark band of `contrast` (below). The site header goes
  straight in the frame, before the hero.
- **In `contrast` the dark bands are full width.** The hero was a dark band across the
  window while the other dark blocks (features, stats, quotes, logos, CTA, footer) were dark
  boxes inside the gutter, which read as cards, the job of `cards`. A section with `band` is,
  in `contrast`, a dark band across the window (a `scheme="dark"` of its own, so its lines and
  marks are the dark scheme's), and with `flush` its block's lines meet the rails as in
  `lined`. The other looks ignore `band`, so a page marks its bands once and keeps them in
  every look. A section that is a band of its own scheme (`band` in `contrast`, or any
  `scheme`) provides `LANDING_BAND`, and a block that is a dark box in `contrast` leaves off its
  fill and the room around it there (`BAND_ROOT`): the band is its box. This is also why the
  logo cloud in a dark hero no longer draws a box in the box. A dark block alone, or in a
  section without `band`, keeps its own box. It is opt-in, not automatic: the section cannot
  know what its slot holds before the server has sent it, and pricing plans, also flush, are
  light in `contrast` with one dark plan.
- **In `cards` the blocks are the cards, never the section** (the user found sections drawn as
  big cards around blocks that draw their own: a CTA card, a footer card and FAQ cards each in
  a card). A section is a band of space on the muted page; what is in it draws the cards: the
  cells of `columns`, the hero's media, plans, quotes, the FAQ's items, the CTA, the footer. A
  section header and the hero's text sit on the page. A section knows nothing of what its slot
  holds before it renders (a block telling it in setup would change the server's HTML after it
  was sent), so the rule is fixed, not detected. `panel` makes a section one card for content
  of the page's own (text, a picture, a form); leave it off around a block.
- `guides` draws thin column lines behind the content with marks on the section's lines, at
  `calc(i * (100% - (n-1)px) / n + (i-1)px)`: where the gaps of a grid of `n` columns are, so
  a guide and the line between two cells are one line. Hidden under 64rem of section.
- Backgrounds are utilities: `pattern-dots`, `pattern-grid`, `pattern-hatch` (in the lines'
  colour, `--mz-pattern-color`, `--mz-pattern-size`) and `pattern-glow` (the tone).
  `scheme` makes a band dark (or light) through a local `MProvider`, with its own background.
- Rails stay on a phone, 0.75rem from the edge, as the references do; `rails: false` removes them.
- **`MHero`** is a section of its own. Layouts: `centered`, `split`, `start` (actions at the
  end, large media below), `overlap` (the text on a band of `scheme`, dark by default, the
  media half out of it; the band is the text's `::before`, wider than the window and cut by the
  section's `overflow-x: clip`) and `minimal` (one line). The title is display type sized in
  `cqi` of the section between a floor and a ceiling (`clamp(2.5rem, 7cqi, 4.75rem)` at
  `lg`), so it is large on a desktop and fits a phone without a breakpoint; the text below stays
  `text-sm` to `text-base`. Buttons in `actions` and fields in `form` default to `lg` (a local
  provider): a 32px button under a 76px title looked lost. In `contrast` the hero is a dark band.
  The announcement pill sets its own text colour: in `overlap` it sits in the dark band's
  provider and inherited the light page's colour, dark on dark in `lined` and `cards` (found in
  the landing studio).
- **An accent in the headline.** `MHero` and `MSectionHeader` take `highlight`: words of the
  title that are set in the tone (`highlightParts` in `utils/landing.ts`; nothing when the
  title does not have them). All three reference pages colour two or three words of every
  headline; with the frame's `color` it is the one accent a page needs. The `title` slot is
  still there for anything else.
- `MHero` takes `shader` (a preset name or `{ fragment, uniforms }`, with `shaderProps`) in
  its band's background: between the rails in `lined`, so the lines are drawn over it, across
  the window in the other looks. `scrim` keeps text readable over it: `fade` (the default
  with a shader; the page's colour behind the text, radial when centred, from the start side
  when split), `tint` (a veil of `background/60` over all) or `none`. In `contrast` the band
  is dark, so the shader is drawn in dark colours with light text over it.
- Example pages read `?look=`: `/examples/landing` (the structure of the references, with
  dashed places for the site header, logo cloud, features, bento, pricing, CTA and footer that
  the other landing blocks fill), `/examples/landing-bold` (contrast, a serif
  `--mz-font-display`, a dark hero with an aurora, a dark closing band with a shader) and
  `/examples/landing-soft` (soft, a split hero over a mesh that follows the pointer, tinted
  cards). `/examples/pricing` and `/examples/site-header` (`?look=`, and `?layout=` for the
  header) are frames too: the site header straight in the frame, each block in a section of
  its own (a heading and its block share one). They had drawn their own ground and rails, which
  drifted from the frame's (a different muted colour in `cards`, rails without marks).
- A size set by a compound variant must repeat its `leading-*`: twMerge drops a line height
  when a font size comes after it.

**`MShader`** (**done**) is a fragment shader behind content: in the hero now, and meant for
the CTA, the auth visual and any section.

- **Plain WebGL, no dependency.** One triangle over the canvas and the program's active
  uniforms (`gl.ts`, about a hundred lines). A library such as OGL or regl would add
  more than a background needs. GLSL ES 1.0, or 3.0 when the source starts with
  `#version 300 es` (then WebGL 2 only).
- **Uniforms every shader gets** (`SHADER_HEADER`): `u_time` (seconds × `speed`),
  `u_resolution` (device pixels), `u_dpr`, `u_mouse` (0–1, smoothed, the middle without
  `pointer`), `u_scheme` (0 light, 1 dark) and `u_tone`, `u_surface`, `u_onSurface`. The
  colours are read after mounting from the CSS where the shader is, through a hidden probe
  and a 1×1 2D canvas, so `light-dark()`, `color-mix()` and every colour syntax resolve the way
  the browser draws them. `u_scheme` comes from the lightness of the surface, so a band of
  `scheme="dark"` in a light page is dark too. They are read again when the theme, the OS
  scheme, `color`, or the attributes of `<html>` or the nearest `[data-mz-scheme]` change.
  Literal colours only come from the app's `uniforms` (a CSS colour string becomes a `vec3`).
- **Presets** (`SHADER_PRESETS`, `preset`): `mesh`, `aurora`, `grain`, `dots`, `lines`,
  `plasma`, made only of tone and surface, about a third of the tone at most, and dithered
  against banding. They sit behind text, so they are quiet. `halftone` is the exception: a
  print screen of dots of the full tone that draws nested diamonds from the end side, a
  picture beside the text and not a wash behind it (the references' dot-matrix art); it is
  empty where the picture is light, and the hero's scrim keeps the text side clear.
- **SSR.** The server and the first client render have only the fallback, a radial gradient
  of the tone in CSS (or `poster`), and an empty canvas at opacity 0. After mounting the
  canvas is sized, set up and drawn, and fades in on its first frame (`data-ready`). Nothing
  reads `window` before then, so hydration matches.
- **Cost.** At most `dpr` device pixels per pixel (2). It draws only while on screen
  (IntersectionObserver), the tab is visible and not `paused`; resizing (ResizeObserver)
  draws again. With `disableAnimation` or reduced motion it draws one still frame, at a
  fixed time where the presets have something to show, and again only on a change.
- **Failure.** No WebGL, a lost context, or a shader that does not compile: the fallback
  stays, `error` is emitted with the reason or the compiler's log, and a warning is
  printed in development. A restored context is set up again.

#### Landing components

- **`MSiteHeader`** is the top of a marketing site: brand, nav items with mega menus,
  actions, an announcement bar, and a drawer on a phone. It is not `MAppBar` (the bar of
  an app, inside `MAppLayout`) nor `MPageHeader` (the title of one page).
  - **Reka `NavigationMenu`** does the menus: hover intent (`openDelay`, `skipDelay`),
    click, the keyboard (Enter or Space opens, the down arrow goes in, the side arrows move
    between items over both lists of `split`, Escape returns to the item) and one
    `NavigationMenuViewport` that takes the size of the open panel and moves under it, so
    going from one item to the next morphs one box instead of closing and opening two.
    Panels slide in from the side of the item before (`animate-shift-in/out`, through
    `--mz-shift-x`). Hidden panels are unmounted (Reka's default): a `:unmount-on-hide=false`
    keeps the links in the HTML but makes the down arrow land on the panel's first link even
    after Escape, which breaks the keyboard; a site that wants the links crawled lists them
    in its footer.
  - **Items are data.** `SiteNavItem` is a link (`to`, `href`), a short list (`links`), or a
    mega menu (`groups`, `featured`, `footer`). `layout` picks the panel: `columns` (a
    column per group), `featured` (the card beside one list) or `grid` (every link as a
    tile). Every link goes through `useLink`. `panel-<value>` replaces a whole panel and
    gets `close`; `featured` replaces the card.
  - **Where a menu opens** (the user's call, after the references: a menu that follows its
    item slides from side to side between items, and a wide one ran off the page). `menuAlign`
    is `center` by default: the viewport is in the middle of the bar for every item, so only
    its size and what it holds change. `trigger` is under the item, for a bar of short lists.
  - **Looks.** `look` comes from `useLandingLook` (the frame's look, else `lined`), so a
    header inside an `MLanding…` frame matches it. `lined` sits on the frame's lines
    (`--mz-frame-line`) with marks at the corners and panels drawn as cells; `plain` has no
    lines; `cards` and `soft` float as a detached box with a soft shadow, `soft` tinted
    glass with pill items in the page's tone (`tertiary` without one, as every block);
    `contrast` is a dark band, an `MProvider scheme="dark"` around the bar and its panels
    (`scheme` changes it). The viewport's offset under the bar is per look.
  - **In a frame the line under the bar is the section's.** The bar's own line sat 1px above
    the first section's, two lines, and the examples hid the hero's to get one. Inside an
    `MLandingFrame` (`LANDING_FRAME`) a `lined` or `contrast` bar draws no line at the top of
    the page; the section below draws it with its marks. Once the page moves the bar draws a
    1px shadow below itself, on the pixel where the section's line was, so nothing shifts.
    The marks stay the bar's, of the frame's kind (`frame-mark-*`): the sticky bar is above
    the section and covered the upper half of the section's own. In `contrast` the frame's
    rails go on through the dark bar.
  - **Layouts.** `center` (brand, items in the middle, actions), `start` (items after the
    brand), `split` (brand in the middle, items in two halves) and `pill` (the whole bar
    is one rounded box). The width and the gutter are `--mz-page-width` and
    `--mz-page-gutter`, the frame's. A bar that is not detached is the frame's column box
    (`--mz-page-margin` from the window, the page's width plus 2px for the rails): before, its
    rails were 1px inside the frame's on a wide page and at the window's edge on a phone.
  - **Narrow.** `collapse` (`sm` to `xl`) is a container query on the header itself, so the
    server sends the right bar for its own width. Below it the items go into an `MDrawer`:
    menus as `MAccordion` sections, plain links as rows, and the `actions` slot again at
    full width, filled and `lg`, through a local `MProvider` (`drawer-actions` replaces it).
    The drawer locks the page's scroll and closes on a link or when the header grows past
    `collapse`.
  - **Scroll.** The scroller is the nearest scrolling box or the window (`scrollTarget`
    overrides it), as in `MFab`. `transparent` keeps the bar clear until the page moves,
    then it gets the look's surface, `blur` and its line. `hideOnScroll` slides it away
    going down and back going up, never while a menu, the drawer or focus is inside it.
    Nothing is read before mount, so the server always renders the top of the page.
  - **Announcement.** A bar above the header that scrolls away with the page (the sticky
    offset is its measured height in `--mz-site-announcement`). `announcementClose` can
    be cancelled; whether it stays closed between visits is the app's (`announcementOpen`
    is a model).
- Not in version 1: a search field in the bar, a language picker, and keeping the
  announcement closed by itself.

### 5.13 Rules for SSR and SPA

1. Nothing may touch `window` or `document` during setup. Use VueUse, which
   guards this, or `onMounted`.
2. Anything rendered must be the same on server and client first render.
   Settings from config are safe. Anything from storage or media queries is
   not, and must be held back until hydration (see 5.6).
3. IDs come from Vue's `useId()`.
4. Teleported overlays render at the end of `<body>`, outside any `<MProvider>`
   element. Every overlay goes through `runtime/internal/Portal.vue`, which
   repeats the surrounding providers' attributes and tokens around it and resets
   default props to the ones providers set. A provider that only serves a
   component's own parts (the alert's smaller buttons) is marked `local`, so a
   dialog opened from there does not inherit it.
5. Overlays do not exist while closed, leave nothing in `<body>`, and all use
   `z-50`: they stack in the order they open. Only snackbars are above them, at
   `z-60`.
6. A modal overlay covers the page with `bg-overlay backdrop-blur-overlay`:
   white at 70% in light, black at 70% in dark, 8px blur (`--mz-overlay`,
   `--mz-overlay-blur`). This is the owner's choice over Material's 32% scrim.
7. Dialogs, drawers and popovers nest in one another to any depth. Their common part is
   `internal/useOverlay.ts` (closing, focus, nesting) and `internal/OverlayPanel.vue`
   (header, scrolling body, actions). The rules:
   - Escape and a press outside close the top one, and focus goes back one step.
   - Closing one closes everything inside it, without asking each. All exits take
     200ms, so none is cut off.
   - Only the first overlay is full strength. The ones over it are half, so the
     modal below stays visible.
   - A drawer moves 24px away from its edge for every drawer on top of it.
   - A press outside closes every open popover, but not the dialog or drawer
     they are in.
   - A press on the button that opened a popover is left to that button.
8. A panel with an arrow casts its shadow with `drop-elevation-*`, a filter,
   because a box shadow ignores the arrow. Filters have no spread, so the values
   are fitted to the box shadows; refit them when a theme's elevation changes.
9. Focus returned by a closing overlay never opens a tooltip
   (`internal/focusReturn.ts`). It would take the next Escape.

### 5.14 Packaging

- Built with `@nuxt/module-builder`. `src/runtime` ships as individual files
  (Vue SFCs stay SFCs), so the consuming app's compiler produces optimal client
  and server output and tree-shaking is per file.
- CSS ships exactly as written. The builder's CSS minifier is disabled because
  it deletes Tailwind directives it does not understand.
- `@muz/ui/color` is bundled together with Google's colour library, because
  that library's published ESM cannot be imported by Node.
- The Vite plugin and the Nuxt module stop Vite's CSS minifier from rewriting
  `light-dark()` (`src/build/light-dark.ts`). Its fallback is resolved on
  `<html>`, which broke nested schemes in production builds only. The browsers
  this needs are Chrome 123, Safari 17.5 and Firefox 120 or newer.

---

### 5.14a For coding agents

`llms.txt` (an index) and `llms-full.txt` (setup, conventions and every component's props,
slots, events and parts) are at the root, for agents that build apps with the library. They
are generated by `pnpm gen:llms` (`docs/scripts/llms.ts`) from the docs navigation, the docs
pages, project.md §6 and the components' types, the same metadata as the API tables
(`docs/shared/collect-meta.ts`). `pnpm check` fails when they are out of date.

### 5.15 Documentation site

`docs/` is a Nuxt app that loads the module, the components and the CSS from
`packages/ui/src`, so editing the library hot-reloads the docs. Start it with
`pnpm dev:docs` (http://localhost:4000).

A component page is a Vue file made of five building blocks:

| Block | What it does |
|---|---|
| `DocsPage` | Title, lead, import line, source path, "On this page" list. |
| `DocsPlayground` | One control per prop and slot, a live preview, and the code for the current state. |
| `DocsSection` | A heading with an anchor, plus prose. |
| `DocsDemo` | A live example from `app/demos/`, with its source underneath. |
| `DocsApi` | Tables of props, slots, events and `ui` parts. |

How the parts work:

- **Generated from source.** `modules/component-meta.ts` reads every
  component with `vue-component-meta` (the TypeScript compiler) and exposes the
  result as a virtual module. Types, defaults and descriptions in the API table
  are the JSDoc and types in `<name>.ts`; playground controls are inferred from
  the prop type (string union → select, boolean → checkbox, number → number or
  range). Documenting a prop means writing its JSDoc comment.
- **Editable examples.** A demo that is only a `<template>` can be edited in
  the page. Until it is edited the real compiled SFC is rendered (also on the
  server); after an edit the template is compiled in the browser with every
  library component available. A template that fails to compile keeps the last
  good render and shows the error. Demos with a `<script>` show their full
  source read-only.
- **Controls.** `DocsPropControls` turns a list of props into controls by their type, and the
  playground and the landing studio both use it: names are a select, or segmented buttons when
  there are three or fewer and a default; a boolean is a switch; a number with a range a
  slider, else a number field; the rest a text field. A prop whose empty value comes from
  around it (`look`, `color`, the frame's `mark`) offers "inherit".
- **Full screen.** Every playground has a full-screen button beside its view switches.
  `DocsWorkbench` is the view: the preview fills the window, the controls are a panel docked
  left or right or floating over the preview, resized by its edge (pointer, or the arrows
  with focus on it) and folded away; the code is a sheet under the preview, closed until
  asked for; a switch shows the preview 390px wide in a frame, as on a phone. The docs header
  is hidden, so the bar has the theme and the scheme. A fixed overlay and not the Fullscreen
  API, for the reason of the log viewer: menus in a portal at the end of `<body>` would not be
  seen in it. It is a modal dialog (Reka `FocusScope`, trapped): focus goes to its close
  button and back to the button that opened it, the page's scroll is locked, and Escape
  closes it unless a menu or dialog of the preview is open (a `[data-dismissable-layer]`),
  which closes first. Only one preview exists at a time, so the page's playground shows a
  placeholder while full screen is open.
- **Landing studio** (`/examples/landing-studio`, first in the Pages group; the user asked for
  a real landing page to judge the blocks by, full screen, with props picked by their type). A
  whole page of an invented product, Acme Flow (background jobs for TypeScript), in the
  density of the reference pages. Its first preset follows them (the user found the earlier
  one, a mono display face at 80px in black and white, far from a real page): a sans
  headline of the hero's `md` size in the middle, the `halftone` shader behind it, one accent
  colour (`tertiary`) for the highlighted words, the main buttons and the marks, and an
  `MSectionHeader` with an eyebrow and a highlight before every block, not the blocks' own
  titles, so every section starts the same way. The featured card of a menu is the `featured`
  slot over the same halftone. `MCta` has the halftone in its `pattern` slot, and its
  main button is of the page's colour in every look but `contrast` (it was only in `soft`,
  so a page with a colour ended on a black button beside a coloured pricing plan).
  - **Every block starts the same way.** Bento, grid, testimonials, calculator, compare and
    FAQ have an `MSectionHeader` (eyebrow, highlighted title, description) in a section before
    them, as rows and pricing had; the blocks' own titles are not used. The heading's section
    has the room between them: the block's section is `pad="sm"` with `ui.body: 'pt-0'`
    (`HEADED`), which the copied code writes too. Before, a heading and its block were 9rem
    apart.
  - **Pictures are one family.** `StudioArt` draws a feature's picture as a print screen in
    SVG (a field of small dots, the shape in larger dots of the tone), the hero's halftone as
    a still, for the bento cells that had only text. The colours are on the patterns' own
    dots: a pattern inherits from where it is defined, not from what it fills. The last band
    has the halftone twice, mirrored, so it is even around the words.
  - The copied code has the same slots as the page (`slotsOf`): the featured card, the
    coloured buttons and the band's pattern.
- **A featured cell** of `MFeatureGrid` and `MTestimonials` is dark with the tone coming in
  from a corner (a radial gradient of `--mz-tone`), so on a page with a colour it is not a
  black box. **The sticky bar** of `lined` and `plain` is `bg-background/92` with a larger
  blur: at 80% a dark cell passing under it was a grey smear.
- **The test of the blocks is a page that is not a SaaS template** (`/examples/landing-editorial`):
  the structure of one of the user's reference pages (paper, a serif, square corners, one
  warm accent) rebuilt from blocks only, after the user said it could not be made with them.
  It could not. What it needed went into the library, not the page:
  - `MFeatureGrid layout="showcase"`: the features as vertical tabs (Reka `Tabs`) beside one
    panel with the open feature's `media`; `v-model:active`.
  - `columns` 5 and 6 with `colSpan` up to 6 (`WIDE_COLUMNS`, `WIDE_COL_SPAN`: one column,
    then two, then all), `mediaPlacement="between"` (title, picture, caption) and
    `itemSize="lg"` (titles in the display font).
  - `MLandingFrame edge` (`dots`, `hatch`): a strip outside each rail, CSS only, two masks.
  - **A token may be a pair**, `[light, dark]`, written as `light-dark()`. The colour tokens
    are `light-dark()` themselves, so one value at a provider replaced both schemes and every
    dark band inside a page with its own palette stayed light.
  - A block's `header` slot is not capped at the block's own measure, so an
    `MSectionHeader` there is as wide as it would be alone. A split hero's `logos` are under
    both columns.
  - Sections that are one of a kind (the two cards of people) are `MCard`, `MAvatar` and
    `MDescriptionList` in a section's grid: a landing page always has some, and that is fine.
- **The studio opens with the editorial page** ("Editorial (paper, serif)", the first
  preset), because the user still found the studio unrelated to the references after the
  example page existed. `baseState()` is now `presetState(PRESETS[0])`: the address is the
  difference from the first preset, and every preset is built from `rawState()`. The old
  first page is the second preset, "Lined (dev tool)". A preset may give an `order`.
  The page has three fields that are not the frame's: `palette` (`PALETTES`, pairs of
  tokens), `shape` and `density` (`--mz-section-pad`), all through the provider, and the
  copied code writes them. On paper the buttons are ink, not the accent. `rows` as a
  showcase, a bento of six (the page maps the content's spans), quotes as a dark panel
  with a portrait when the layout is `carousel` on a palette.
- `/examples/landing`, `-bold` and `-soft` use `highlight`; the first has the frame's colour,
  the halftone and an `md` title, as the studio's first preset. It has a site header with mega menus, an announcement and a drawer;
  a hero with a shader and a screenshot made of our components (table, chart, badges); logos
  as a marquee; stats; a bento, rows with code, a timeline and a chart, and a grid; quotes;
  plans with a period switch, a calculator and a comparison table; FAQ, CTA and footer. Its
  content is `app/studio/content.ts`, its model `app/studio/state.ts`.
  - It is a `DocsWorkbench`, so it has the playground's full-screen panel, phone width and
    code sheet. The panel has five **presets** (Lined: dev tool, mono display face, diamond
    marks; Bold: contrast, dark, serif; Soft: pill header, mesh, friendly; Cards: overlapping
    hero; Plain: no lines, fewer blocks), the **page** (theme, scheme, display font, and the
    frame's look, colour, width, mark, lines, rails, guides) and one group per **block**: a
    switch to show it, arrows to move it (the header stays first and the footer last), and
    the block's props, its heading's and its section's, all through `DocsPropControls` from
    the same metadata as the playground. Data, `ui`, `class`, levels and words for other
    languages have no control. `look`, `color` and the frame's props start at "inherit".
  - **The state is the query**, and only what differs from the first preset: `look=soft`,
    `hero.layout=split`, `pricing.section.pad=sm`, `hide=…`, `order=…`, `phone=1`; an empty
    value clears what a preset set. It is read from the route in setup, so the server renders
    the page that a link describes and hydration matches; it is written back with
    `router.replace` a quarter second after the last change. Values that do not fit a prop's
    type are ignored. A preset is pressed when the state equals it.
  - The theme and scheme are an `MProvider` around the studio, panel included, and not the
    site's settings, which a link could not carry and the next docs page would keep.
  - **Copy code** gives a Vue file: an `MLandingFrame` (in an `MProvider` when theme or scheme
    are not the app's) with each shown block in its section, only the props that differ from
    their defaults, data by name from the content, and the screenshots as named components.
  - The screenshot and the pictures of the blocks are narrow by container query, so the phone
    width is right without a viewport: no landing block uses a viewport breakpoint.
- **Themes.** The header switches theme, colour scheme, shape and ripple for
  the whole site. Each example can also show Material and Normal side by side,
  or flip to the opposite colour scheme, without touching the rest of the page.
- **Adding a page**: create `app/demos/<component>/*.vue`, a page in
  `app/pages/components/`, and an entry in its group in `app/utils/nav.ts`.
- **Pages group.** Ready-to-use pages and page sections (auth; later hero, footer and
  more) have their own nav group, **Pages**, after the component groups. They are a
  different kind of thing from a button or a chart: a whole screen to drop in and
  configure, not a part to build one from, and someone looking for a sign-in page looks
  for it among pages. A page that wants to be seen without the docs around it has
  `definePageMeta({ bare: true })` (see `pages/examples/auth.vue`); `app.vue` then renders
  it alone.

Deliberately left for later: the sidebar and search (they will be built from
the layout components in Phase 4), and Markdown content. Pages are Vue files
for now because every page is mostly live components; if long-form prose grows,
move to `@nuxt/content`.

---

## 6. Usage

### Nuxt

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@muz/ui/nuxt'],
  css: ['~/assets/css/main.css'],
  muz: { theme: 'material', color: '#0b57d0' },
})
```

```css
/* app/assets/css/main.css */
@import "tailwindcss";
@import "@muz/ui";
@import "@muz/ui/material";
```

Components, `useColorScheme`, VueUse and Regle are auto-imported.

### Vite + Vue

```ts
// muz.config.ts — shared by build and runtime
import { defineMuzConfig } from '@muz/ui'
export default defineMuzConfig({ theme: 'material' })
```

```ts
// vite.config.ts
import muz from '@muz/ui/vite'
import config from './muz.config'
export default defineConfig({ plugins: [vue(), muz({ ...config, color: '#0b57d0' })] })
```

```ts
// main.ts
import { createMuz } from '@muz/ui'
import config from './muz.config'
import './main.css'
createApp(App).use(createMuz(config)).mount('#app')
```

The CSS file is the same three imports as above.

---

## 7. Roadmap

| Phase | Scope | State |
|---|---|---|
| **Docs** | Documentation site with playground, editable examples and generated API tables (5.15). Every new component gets a page in the same step. | **Done** for every existing component |
| **0. Foundation** | Workspace, colour contract and generator, Tailwind bridge, both themes' tokens, `createMuz`, `MProvider`, `MIcon`, `MRipple`, `MButton`, Nuxt module, Vite plugin, fonts, playgrounds, tests | **Done** |
| **1. Material core** | Alert (**done**), Accordion (**done**), Link primitive (`to` / router support, **done**: NuxtLink, RouterLink, anchor), Checkbox, Radio, Switch, Badge, Tag and Chip (**done**), Divider, List, Avatar, Breadcrumb, Skeleton, Stepper, File upload, Progress, Kbd, Timeline and Card (**done**), IconButton (`MButton` with only an icon), FAB (**done**) | Next |
| **2. Forms** | TextField, Textarea, NumberField, Select, Autocomplete, Combobox, OtpField, Slider, Calendar, Clock, date and time fields, File field (**done**), Field and Form with Regle (**done**) | **Done** |
| **3. Overlays** | Overlay portal, Dialog, Drawer, Tooltip, Popover, Menu, Tabs and Snackbar (**done**), command center (**done**) | |
| **4. Layout** | Navigation rail and sidebar (**done**), notifications (**done**), app layout and app bar with drawer and kept state (**done**), page header (**done**), ready-made layouts (5.12): auth page (**done**), settings; landing pages (5.12a): frame, section, section header, hero and shader (**done**); landing components (5.12): site header with mega menus (**done**) | |
| **4b. Landing blocks** | Feature grid with bento, logo cloud with marquee, stats, testimonials, call to action and site footer, in five looks (5.12) (**done**); feature tabs and window frame | |
| **5. Data** | Cohort table (**done**), Table (**done**, our own, see Table above), virtual list (VueUse `useVirtualList`), Pagination (**done**), Empty state (**done**), Filters (**done**), table toolbar and bulk actions (**done**), Description list (**done**), Log viewer (**done**, virtual, loads at both ends, live), sortable lists (VueUse `useSortable`) | |
| **6. Charts and code** | Line, area, bar, donut, radar and heatmap chart, histogram, metric, chart card (done); geo chart with `@muz/ui/geo` (**done**); inline `MCode` and line highlighting for `@muz/ui/code` (5.11) | Code block done |
| **7. Normal theme** | Final token values and every recipe, from the Cloudflare references | Blocked on references; can run in parallel with 1–6 |
| **Landing: pricing** | Pricing plans, usage calculator, comparison table, FAQ, in the five looks of 5.12 (**done**); example page `/examples/pricing` | **Done** |
| **8. Hardening** | Automatic icon-name detection for subsetting, docs sidebar and search, visual regression tests, CI, first SaaS migration | |

The component list in phases 1–3 covers everything in the Material Web docs
(button, checkbox, chip, dialog, divider, elevation, FAB, focus ring, icon
button, icon, list, menu, progress, radio, ripple, select, slider, switch,
tabs, text field) plus what SaaS screens need on top.

---

## 8. Quality gates

`pnpm check` runs all of these and must pass before a commit:

- `pnpm lint` — ESLint, including the rule that every version lives in the
  pnpm catalog.
- `pnpm build` — the package builds.
- `pnpm typecheck` — the package and both playgrounds.
- `pnpm test` — unit tests, server render, hydration, class-merge rules, token
  drift, auto-import manifest.

Verified by hand for Phase 0, in headless Chrome against both playgrounds:
both themes, light and dark, rounded and sharp, both ripple modes mid-press,
font loading, stored scheme applied before paint after reload, no console
errors, no hydration mismatches.

---

## 9. Known constraints

- **Reka UI 2.12 depends on VueUse 14**, this package on VueUse 15, so apps
  install both. Both are tree-shaken, so only the few functions Reka uses are
  doubled. There is no pnpm override: it would only apply in this repository,
  and tests would then run against something apps do not get. Check again when
  Reka updates.
- **`MProvider` renders an element** (`display: contents`). It has no box, but
  `inherit` and child selectors still see it. A component that wraps its parts
  in a provider and passes corners down needs `rounded-[inherit]` on it.
- **Shiki's weight.** The grammars and engine are one lazy chunk of about
  134 KB gzip (762 KB raw), measured in the docs build. It only loads on pages
  that render a code block, but it does reach the browser because highlighting
  is part of render. If that matters for an app, the next step is a
  server-only variant that sends finished HTML.
- **Editable examples need Vue's template compiler in the browser.** That is a
  setting of the docs app only (`vue.runtimeCompiler`), not of the library.
- **Normal theme values are placeholders.** Token names, slots and variants
  are final; colours, radii, shadows and the Button recipe will change.
- **`icons.names` is manual** until automatic detection is built. An icon that
  is not listed renders as a single clipped letter instead of the symbol. The
  subset applies in development too, so this is seen before shipping.
- **pnpm is not installed globally on the development machine.** Commands work
  through `npx pnpm@12.26.0 <command>`; installing pnpm removes the prefix.

## Open questions

1. **Package name and scope.** `@muz/ui` was chosen because `muz-ui` is taken
   on npm. Is `@muz` the scope you want, and will the package be published or
   only linked?
2. **Reka UI** (which brings Floating UI) for dialogs, menus and other complex primitives. Agree, or do
   you want those written on VueUse alone?
3. **Our own charts** in place of a library (decided, see the table at the top).
4. **Default icon family**: `outlined` (Material's default) or `rounded` (which
   matches Google Sans Flex better)?
5. **Sweep ripple**: when the pointer leaves, the bar currently retracts to the
   edge it came from. Should it exit on the far side instead, as some sites do?
6. **Normal theme references**: screenshots and live components from the
   Cloudflare dashboard, plus any layouts you already have in mind.
