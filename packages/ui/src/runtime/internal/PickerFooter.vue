<script setup lang="ts">
import MButton from '../components/button/Button.vue'

/** Below a calendar or clock: what is chosen, and the buttons that decide about it. Not exported. */
const { summary, confirm, canApply, cancelLabel, applyLabel } = defineProps<{
  summary?: string
  /** There is something to decide. */
  confirm?: boolean
  canApply?: boolean
  cancelLabel?: string
  applyLabel?: string
}>()
const emit = defineEmits<{
  cancel: []
  apply: []
}>()
defineSlots<{
  summary?: () => unknown
  actions?: () => unknown
}>()
</script>

<template>
  <div class="flex min-h-11 min-w-0 items-center gap-2">
    <!-- As wide as there is room for, and never the reason for more. -->
    <div class="w-0 grow truncate text-[0.6875rem]/4 text-on-surface-variant tabular-nums" aria-live="polite" :title="summary || undefined">
      <slot name="summary">
        {{ summary }}
      </slot>
    </div>
    <slot name="actions">
      <template v-if="confirm">
        <MButton size="sm" variant="text" @click="emit('cancel')">
          {{ cancelLabel }}
        </MButton>
        <MButton size="sm" :disabled="!canApply" @click="emit('apply')">
          {{ applyLabel }}
        </MButton>
      </template>
    </slot>
  </div>
</template>
