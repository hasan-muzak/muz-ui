<script setup lang="ts">
/**
 * The stage a demo renders on. `compare` shows Material and Normal side by
 * side; `flip` shows the opposite colour scheme to the page's.
 */
const props = defineProps<{ compare?: boolean, flip?: boolean }>()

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
      <div class="relative flex min-h-36 min-w-0 flex-wrap items-center justify-center gap-3 border-outline-variant bg-surface p-8 text-on-surface sm:not-first:border-l">
        <span v-if="theme" class="absolute top-2 left-3 font-mono text-label-sm text-on-surface-variant">{{ theme }}</span>
        <slot />
      </div>
    </MProvider>
  </div>
</template>
