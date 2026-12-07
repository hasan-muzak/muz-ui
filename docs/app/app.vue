<script setup lang="ts">
import type { RippleMode, ShapeName, ThemeName } from '@badelellc/ui'

interface SavedSettings {
  theme?: ThemeName
  shape?: ShapeName
  ripple?: RippleMode
  disableAnimation?: boolean
}

/**
 * The site's settings survive a reload. A cookie, not storage, so the server renders the page
 * with them too and the first client render matches.
 */
const config = useMuzConfig()!
const saved = useCookie<SavedSettings>('docs-settings', {
  default: () => ({}),
  sameSite: 'lax',
  maxAge: 60 * 60 * 24 * 365,
})
for (const key of [
  'theme',
  'shape',
  'ripple',
  'disableAnimation',
] as const) {
  if (saved.value[key] !== undefined)
    Object.assign(config, { [key]: saved.value[key] })
}
watch(() => ({
  theme: config.theme,
  shape: config.shape,
  ripple: config.ripple,
  disableAnimation: config.disableAnimation,
}), (value) => {
  saved.value = value
})
</script>

<template>
  <!-- A page with `bare` in its meta is a whole page of an example, without the docs around it. -->
  <NuxtPage v-if="$route.meta.bare" />
  <div v-else class="flex min-h-dvh flex-col bg-background text-on-surface">
    <DocsHeader />
    <div class="grow lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside class="hidden border-r border-outline-variant bg-app lg:block">
        <DocsNav class="sticky top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-app" />
      </aside>
      <div class="flex min-w-0 flex-col">
        <div class="grow">
          <NuxtPage />
        </div>
        <DocsFooter />
      </div>
    </div>
    <MSnackbarHost />
  </div>
</template>
