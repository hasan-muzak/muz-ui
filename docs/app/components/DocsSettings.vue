<script setup lang="ts">
import type { RippleMode, ShapeName, ThemeName } from '@badelellc/ui'

/** App-wide settings. Every demo on the page follows them unless it overrides one. */
const props = defineProps<{
  /** Only theme and colour scheme, for the bar of a full-screen view. */
  compact?: boolean
}>()

const config = useMuzConfig()!
const { preference } = useColorScheme()

const theme = computed<ThemeName>({
  get: () => config.theme ?? 'material',
  set: (value) => {
    config.theme = value
  },
})
const shape = computed<ShapeName>({
  get: () => config.shape ?? 'rounded',
  set: (value) => {
    config.shape = value
  },
})
const ripple = computed<RippleMode>({
  get: () => config.ripple ?? (theme.value === 'material'
    ? 'wave'
    : 'none'),
  set: (value) => {
    config.ripple = value
  },
})
const animated = computed({
  get: () => !config.disableAnimation,
  set: (value) => {
    config.disableAnimation = !value
  },
})
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <DocsSegmented v-model="theme" label="Theme" :options="['material', 'normal']" />
    <DocsSegmented v-model="preference" label="Colour scheme" :options="['light', 'dark', 'auto']" />
    <template v-if="!props.compact">
      <DocsSegmented v-model="shape" label="Shape" :options="['rounded', 'sharp']" />
      <DocsSegmented v-model="ripple" label="Ripple" :options="['wave', 'sweep', 'none']" />
      <MButton
        size="sm"
        color="secondary"
        icon="animation"
        :variant="animated ? 'tonal' : 'text'"
        :aria-pressed="animated"
        aria-label="Animations"
        :title="animated ? 'Turn animations off' : 'Turn animations on'"
        @click="animated = !animated"
      />
    </template>
  </div>
</template>
