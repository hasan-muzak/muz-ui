<script setup lang="ts">
import type { Control, Option } from '~~/shared/meta'
import meta from 'virtual:muz-docs-meta'
import { h } from 'vue'
import DocsLive from './DocsLive.vue'

/**
 * Controls for every prop and slot of a component, generated from its
 * TypeScript types, with a live preview and the matching code.
 */
const props = withDefaults(defineProps<{
  /** Tag name: `MButton`. */
  component: string
  /** Tag name of the component it has to be in: `MList` for an `MListItem`. */
  wrap?: string
  /** Starting prop values, over the component's defaults. */
  initial?: Record<string, unknown>
  /** Starting slot content (template markup), by slot name. */
  slots?: Record<string, string>
  /** Props to leave out of the controls. */
  hide?: string[]
  /** Replace the control inferred for a prop, e.g. a range for a number. */
  controls?: Record<string, Control>
}>(), {
  initial: () => ({}),
  slots: () => ({}),
  hide: () => [],
  controls: () => ({}),
})

const component = meta[props.component]
if (!component)
  throw new Error(`No metadata for "${props.component}".`)

useTocEntry({ id: 'playground', title: 'Playground', level: 2 })

const fields = component.props
  .filter(prop => prop.name !== 'class' && !props.hide.includes(prop.name))
  .map(prop => ({ ...prop, control: props.controls[prop.name] ?? prop.control }))
  .filter(prop => prop.control.kind !== 'none')

/** Set by the page and not to be changed, such as a list of steps. */
const fixed = component.props.filter(prop => prop.name in props.initial && !fields.some(field => field.name === prop.name))

const values = reactive<Record<string, unknown>>({
  ...Object.fromEntries(fields.map(prop => [
    prop.name,
    parseDefault(prop.default),
  ])),
  ...props.initial,
})
const slotContent = reactive<Record<string, string>>(
  Object.fromEntries(component.slots.map(slot => [slot.name, props.slots[slot.name] ?? ''])),
)

const error = ref<string>()
const compare = ref(false)
const flip = ref(false)

/**
 * What is passed to the component: unset fields dropped, digits turned into numbers where the prop takes both.
 * `class` is not in the metadata, as it is an attribute of every element, but a page can give one for the size.
 */
const resolved = computed(() => ({
  ...props.initial.class !== undefined && { class: props.initial.class },
  ...Object.fromEntries(
    [
      ...fixed,
      ...fields,
    ].flatMap((prop) => {
      const value = values[prop.name]
      // An unchecked boolean without a default means "not set", so it can inherit.
      if (value === undefined || value === '' || (value === false && prop.default === undefined && prop.control.kind === 'boolean'))
        return []
      const numeric = prop.control.kind === 'text' && prop.control.numeric && /^-?\d+(?:\.\d+)?$/.test(String(value))
      return [
        [
          prop.name,
          numeric
            ? Number(value)
            : value,
        ],
      ]
    }),
  ),
}))

/** Rendered with `h()` rather than from the code, so prop changes patch the same instance. */
function Preview() {
  const bound = resolved.value
  const slots = Object.fromEntries(
    Object.entries(slotContent)
      .filter(([, content]) => content.trim() !== '')
      .map(([name, content]) => [
        name,
        () => h(DocsLive, {
          template: content,
          onError: (message: string | undefined) => {
            error.value = message
          },
        }),
      ]),
  )
  // Two-way props (`v-model:open`) write back, so the controls follow the component.
  const listeners = Object.fromEntries(
    component!.events
      .filter(event => event.name.startsWith('update:'))
      .map(event => [
        `onUpdate:${event.name.slice(7)}`,
        (value: unknown) => {
          values[event.name.slice(7)] = value
        },
      ]),
  )
  const preview = h(library[props.component]!, {
    ...bound,
    ...listeners,
  }, slots)
  return props.wrap
    ? h(library[props.wrap]!, { class: 'w-72' }, () => preview)
    : preview
}

const code = computed(() => {
  const own = generateCode(component.name, component.props, resolved.value, slotContent)
  return props.wrap
    ? `<${props.wrap}>\n${own.replace(/^/gm, '  ')}\n</${props.wrap}>`
    : own
})

function choose(prop: typeof fields[number], event: Event): void {
  if (prop.control.kind === 'choice')
    values[prop.name] = prop.control.options[Number((event.target as HTMLSelectElement).value)]?.value
}

