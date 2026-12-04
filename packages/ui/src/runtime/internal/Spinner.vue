<script setup lang="ts">
import MIcon from '../components/icon/Icon.vue'

/**
 * The busy mark of every control. Drawn rather than a symbol from the icon
 * font, whose ink is not centred exactly, so it wobbles when it turns. As large
 * as an icon: `--mz-icon-size`. Not exported.
 *
 * Motion from SVG Spinners by Utkarsh Verma (MIT),
 * https://github.com/n3r4zzurr0/svg-spinners, in CSS instead of SMIL.
 */
const { still, track } = defineProps<{
  /** Animations are off: an hourglass, because a spinner that stands still means nothing. */
  still?: boolean
  /** A faint full circle behind it, where the spinner is all there is to see of a control. */
  track?: boolean
}>()
</script>

<template>
  <MIcon v-if="still" name="hourglass_top" />
  <svg v-else data-mz-spinner aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-(--mz-icon-size,1.25em) shrink-0 animate-spinner-turn">
    <circle v-if="track" cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="3" class="opacity-20" />
    <circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" class="animate-spinner-dash" />
  </svg>
</template>
