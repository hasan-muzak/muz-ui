<script setup lang="ts">
import type { ButtonSlots } from '../components/button/button'
import type { PickerFooterSlots } from '../components/calendar/calendar'
import { computed } from 'vue'
import MButton from '../components/button/Button.vue'
import { tv } from '../utils/tv'
import { forwardUi } from '../utils/ui'

/** Below a calendar or clock: what is chosen, and the buttons that decide about it. Not exported. */
const { summary, confirm, canApply, cancelLabel, applyLabel, ui: own } = defineProps<{
  summary?: string
  /** There is something to decide. */
  confirm?: boolean
  canApply?: boolean
  cancelLabel?: string
  applyLabel?: string
  /** Extra classes per part. */
  ui?: PickerFooterSlots
}>()
const emit = defineEmits<{
  cancel: []
  apply: []
}>()
defineSlots<{
  summary?: () => unknown
  actions?: () => unknown
}>()

const recipe = tv({
  slots: {
    root: 'flex min-h-11 min-w-0 items-center gap-2',
    // As wide as there is room for, and never the reason for more.
    summary: 'w-0 grow truncate text-[0.6875rem]/4 text-on-surface-variant tabular-nums',
  },
})
const ui = recipe()
const cancelUi = computed(() => forwardUi<ButtonSlots>(own, 'cancel'))
const applyUi = computed(() => forwardUi<ButtonSlots>(own, 'apply'))
</script>

<template>
  <div :class="ui.root({ class: own?.root })">
    <div :class="ui.summary({ class: own?.summary })" aria-live="polite" :title="summary || undefined">
      <slot name="summary">
        {{ summary }}
      </slot>
    </div>
    <slot name="actions">
      <template v-if="confirm">
        <MButton size="xs" variant="text" :ui="cancelUi" @click="emit('cancel')">
          {{ cancelLabel }}
        </MButton>
        <MButton size="xs" :disabled="!canApply" :ui="applyUi" @click="emit('apply')">
          {{ applyLabel }}
        </MButton>
      </template>
    </slot>
  </div>
</template>
