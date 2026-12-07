<script setup lang="ts">
import type { SlotMeta } from '~~/shared/meta'

/** An editor of template markup for every slot, with what the slot is for. */
const props = withDefaults(defineProps<{
  slots: SlotMeta[]
  values: Record<string, string>
  /** Where each slot started; a slot that differs is marked and can be reset. */
  baseline?: Record<string, string>
}>(), {
  baseline: () => ({}),
})

const emit = defineEmits<{
  update: [name: string, content: string]
}>()

const modified = (name: string): boolean => (props.values[name] ?? '') !== (props.baseline[name] ?? '')

function rows(content: string | undefined): number {
  return Math.min(8, Math.max(2, (content ?? '').split('\n').length))
}
</script>

<template>
  <p v-if="props.slots.length === 0" class="px-2 py-6 text-center text-xs text-on-surface-variant">
    This component has no slots.
  </p>
  <div v-for="slot in props.slots" :key="slot.name" class="flex flex-col gap-1 rounded-sm px-2 py-1.5 hover:bg-surface-container">
    <div class="flex min-h-7 items-center gap-1.5">
      <span class="size-1.5 shrink-0 rounded-full" :class="modified(slot.name) ? 'bg-primary' : 'bg-transparent'" />
      <label :for="`slot-${slot.name}`" class="truncate font-mono text-xs text-on-surface">#{{ slot.name }}</label>
      <span class="grow" />
      <MButton
        v-if="props.values[slot.name]"
        size="xs"
        variant="text"
        color="secondary"
        icon="backspace"
        :aria-label="`Empty #${slot.name}`"
        :title="`Empty #${slot.name}`"
        @click="emit('update', slot.name, '')"
      />
      <MButton
        v-if="modified(slot.name)"
        size="xs"
        variant="text"
        color="secondary"
        icon="undo"
        :aria-label="`Reset #${slot.name}`"
        :title="`Reset #${slot.name}`"
        @click="emit('update', slot.name, props.baseline[slot.name] ?? '')"
      />
    </div>
    <p v-if="slot.description" class="ps-3 text-[0.6875rem] text-on-surface-variant">
      {{ slot.description }}
    </p>
    <div class="ps-3">
      <MTextarea
        :id="`slot-${slot.name}`"
        size="xs"
        :model-value="props.values[slot.name] ?? ''"
        :rows="rows(props.values[slot.name])"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        :placeholder="slot.name === 'default' ? 'Text or markup' : '<MIcon name=&quot;star&quot; />'"
        :ui="{ input: 'font-mono text-xs' }"
        @update:model-value="emit('update', slot.name, $event ?? '')"
      />
    </div>
  </div>
</template>
