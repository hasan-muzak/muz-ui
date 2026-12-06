<script setup lang="ts">
import type { Option, PropMeta, SlotMeta } from '~~/shared/meta'

/**
 * One control per prop, chosen by its type: a union of names is a select, or segmented buttons
 * when it has three names or fewer and a default; a boolean a switch; a number a slider when it
 * has a range, else a number field; anything else a text field. The playground and the landing
 * studio both render their props with it.
 */
const props = withDefaults(defineProps<{
  /** The props to edit, with the control each gets. */
  fields: PropMeta[]
  /** Current values by prop name. Changes are emitted, not written. */
  values: Record<string, unknown>
  /** Props whose unset value is taken from around them (the frame's look): their empty choice reads "inherit". */
  inherit?: string[]
  /** Slots to fill with template markup, after the props. */
  slots?: SlotMeta[]
  slotValues?: Record<string, string>
}>(), {
  inherit: () => [],
  slots: () => [],
  slotValues: () => ({}),
})

const emit = defineEmits<{
  update: [name: string, value: unknown]
  updateSlot: [name: string, content: string]
}>()

function set(name: string, value: unknown): void {
  emit('update', name, value)
}

function choose(prop: PropMeta, event: Event): void {
  if (prop.control.kind === 'choice')
    set(prop.name, prop.control.options[Number((event.target as HTMLSelectElement).value)]?.value)
}

/** The select's value for a choice: index of the option equal to the current value. */
function choiceIndex(prop: PropMeta): number {
  if (prop.control.kind !== 'choice')
    return -1
  const current = JSON.stringify(props.values[prop.name])
  return prop.control.options.findIndex(option => JSON.stringify(option.value) === current)
}

/** A select's options are strings, numbers and booleans; the DOM gives strings back. */
function pick(prop: PropMeta, event: Event): void {
  const raw = (event.target as HTMLSelectElement).value
  if (prop.control.kind !== 'select')
    return
  set(prop.name, raw === ''
    ? undefined
    : prop.control.options.find(option => String(option) === raw))
}

const bool = (name: string): boolean | undefined => props.values[name] as boolean | undefined
const num = (name: string): number | undefined => props.values[name] as number | undefined

function unsetLabel(prop: PropMeta): string {
  return props.inherit.includes(prop.name)
    ? 'inherit'
    : '(default)'
}

const field = 'h-7 w-full min-w-0 rounded-sm border border-outline-variant bg-surface px-2 font-mono text-xs text-on-surface outline-primary focus-visible:outline-2'
</script>

<template>
  <template v-for="prop in props.fields" :key="prop.name">
    <MSwitch
      v-if="prop.control.kind === 'boolean'"
      :model-value="bool(prop.name)"
      size="sm"
      control-position="end"
      :label="prop.name"
      :title="prop.description || undefined"
      :ui="{ root: 'justify-between', label: 'font-mono text-xs text-on-surface-variant' }"
      @update:model-value="set(prop.name, $event)"
    />

    <div v-else-if="prop.control.kind === 'select' && prop.control.options.length <= 3 && prop.default" class="flex items-center justify-between gap-2" :title="prop.description || undefined">
      <span class="font-mono text-on-surface-variant">{{ prop.name }}</span>
      <DocsSegmented :model-value="props.values[prop.name] as Option" :options="prop.control.options" :label="prop.name" @update:model-value="set(prop.name, $event)" />
    </div>

    <label v-else class="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-2" :title="prop.description || undefined">
      <span class="truncate font-mono text-on-surface-variant">{{ prop.name }}</span>

      <select v-if="prop.control.kind === 'select'" :value="props.values[prop.name] === undefined ? '' : String(props.values[prop.name])" :class="field" @change="pick(prop, $event)">
        <!-- Also when the default is not one of the names ("'lg', 'sm' for `minimal`"). -->
        <option v-if="!prop.default || props.values[prop.name] === undefined" value="">
          {{ unsetLabel(prop) }}
        </option>
        <option v-for="option in prop.control.options" :key="String(option)" :value="String(option)">
          {{ option }}
        </option>
      </select>

      <select v-else-if="prop.control.kind === 'choice'" :value="choiceIndex(prop)" :class="field" @change="choose(prop, $event)">
        <option v-for="(option, index) in prop.control.options" :key="option.label" :value="index">
          {{ option.label }}
        </option>
      </select>

      <MSlider
        v-else-if="prop.control.kind === 'number' && prop.control.max !== undefined"
        :model-value="num(prop.name)"
        size="sm"
        value-label="never"
        :aria-label="prop.name"
        :min="prop.control.min"
        :max="prop.control.max"
        :step="prop.control.step"
        @update:model-value="set(prop.name, $event)"
      >
        <template #trailing>
          <span class="w-7 text-right font-mono tabular-nums">{{ props.values[prop.name] ?? '–' }}</span>
        </template>
      </MSlider>

      <input
        v-else-if="prop.control.kind === 'number'"
        :value="props.values[prop.name] ?? ''"
        type="number"
        :min="prop.control.min"
        :step="prop.control.step"
        :class="field"
        @input="set(prop.name, ($event.target as HTMLInputElement).value === '' ? undefined : Number(($event.target as HTMLInputElement).value))"
      >
      <input
        v-else
        :value="props.values[prop.name] ?? ''"
        type="text"
        :class="field"
        spellcheck="false"
        @input="set(prop.name, ($event.target as HTMLInputElement).value)"
      >
    </label>
  </template>

  <template v-if="props.slots.length">
    <span class="mt-1 text-label-lg">Slots</span>
    <label v-for="slot in props.slots" :key="slot.name" class="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-2">
      <span class="truncate font-mono text-on-surface-variant">#{{ slot.name }}</span>
      <input
        :value="props.slotValues[slot.name] ?? ''"
        type="text"
        :class="field"
        spellcheck="false"
        :placeholder="slot.name === 'default' ? 'Text or markup' : '<MIcon name=&quot;star&quot; />'"
        @input="emit('updateSlot', slot.name, ($event.target as HTMLInputElement).value)"
      >
    </label>
  </template>
</template>
