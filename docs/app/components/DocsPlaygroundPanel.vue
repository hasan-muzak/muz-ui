<script setup lang="ts">
import type { EventMeta, PropMeta, SlotMeta } from '~~/shared/meta'
import type { LoggedEvent } from '~/utils/playground'

/**
 * The controls of the playground in three tabs: the props (filtered and grouped), the slots, and
 * a log of the events the component emits. Shown beside the stage and in the full-screen view.
 */
const props = defineProps<{
  fields: PropMeta[]
  values: Record<string, unknown>
  baseline: Record<string, unknown>
  slots: SlotMeta[]
  slotValues: Record<string, string>
  slotBaseline: Record<string, string>
  events: EventMeta[]
  log: LoggedEvent[]
  /** Error of the slot markup, shown above the tabs' content. */
  error?: string
}>()

const emit = defineEmits<{
  update: [name: string, value: unknown]
  reset: [name: string]
  updateSlot: [name: string, content: string]
  clearLog: []
}>()

type Tab = 'props' | 'slots' | 'events'
const tab = defineModel<Tab>('tab', { default: 'props' })

const filter = ref('')
const groups = computed(() => groupFields(props.fields, filter.value))
const changed = computed(() => props.fields.filter(prop => !sameValue(props.values[prop.name], props.baseline[prop.name])).length)

/** Events seen since the tab was last looked at. */
const seen = ref(0)
watch([
  tab,
  () => props.log.length,
], ([current, length]) => {
  if (current === 'events' || length < seen.value)
    seen.value = length
}, { immediate: true })
const unseen = computed(() => props.log.length - seen.value)

const TABS = computed(() => [
  { value: 'props' as const, label: 'Props', count: props.fields.length },
  { value: 'slots' as const, label: 'Slots', count: props.slots.length },
  { value: 'events' as const, label: 'Events', count: props.events.length },
])

/** Changed props, events not seen yet, or how many there are. */
function badgeOf(value: Tab): number | undefined {
  if (value === 'events' && unseen.value > 0)
    return unseen.value
  if (value === 'props' && changed.value > 0)
    return changed.value
  return TABS.value.find(item => item.value === value)?.count || undefined
}
</script>

<template>
  <div class="flex min-h-0 flex-col">
    <MTabs v-model="tab" size="sm" aria-label="Controls" class="shrink-0 px-1" :ui="{ list: 'border-b border-outline-variant' }">
      <MTab v-for="item in TABS" :key="item.value" :value="item.value" :label="item.label" :badge="badgeOf(item.value)" />
    </MTabs>

    <p v-if="props.error" role="alert" class="mx-2 mt-2 rounded-sm bg-error-container px-2 py-1.5 font-mono text-xs text-on-error-container">
      {{ props.error }}
    </p>

    <div class="flex min-h-0 grow flex-col overflow-y-auto overscroll-contain py-2">
      <template v-if="tab === 'props'">
        <div class="px-2 pb-1">
          <MTextField v-model="filter" size="xs" type="search" icon="search" placeholder="Filter props" aria-label="Filter props" clearable />
        </div>
        <p v-if="groups.length === 0" class="px-2 py-6 text-center text-xs text-on-surface-variant">
          {{ filter ? `No prop matches “${filter}”.` : 'This component has no props to edit.' }}
        </p>
        <section v-for="group in groups" :key="group.key" :aria-label="group.title" class="mt-1">
          <h3 class="sticky top-0 z-1 flex items-center gap-2 bg-surface-container-low px-4 py-1 text-[0.6875rem] font-medium tracking-wide text-on-surface-variant uppercase">
            {{ group.title }}
            <span class="tabular-nums">{{ group.fields.length }}</span>
          </h3>
          <DocsPropControls
            :fields="group.fields"
            :values="props.values"
            :baseline="props.baseline"
            @update="(name, value) => emit('update', name, value)"
            @reset="name => emit('reset', name)"
          />
        </section>
      </template>

      <DocsPlaygroundSlots
        v-else-if="tab === 'slots'"
        :slots="props.slots"
        :values="props.slotValues"
        :baseline="props.slotBaseline"
        @update="(name, content) => emit('updateSlot', name, content)"
      />

      <DocsPlaygroundEvents v-else :entries="props.log" :events="props.events" @clear="emit('clearLog')" />
    </div>
  </div>
</template>