function reset(): void {
  for (const prop of fields)
    values[prop.name] = props.initial[prop.name] ?? parseDefault(prop.default)
  for (const slot of component!.slots)
    slotContent[slot.name] = props.slots[slot.name] ?? ''
  error.value = undefined
}

const field = 'h-7 w-full min-w-0 rounded-sm border border-outline-variant bg-surface px-2 font-mono text-xs text-on-surface outline-primary focus-visible:outline-2'
</script>

<template>
  <section id="playground" class="my-6">
    <h2 class="sr-only">
      Playground
    </h2>
    <figure class="overflow-clip rounded-lg border border-outline-variant bg-surface">
      <div class="grid lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div class="flex min-w-0 flex-col">
          <DocsPreview pinned :compare="compare" :flip="flip" class="grow">
            <Preview />
          </DocsPreview>
          <p v-if="error" role="alert" class="border-t border-outline-variant bg-error-container px-4 py-2 font-mono text-xs text-on-error-container">
            {{ error }}
          </p>
        </div>

        <form class="flex flex-col gap-3 border-t border-outline-variant bg-surface-container-low p-3 text-xs lg:border-t-0 lg:border-l" @submit.prevent>
          <div class="flex items-center gap-1">
            <span class="mr-auto text-label-lg">Props</span>
            <DocsViewToggles v-model:compare="compare" v-model:flip="flip" />
            <MButton size="sm" variant="text" color="secondary" icon="restart_alt" aria-label="Reset the playground" title="Reset the playground" @click="reset" />
          </div>

          <template v-for="prop in fields" :key="prop.name">
            <MCheckbox
              v-if="prop.control.kind === 'boolean'"
              v-model="values[prop.name] as boolean | undefined"
              size="sm"
              control-position="end"
              :label="prop.name"
              :ui="{ label: 'font-mono text-on-surface-variant' }"
            />

            <div v-else-if="prop.control.kind === 'select' && prop.control.options.length <= 3 && prop.default" class="flex items-center justify-between gap-2">
              <span class="font-mono text-on-surface-variant">{{ prop.name }}</span>
              <DocsSegmented v-model="values[prop.name] as Option" :options="prop.control.options" :label="prop.name" />
            </div>

            <label v-else class="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-2">
              <span class="truncate font-mono text-on-surface-variant">{{ prop.name }}</span>

              <select v-if="prop.control.kind === 'select'" v-model="values[prop.name]" :class="field">
                <option v-if="!prop.default" :value="undefined">
                  (default)
                </option>
                <option v-for="option in prop.control.options" :key="String(option)" :value="option">
                  {{ option }}
                </option>
              </select>

              <select v-else-if="prop.control.kind === 'choice'" :value="prop.control.options.findIndex(option => JSON.stringify(option.value) === JSON.stringify(values[prop.name]))" :class="field" @change="choose(prop, $event)">
                <option v-for="(option, index) in prop.control.options" :key="option.label" :value="index">
                  {{ option.label }}
                </option>
              </select>

              <MSlider
                v-else-if="prop.control.kind === 'number' && prop.control.max !== undefined"
                v-model="values[prop.name] as number | undefined"
                size="sm"
                value-label="never"
                :aria-label="prop.name"
                :min="prop.control.min"
                :max="prop.control.max"
                :step="prop.control.step"
              >
                <template #trailing>
                  <span class="w-7 text-right font-mono tabular-nums">{{ values[prop.name] ?? '–' }}</span>
                </template>
              </MSlider>

              <input v-else-if="prop.control.kind === 'number'" v-model.number="values[prop.name]" type="number" :class="field">
              <input v-else v-model="values[prop.name]" type="text" :class="field" spellcheck="false">
            </label>
          </template>

          <template v-if="component.slots.length">
            <span class="mt-1 text-label-lg">Slots</span>
            <label v-for="slot in component.slots" :key="slot.name" class="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-2">
              <span class="truncate font-mono text-on-surface-variant">#{{ slot.name }}</span>
              <input
                v-model="slotContent[slot.name]"
                type="text"
                :class="field"
                spellcheck="false"
                :placeholder="slot.name === 'default' ? 'Text or markup' : '<MIcon name=&quot;star&quot; />'"
              >
            </label>
          </template>
        </form>
      </div>

      <MCodeBlock :code="code" lang="vue-html" :ui="{ root: 'rounded-none border-0 border-t border-outline-variant bg-surface-container-low' }" />
    </figure>
  </section>
</template>
