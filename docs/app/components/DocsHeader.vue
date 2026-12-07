<script setup lang="ts">
import pkg from '../../../packages/ui/package.json'

/**
 * The bar over every page: the name and version, the sections of the docs, search, links to
 * the code and the package, the colour scheme and the settings. Below `lg` the sidebar is in a
 * drawer opened from here.
 */
const route = useRoute()
const menuOpen = ref(false)
const settingsOpen = ref(false)
watch(() => route.path, () => {
  menuOpen.value = false
})

const repository = pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, '')
const npm = `https://www.npmjs.com/package/${pkg.name}`

const LINKS = [
  { label: 'Docs', to: '/getting-started', prefix: '/getting-started' },
  { label: 'Guides', to: '/guides/configuration', prefix: '/guides' },
  { label: 'Components', to: '/components/button', prefix: '/components' },
]
const isCurrent = (prefix: string): boolean => route.path.startsWith(prefix)

const { preference } = useColorScheme()
const SCHEMES = {
  light: { next: 'dark', icon: 'light_mode', label: 'Light' },
  dark: { next: 'auto', icon: 'dark_mode', label: 'Dark' },
  auto: { next: 'light', icon: 'contrast', label: 'System' },
} as const
const scheme = computed(() => SCHEMES[preference.value])
function nextScheme(): void {
  preference.value = scheme.value.next
}
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-outline-variant bg-app/85 backdrop-blur-md">
    <div class="flex h-16 items-center gap-1 px-3 sm:gap-2 sm:px-4">
      <MDrawer v-model:open="menuOpen" side="left" size="sm" title="@badelellc/ui">
        <template #trigger>
          <MButton size="sm" class="lg:hidden" variant="text" color="secondary" icon="menu" aria-label="Open the navigation" />
        </template>
        <DocsNav />
      </MDrawer>

      <NuxtLink to="/" class="flex shrink-0 items-center gap-2 rounded-sm px-1 outline-primary focus-visible:outline-2" aria-label="@badelellc/ui home">
        <span aria-hidden="true" class="grid size-7 place-items-center rounded-md bg-primary text-on-primary">
          <MIcon name="widgets" :size="18" />
        </span>
        <span class="hidden font-mono text-sm font-semibold sm:inline">@badelellc/ui</span>
      </NuxtLink>
      <a
        :href="`${repository}/releases`"
        target="_blank"
        rel="noopener"
        class="hidden rounded-pill border border-outline-variant px-2 py-0.5 font-mono text-label-sm text-on-surface-variant outline-primary hover:bg-surface-container focus-visible:outline-2 sm:inline-block"
        :title="`Version ${pkg.version}: release notes`"
      >
        v{{ pkg.version }}
      </a>

      <nav aria-label="Sections" class="ms-4 hidden items-center gap-1 md:flex">
        <NuxtLink
          v-for="link in LINKS"
          :key="link.to"
          :to="link.to"
          :aria-current="isCurrent(link.prefix) ? 'page' : undefined"
          class="rounded-pill px-3 py-1 text-sm outline-primary hover:bg-surface-container focus-visible:outline-2"
          :class="isCurrent(link.prefix) ? 'bg-secondary-container text-on-secondary-container' : 'text-on-surface-variant'"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="ms-auto w-10 sm:w-56 lg:w-64">
        <DocsSearch />
      </div>

      <div class="flex shrink-0 items-center">
        <MTooltip text="Source on GitHub" side="bottom">
          <MButton size="sm" :href="repository" target="_blank" rel="noopener" variant="text" color="secondary" icon="code" aria-label="Source on GitHub" class="hidden sm:inline-flex" />
        </MTooltip>
        <MTooltip text="Package on npm" side="bottom">
          <MButton size="sm" :href="npm" target="_blank" rel="noopener" variant="text" color="secondary" icon="package_2" aria-label="Package on npm" class="hidden sm:inline-flex" />
        </MTooltip>
        <MTooltip :text="`Colour scheme: ${scheme.label}`" side="bottom">
          <MButton
            size="sm"
            variant="text"
            color="secondary"
            :icon="scheme.icon"
            :aria-label="`Colour scheme: ${scheme.label}. Switch to ${SCHEMES[scheme.next].label.toLowerCase()}`"
            @click="nextScheme"
          />
        </MTooltip>
        <MTooltip text="Settings" side="bottom">
          <MButton size="sm" variant="text" color="secondary" icon="tune" aria-label="Settings" @click="settingsOpen = true" />
        </MTooltip>
      </div>
    </div>
    <DocsSettingsDrawer v-model:open="settingsOpen" />
  </header>
</template>
