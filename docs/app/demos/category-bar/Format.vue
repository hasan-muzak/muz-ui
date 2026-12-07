<script setup lang="ts">
const items = [
  { label: 'Compute', value: 0.42 },
  { label: 'Storage', value: 0.31 },
  { label: 'Network', value: 0.12 },
]
/** The axis is short, the tooltip and the legend exact. */
function format(value: number, place: 'axis' | 'tooltip'): string {
  return place === 'axis'
    ? `${Math.round(value * 100)}%`
    : `${(value * 100).toFixed(1)}% of quota`
}
</script>

<template>
  <MCategoryBar :items="items" :max="1" :format="format" label="Quota" rest-label="Unused" ticks legend legend-value="value" class="w-full max-w-sm" />
</template>
