<script setup lang="ts">
import pkg from '../../../packages/ui/package.json'

/** The foot of every page: where the code, the package and the Markdown for agents are. */
const repository = pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, '')

const COLUMNS = [
  {
    title: 'Docs',
    links: [
      { label: 'Introduction', to: '/getting-started' },
      { label: 'Installation', to: '/getting-started/installation' },
      { label: 'Quickstart', to: '/getting-started/quickstart' },
      { label: 'Components', to: '/components/button' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'Configuration', to: '/guides/configuration' },
      { label: 'Colours and themes', to: '/guides/colours' },
      { label: 'Styling', to: '/guides/styling' },
      { label: 'Forms', to: '/guides/forms' },
    ],
  },
  {
    title: 'For agents',
    links: [
      { label: 'AI agents', to: '/getting-started/ai' },
      { label: 'llms.txt', href: '/llms.txt' },
      { label: 'llms-full.txt', href: '/llms-full.txt' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', href: repository },
      { label: 'npm', href: `https://www.npmjs.com/package/${pkg.name}` },
      { label: 'Issues', href: `${repository}/issues` },
      { label: 'Releases', href: `${repository}/releases` },
    ],
  },
]
const LINK = 'rounded-xs text-body-sm text-on-surface-variant outline-primary hover:text-on-surface hover:underline focus-visible:outline-2'
</script>

<template>
  <footer class="border-t border-outline-variant bg-surface-container-lowest">
    <div class="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
      <div class="flex flex-col gap-3">
        <span class="flex items-center gap-2">
          <span aria-hidden="true" class="grid size-7 place-items-center rounded-md bg-primary text-on-primary">
            <MIcon name="widgets" :size="18" />
          </span>
          <span class="font-mono text-sm font-semibold">@badelellc/ui</span>
        </span>
        <p class="max-w-xs text-body-sm text-on-surface-variant">
          Vue 3 and Nuxt 4 components on Tailwind CSS v4, in a Material and a Normal theme.
        </p>
      </div>
      <div v-for="column in COLUMNS" :key="column.title" class="flex flex-col gap-2">
        <h2 class="text-label-lg">
          {{ column.title }}
        </h2>
        <ul class="flex flex-col gap-1.5">
          <li v-for="link in column.links" :key="link.label">
            <NuxtLink v-if="'to' in link" :to="link.to" :class="LINK">
              {{ link.label }}
            </NuxtLink>
            <a v-else :href="link.href" :target="link.href.startsWith('http') ? '_blank' : undefined" rel="noopener" :class="LINK">{{ link.label }}</a>
          </li>
        </ul>
      </div>
    </div>
    <div class="border-t border-outline-variant">
      <p class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-4 text-body-sm text-on-surface-variant">
        <span>Released under the MIT licence. v{{ pkg.version }}</span>
        <span>Built with @badelellc/ui</span>
      </p>
    </div>
  </footer>
</template>
