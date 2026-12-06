<script setup lang="ts">
/**
 * The per-demo view switches: compare themes, opposite colour scheme, and full screen. The last
 * is only shown when `v-model:fullscreen` is bound.
 */
const compare = defineModel<boolean>('compare', { default: false })
const flip = defineModel<boolean>('flip', { default: false })
const fullscreen = defineModel<boolean | undefined>('fullscreen', { default: undefined })
</script>

<template>
  <MButton
    size="sm"
    color="secondary"
    icon="compare"
    :variant="compare ? 'tonal' : 'text'"
    :aria-pressed="compare"
    aria-label="Show Material and Normal side by side"
    title="Show Material and Normal side by side"
    @click="compare = !compare"
  />
  <MButton
    size="sm"
    color="secondary"
    icon="contrast"
    :variant="flip ? 'tonal' : 'text'"
    :aria-pressed="flip"
    aria-label="Show the opposite colour scheme"
    title="Show the opposite colour scheme"
    @click="flip = !flip"
  />
  <MButton
    v-if="fullscreen !== undefined"
    size="sm"
    color="secondary"
    :icon="fullscreen ? 'close_fullscreen' : 'open_in_full'"
    :variant="fullscreen ? 'tonal' : 'text'"
    :aria-pressed="fullscreen"
    aria-label="Full screen"
    :title="fullscreen ? 'Exit full screen' : 'Show the playground full screen'"
    @click="fullscreen = !fullscreen"
  />
</template>
