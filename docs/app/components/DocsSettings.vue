<script setup lang="ts">
/**
 * The site settings in a row, for the bar of a full-screen view. `compact` shows only theme
 * and colour scheme. The full set, with what each does, is in `DocsSettingsDrawer`.
 */
const props = defineProps<{
  /** Only theme and colour scheme. */
  compact?: boolean
}>()

const { theme, scheme, shape, ripple, animated } = useDocsSettings()
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <DocsSegmented v-model="theme" label="Theme" :options="['material', 'normal', 'fab']" />
    <DocsSegmented v-model="scheme" label="Colour scheme" :options="['light', 'dark', 'auto']" />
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
