<script setup lang="ts">
import type { ChartUi } from '../components/chart/chart.material'
import type { RippleSlots } from '../components/ripple/ripple'
import MRipple from '../components/ripple/Ripple.vue'

/** The names of what a chart shows. Pressing one hides it, pointing at one makes the others step back. */
export interface LegendEntry {
  key: string
  name: string
  dashed?: boolean
  value?: string
  /** A second value after it, in rows. */
  share?: string
  swatch: Record<string, string>
}
const props = defineProps<{
  entries: LegendEntry[]
  ui: ChartUi
  /** The parts of the entries' ripples, out of the chart's `legendRipple…` keys. */
  ripple?: RippleSlots
  /** Below each other with the values at the end, in place of one after the other. */
  rows?: boolean
  still: boolean
  /** Before the names, such as the sum of all of them. */
  total?: { name: string, value: string }
}>()
const hidden = defineModel<string[]>('hidden', { required: true })
const picked = defineModel<string | undefined>('picked', { required: true })

/** Only with the keys. After a click the button keeps the focus, long after the pointer has left it. */
function onFocus(event: FocusEvent, key: string): void {
  if ((event.target as HTMLElement).matches(':focus-visible'))
    picked.value = key
}
function toggle(key: string): void {
  const next = hidden.value.includes(key)
    ? hidden.value.filter(other => other !== key)
    : [...hidden.value, key]
  // Without any there would be nothing to look at.
  hidden.value = props.entries.every(entry => next.includes(entry.key))
    ? []
    : next
}
</script>

<template>
  <ul role="list">
    <li v-if="props.total" :class="props.ui.legendTotal()">
      {{ props.total.name }}
      <bdi :class="props.ui.legendValue()">{{ props.total.value }}</bdi>
    </li>
    <li v-for="entry in props.entries" :key="entry.key" :class="props.ui.legendEntry()">
      <button
        type="button"
        :class="props.ui.legendItem({ class: props.rows && props.ui.legendRow() })"
        :aria-pressed="!hidden.includes(entry.key)"
        @click="toggle(entry.key)"
        @pointerenter="picked = entry.key"
        @pointerleave="picked = undefined"
        @focus="onFocus($event, entry.key)"
        @blur="picked = undefined"
      >
        <MRipple :disable-animation="props.still" :ui="props.ripple" />
        <span :class="props.ui.swatch({ class: entry.dashed && 'border-dashed' })" :style="entry.swatch" />
        <span :class="props.ui.legendName({ class: props.rows && 'grow text-start' })">{{ entry.name }}</span>
        <bdi v-if="entry.value" :class="props.ui.legendValue()">{{ entry.value }}</bdi>
        <bdi v-if="entry.share" :class="props.ui.legendShare({ class: [props.rows && 'min-w-10', !entry.value && 'font-medium text-on-surface'] })">{{ entry.share }}</bdi>
      </button>
    </li>
  </ul>
</template>
