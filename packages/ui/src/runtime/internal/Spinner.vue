<script setup lang="ts">
import type { SpinnerSlots } from './spinner'
import MIcon from '../components/icon/Icon.vue'
import { tv } from '../utils/tv'

/**
 * The busy mark of every control. Drawn rather than a symbol from the icon
 * font, whose ink is not centred exactly, so it wobbles when it turns. As large
 * as an icon: `--mz-icon-size`. Not exported.
 *
 * Motion from SVG Spinners by Utkarsh Verma (MIT),
 * https://github.com/n3r4zzurr0/svg-spinners, in CSS instead of SMIL.
 */
const { still, track, ui } = defineProps<{
  /** Animations are off: an hourglass, because a spinner that stands still means nothing. */
  still?: boolean
  /** A faint full circle behind it, where the spinner is all there is to see of a control. */
  track?: boolean
  /** Extra classes per part. Its root takes the parent's `class`. */
  ui?: SpinnerSlots
}>()

const recipe = tv({
  slots: {
    root: 'size-(--mz-icon-size,1.25em) shrink-0 animate-spinner-turn',
    track: 'opacity-20',
    arc: 'animate-spinner-dash',
  },
})()
</script>

<template>
  <MIcon v-if="still" name="hourglass_top" :class="ui?.root" />
  <svg v-else data-mz-spinner aria-hidden="true" viewBox="0 0 24 24" fill="none" :class="recipe.root({ class: ui?.root })">
    <circle v-if="track" cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="3" :class="recipe.track({ class: ui?.track })" />
    <circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" :class="recipe.arc({ class: ui?.arc })" />
  </svg>
</template>
