<script setup lang="ts">
/**
 * The stage a demo renders on. `compare` shows Material and Normal side by
 * side; `flip` shows the opposite colour scheme to the page's. `pinned` keeps
 * the content on the screen while a taller column next to it scrolls.
 */
const props = defineProps<{ compare?: boolean, flip?: boolean, pinned?: boolean }>()

const { isDark } = useColorScheme()
const scheme = computed(() => props.flip
  ? (isDark.value ? 'light' : 'dark')
  : undefined)
const panes = computed(() => props.compare
  ? ['material', 'normal'] as const
  : [undefined])
</script>

<template>
  <div class="grid" :class="props.compare ? 'sm:grid-cols-2' : ''">
    <MProvider v-for="theme in panes" :key="theme ?? 'page'" :theme="theme" :scheme="scheme">
      <div data-docs-preview data-docs-ui class="relative flex min-h-40 min-w-0 flex-wrap items-center justify-center gap-3 border-outline-variant bg-background px-6 py-10 text-on-surface sm:not-first:border-l">
        <span v-if="theme" class="absolute top-2 left-3 font-mono text-label-sm text-on-surface-variant">{{ theme }}</span>
        <div :class="props.pinned ? 'flex w-full flex-wrap items-center justify-center gap-3 lg:sticky lg:top-24 lg:min-h-96 lg:self-start' : 'contents'">
          <slot />
        </div>
      </div>
    </MProvider>
  </div>
</template>
