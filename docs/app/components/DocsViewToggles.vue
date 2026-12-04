<script setup lang="ts">
/** The two per-demo view switches: compare themes, and opposite colour scheme. */
const compare = defineModel<boolean>('compare', { default: false })
const flip = defineModel<boolean>('flip', { default: false })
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
</template>
