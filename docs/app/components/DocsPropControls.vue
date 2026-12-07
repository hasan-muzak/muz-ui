<script setup lang="ts">
import type { Option, PropMeta } from '~~/shared/meta'

/**
 * One row per prop: its name, a dot when it differs from where the playground started, its type
 * and default, the JSDoc in a tooltip, a reset, and a control chosen by its type. A union of names
 * is a select, or segmented buttons when it has three names or fewer and a default; a boolean a
 * switch; a number a slider when it has a range, else a number field; anything else a text field.
 */
const props = withDefaults(defineProps<{
  /** The props to edit, with the control each gets. */
  fields: PropMeta[]
  /** Current values by prop name. Changes are emitted, not written. */
  values: Record<string, unknown>
  /** Where each prop started; a prop that differs is marked and can be reset. */
  baseline?: Record<string, unknown>
  /** Props whose unset value is taken from around them (the frame's look): their empty choice reads "inherit". */
  inherit?: string[]
}>(), {
  baseline: () => ({}),
  inherit: () => [],
})

const emit = defineEmits<{
  update: [name: string, value: unknown]
  reset: [name: string]
}>()

function set(name: string, value: unknown): void {
  emit('update', name, value)
}

function choose(prop: PropMeta, index: unknown): void {
  if (prop.control.kind === 'choice')
    set(prop.name, prop.control.options[Number(index)]?.value)
}

/** The select's value for a choice: index of the option equal to the current value. */
function choiceIndex(prop: PropMeta): number {
  if (prop.control.kind !== 'choice')
    return -1
  const current = JSON.stringify(props.values[prop.name])
  return prop.control.options.findIndex(option => JSON.stringify(option.value) === current)
}

/** Stands for "not set" in a select, whose values cannot be `undefined`. */
const UNSET = '\u0000unset'

/** The names of a union, and "(default)" or "inherit" first when the prop can be left unset. */
function selectOptions(prop: PropMeta): Array<{ value: string | number | boolean, label: string }> {
  if (prop.control.kind !== 'select')
    return []
  const options = prop.control.options.map(option => ({
    value: option,
    label: String(option),
  }))
  return !prop.default || props.values[prop.name] === undefined
    ? [
        {
          value: UNSET,
          label: unsetLabel(prop),
        },
        ...options,
      ]
    : options
}

function selectValue(prop: PropMeta): string | number | boolean {
  const value = props.values[prop.name]
  return value === undefined
    ? UNSET
    : value as string | number | boolean
}

function pick(prop: PropMeta, value: unknown): void {
  set(prop.name, value === UNSET
    ? undefined
    : value)
}

const bool = (name: string): boolean | undefined => props.values[name] as boolean | undefined
const num = (name: string): number | undefined => props.values[name] as number | undefined

function unsetLabel(prop: PropMeta): string {
  return props.inherit.includes(prop.name)
    ? 'inherit'
    : '(default)'
}

const modified = (prop: PropMeta): boolean => !sameValue(props.values[prop.name], props.baseline[prop.name])

/** Segmented buttons instead of a select: few names, and one of them is the default. */
const segmented = (prop: PropMeta): boolean => prop.control.kind === 'select' && prop.control.options.length <= 3 && !!prop.default

/** The control sits on the name's line rather than under it. */
const inline = (prop: PropMeta): boolean => prop.control.kind === 'boolean' || segmented(prop)
</script>

<template>
  <div
    v-for="prop in props.fields"
    :key="prop.name"
    class="group/prop flex flex-col gap-1 rounded-sm px-2 py-1.5 hover:bg-surface-container"
    :data-modified="modified(prop) || undefined"
  >
    <div class="flex min-h-7 items-center gap-1.5">
      <span
        class="size-1.5 shrink-0 rounded-full"
        :class="modified(prop) ? 'bg-primary' : 'bg-transparent'"
        :title="modified(prop) ? 'Changed' : undefined"
      />
      <span :id="`prop-${prop.name}`" class="truncate font-mono text-xs text-on-surface">{{ prop.name }}</span>
      <span v-if="prop.required" class="text-xs text-error" title="Required">*</span>
      <MTooltip v-if="prop.description" :text="prop.description" side="left" variant="surface">
        <button type="button" class="flex shrink-0 rounded-full text-on-surface-variant outline-primary hover:text-on-surface focus-visible:outline-2" :aria-label="`About ${prop.name}`">
          <MIcon name="info" :size="14" />
        </button>
      </MTooltip>
      <span class="grow" />
      <MButton
        v-if="modified(prop)"
        size="xs"
        variant="text"
        color="secondary"
        icon="undo"
        :aria-label="`Reset ${prop.name}`"
        :title="`Reset ${prop.name}`"
        @click="emit('reset', prop.name)"
      />
      <MSwitch
        v-if="prop.control.kind === 'boolean'"
        :model-value="bool(prop.name)"
        size="sm"
        :label="prop.name"
        :ui="{ label: 'sr-only' }"
        @update:model-value="set(prop.name, $event)"
      />
      <DocsSegmented
        v-else-if="segmented(prop)"
        :model-value="props.values[prop.name] as Option"
        :options="prop.control.kind === 'select' ? prop.control.options : []"
        :label="prop.name"
        @update:model-value="set(prop.name, $event)"
      />
    </div>

    <div class="truncate ps-3 font-mono text-[0.6875rem] text-on-surface-variant" :title="prop.type">
      {{ prop.type }}<template v-if="prop.default !== undefined">
        <span class="text-outline"> = </span>{{ prop.default }}
      </template>
    </div>

    <div v-if="!inline(prop)" class="ps-3">
      <MSelect
        v-if="prop.control.kind === 'select'"
        size="xs"
        :aria-label="prop.name"
        :options="selectOptions(prop)"
        :model-value="selectValue(prop)"
        :ui="{ input: 'font-mono text-xs' }"
        @update:model-value="pick(prop, $event)"
      />

      <MSelect
        v-else-if="prop.control.kind === 'choice'"
        size="xs"
        :aria-label="prop.name"
        :options="prop.control.options.map((option, index) => ({ value: index, label: option.label }))"
        :model-value="choiceIndex(prop)"
        :ui="{ input: 'font-mono text-xs' }"
        @update:model-value="choose(prop, $event)"
      />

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
          <span class="w-8 text-right font-mono text-xs tabular-nums">{{ props.values[prop.name] ?? '–' }}</span>
        </template>
      </MSlider>

      <MNumberField
        v-else-if="prop.control.kind === 'number'"
        size="xs"
        :aria-label="prop.name"
        :model-value="num(prop.name) ?? null"
        :min="prop.control.min"
        :step="prop.control.step"
        placeholder="(not set)"
        @update:model-value="set(prop.name, $event ?? undefined)"
      />
      <MTextField
        v-else
        size="xs"
        :aria-label="prop.name"
        :model-value="String(props.values[prop.name] ?? '')"
        spellcheck="false"
        placeholder="(not set)"
        :ui="{ input: 'font-mono text-xs' }"
        @update:model-value="set(prop.name, $event)"
      />
    </div>
  </div>
</template>
