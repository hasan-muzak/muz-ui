<script setup lang="ts">
useHead({ title: '@badelellc/ui · Vue and Nuxt components on Tailwind CSS' })
useSeoMeta({ description: 'A Vue 3 and Nuxt 4 UI framework on Tailwind CSS v4, with a Material and a Normal theme.' })

const componentCount = PAGE_GROUPS.reduce((sum, group) => sum + group.pages.length, 0)

const FEATURES = [
  { icon: 'widgets', title: `${componentCount} components`, text: 'Forms, overlays, navigation, tables, charts and dashboards: one library from the first field to the last report.' },
  { icon: 'palette', title: 'Two themes, light and dark', text: 'Material 3 and a quieter Normal theme, built from one brand colour, switched per app or per element.' },
  { icon: 'dns', title: 'Server rendering', text: 'Nothing reads the window while rendering, so the server and the first client render match.' },
  { icon: 'tune', title: 'Every part is open', text: 'Classes for the root, and the ui prop for each inner part, merged with Tailwind Merge.' },
  { icon: 'smart_toy', title: 'Ready for AI agents', text: 'Every page as Markdown, plus llms.txt and llms-full.txt, generated from the same source.' },
  { icon: 'accessibility_new', title: 'Accessible', text: 'Focus, keyboard and ARIA from Reka UI; motion follows the reader\'s settings.' },
]

const SHOWCASE = {
  settings: getDemo('quickstart/Settings').component,
  chart: getDemo('chart-card/Basic').component,
  status: getDemo('status-tracker/Header').component,
}
</script>

<template>
  <main>
    <section class="relative overflow-clip border-b border-outline-variant">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-primary-container),transparent_60%)] opacity-60" />
      <div class="relative mx-auto grid max-w-[82rem] items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:py-24">
        <div class="flex flex-col items-start gap-6">
          <NuxtLink to="/components/json-editor" class="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface px-3 py-1 text-label-md outline-primary hover:bg-row-hover focus-visible:outline-2">
            <span class="rounded-full bg-primary px-2 py-px text-label-sm text-on-primary">New</span>
            JSON editor, kanban, tree and charts
            <MIcon name="arrow_forward" :size="16" />
          </NuxtLink>
          <h1 class="text-display-md font-semibold tracking-tight lg:text-display-lg">
            Ship dashboards and apps <span class="text-primary">faster</span>, on Vue and Tailwind.
          </h1>
          <p class="max-w-[40rem] text-body-lg leading-8 text-on-surface-variant">
            @badelellc/ui is a Vue 3 and Nuxt 4 component library on Tailwind CSS v4: {{ componentCount }} components with a Material and a Normal theme, light and dark, server rendering, and every part open to your classes.
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <MButton to="/getting-started/installation" size="lg" icon="arrow_forward">
              Get started
            </MButton>
            <MButton to="/getting-started/quickstart" size="lg" variant="outlined">
              Quickstart
            </MButton>
          </div>
          <div class="flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-low py-1 ps-4 pe-1 font-mono text-sm">
            <span class="text-on-surface-variant select-none">$</span>
            <span>pnpm add @badelellc/ui</span>
            <MCopyButton value="pnpm add @badelellc/ui" size="sm" aria-label="Copy the install command" />
          </div>
        </div>

        <!-- A live corner of an app made with the library: everything here can be clicked. -->
        <div class="hidden flex-col gap-4 lg:flex" aria-label="Examples built with the library">
          <div class="rounded-xl border border-outline-variant bg-background p-4 shadow-elevation-2">
            <component :is="SHOWCASE.chart" />
          </div>
          <div class="rounded-xl border border-outline-variant bg-background p-4 shadow-elevation-2">
            <component :is="SHOWCASE.status" />
          </div>
        </div>
      </div>
    </section>

    <div class="mx-auto max-w-[82rem] px-6 sm:px-10">
      <section class="py-16" aria-labelledby="features">
        <h2 id="features" class="text-headline-md font-semibold tracking-tight">
          Everything an app needs
        </h2>
        <p class="mt-2 max-w-[40rem] text-body-lg text-on-surface-variant">
          One stylesheet and one module. Use as much or as little as you like.
        </p>
        <ul class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="feature in FEATURES" :key="feature.title" class="flex flex-col gap-2 rounded-xl border border-outline-variant bg-surface p-5">
            <span class="flex size-10 items-center justify-center rounded-lg bg-primary-container text-on-primary-container">
              <MIcon :name="feature.icon" :size="22" />
            </span>
            <span class="mt-2 text-title-md font-semibold">{{ feature.title }}</span>
            <span class="text-sm leading-6 text-on-surface-variant">{{ feature.text }}</span>
          </li>
        </ul>
      </section>

      <section class="grid items-center gap-10 border-t border-outline-variant py-16 lg:grid-cols-2" aria-labelledby="showcase">
        <div class="flex flex-col items-start gap-4">
          <h2 id="showcase" class="text-headline-md font-semibold tracking-tight">
            A screen in a few lines
          </h2>
          <p class="max-w-[36rem] text-body-lg text-on-surface-variant">
            Fields, a choice, a switch and buttons that take the theme, the shape and the colour scheme of the app. The switches in the header change them for the whole site.
          </p>
          <MButton to="/getting-started/quickstart" variant="tonal" icon="code">
            See the code
          </MButton>
        </div>
        <div class="rounded-xl border border-outline-variant bg-background p-6 shadow-elevation-1">
          <component :is="SHOWCASE.settings" />
        </div>
      </section>

      <section v-for="group in [...GUIDE_SECTIONS, ...PAGE_GROUPS]" :key="group.title" class="border-t border-outline-variant py-12" :aria-label="group.title">
        <div class="flex items-baseline justify-between gap-4">
          <h2 class="text-title-lg font-semibold">
            {{ group.title }}
          </h2>
          <span class="text-label-md text-on-surface-variant">{{ group.pages.length }} {{ group.pages.length === 1 ? 'page' : 'pages' }}</span>
        </div>
        <ul class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="page in group.pages" :key="page.to">
            <NuxtLink :to="page.to" class="group flex h-full gap-3 rounded-xl border border-outline-variant p-4 outline-primary hover:border-primary hover:bg-row-hover focus-visible:outline-2">
              <MIcon :name="page.icon" :size="22" class="shrink-0 text-primary" />
              <span class="flex min-w-0 flex-col gap-1">
                <span class="text-title-sm font-semibold">{{ page.title }}</span>
                <span class="text-xs leading-5 text-on-surface-variant">{{ page.description }}</span>
              </span>
            </NuxtLink>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>
