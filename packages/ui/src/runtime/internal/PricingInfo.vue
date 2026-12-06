<script setup lang="ts">
import MIcon from '../components/icon/Icon.vue'
import MTooltip from '../components/tooltip/Tooltip.vue'

/** An info icon with a tooltip, after a feature or a row of a pricing block. */
const props = defineProps<{
  text: string
  /** Accessible name of the button. */
  label: string
  class?: string
}>()
</script>

<template>
  <MTooltip :text="props.text" variant="surface" :ui="{ root: 'max-w-64' }">
    <button type="button" :class="props.class" :aria-label="props.label">
      <MIcon name="info" />
    </button>
  </MTooltip>
</template>
