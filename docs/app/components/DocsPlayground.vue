<script setup lang="ts">
import type { Control, PropMeta } from '~~/shared/meta'
import type { LoggedEvent, SharedState } from '~/utils/playground'
import { useClipboard } from '@vueuse/core'
import meta from 'virtual:muz-docs-meta'
import { camelize, h, toHandlerKey } from 'vue'
import DocsLive from './DocsLive.vue'

/**
 * Controls for every prop and slot of a component, generated from its TypeScript types, with a
 * live preview, a log of its events and the matching code. The stage can be narrowed to a
 * tablet or a phone and given a pattern behind it; the state can be shared as a link.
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

const fields: PropMeta[] = component.props
  .filter(prop => prop.name !== 'class' && !props.hide.includes(prop.name))
  .map(prop => ({ ...prop, control: props.controls[prop.name] ?? prop.control }))
  .filter(prop => prop.control.kind !== 'none')

/** Set by the page and not to be changed, such as a list of steps. */
const fixed = component.props.filter(prop => prop.name in props.initial && !fields.some(field => field.name === prop.name))

/** Where every control starts, and where Reset takes it back to. */
const baseline: Record<string, unknown> = {
  ...Object.fromEntries(fields.map(prop => [
    prop.name,
    parseDefault(prop.default),
  ])),
  ...props.initial,
}
const slotBaseline: Record<string, string> = Object.fromEntries(component.slots.map(slot => [slot.name, props.slots[slot.name] ?? '']))

const values = reactive<Record<string, unknown>>({ ...baseline })
const slotContent = reactive<Record<string, string>>({ ...slotBaseline })

const error = ref<string>()
const compare = ref(false)
const flip = ref(false)
/** The preview fills the window and the controls are a panel beside it (`DocsWorkbench`). */
const fullscreen = ref(false)
const panelTab = ref<'props' | 'slots' | 'events'>('props')
const codeOpen = ref(true)
const codeView = ref<'template' | 'sfc'>('template')

// ── Stage ────────────────────────────────────────────────────────────────────────────────
type Viewport = 'full' | 'tablet' | 'phone'
const viewport = ref<Viewport>('full')
const VIEWPORTS = [
  { value: 'full', icon: 'desktop_windows', label: 'Full width' },
  { value: 'tablet', icon: 'tablet_mac', label: 'Tablet width (768px)' },
  { value: 'phone', icon: 'smartphone', label: 'Phone width (390px)' },
] as const
const VIEWPORT_WIDTH: Record<Viewport, string> = {
  full: 'w-full',
  tablet: 'mx-auto w-full max-w-[48rem] overflow-clip rounded-lg border border-outline-variant shadow-elevation-1',
  phone: 'mx-auto w-full max-w-[24.375rem] overflow-clip rounded-xl border border-outline-variant shadow-elevation-1',
}

type Backdrop = 'plain' | 'checker' | 'dots'
const backdrop = ref<Backdrop>('plain')
const BACKDROPS = [
  { value: 'plain', icon: 'square', label: 'Plain background' },
  { value: 'checker', icon: 'grid_on', label: 'Checkerboard background' },
  { value: 'dots', icon: 'apps', label: 'Dotted background' },
] as const
// Drawn over the stage's own colour, so the pattern follows the theme and colour scheme.
const BACKDROP_CLASS: Record<Backdrop, string> = {
  plain: '',
  checker: '[&_[data-docs-preview]]:bg-[image:repeating-conic-gradient(var(--color-surface-container-high)_0_25%,transparent_0_50%)] [&_[data-docs-preview]]:bg-[length:1.25rem_1.25rem]',
  dots: '[&_[data-docs-preview]]:bg-[image:radial-gradient(var(--color-outline-variant)_1px,transparent_1.5px)] [&_[data-docs-preview]]:bg-[length:1rem_1rem]',
}

// ── Rendering ────────────────────────────────────────────────────────────────────────────
/**
 * What is passed to the component: unset fields dropped, digits turned into numbers where the prop takes both.
 * `class` is not in the metadata, as it is an attribute of every element, but a page can give one for the size.
 */
const resolved = computed(() => ({
  ...props.initial.class !== undefined && { class: props.initial.class },
  ...resolveProps([
    ...fixed,
    ...fields,
  ], values),
}))

// ── Events ───────────────────────────────────────────────────────────────────────────────
const log = ref<LoggedEvent[]>([])
let nextId = 0
/** Events are logged once the page is interactive, so the server and the client render alike. */
let listening = false
onMounted(() => {
  listening = true
})

function record(name: string, args: unknown[]): void {
  if (!listening)
    return
  log.value = [
    {
      id: nextId++,
      name,
      payload: describePayload(args),
      time: clockTime(new Date()),
    },
    ...log.value,
  ].slice(0, 100)
}

/** A listener for every declared event; two-way props (`v-model:open`) also write back, so the controls follow. */
const listeners = Object.fromEntries(component.events.map(event => [
  toHandlerKey(camelize(event.name)),
  (...args: unknown[]) => {
    if (event.name.startsWith('update:'))
      values[event.name.slice(7)] = args[0]
    record(event.name, args)
  },
]))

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
  const preview = h(library[props.component]!, {
    ...bound,
    ...listeners,
  }, slots)
  return props.wrap
    ? h(library[props.wrap]!, { class: 'w-72' }, () => preview)
    : preview
}

// ── Code ─────────────────────────────────────────────────────────────────────────────────
const code = computed(() => {
  const own = generateCode(component.name, component.props, resolved.value, slotContent)
  return props.wrap
    ? `<${props.wrap}>\n${own.replace(/^/gm, '  ')}\n</${props.wrap}>`
    : own
})
const sfc = computed(() => generateSfc({
  tag: component.name,
  from: component.from,
  props: component.props,
  events: component.events,
  values: resolved.value,
  slots: slotContent,
  wrap: props.wrap,
}))

// ── State ────────────────────────────────────────────────────────────────────────────────
function reset(): void {
  for (const prop of fields)
    values[prop.name] = baseline[prop.name]
  for (const slot of component!.slots)
    slotContent[slot.name] = slotBaseline[slot.name] ?? ''
  error.value = undefined
}

function setValue(name: string, value: unknown): void {
  values[name] = value
}
function resetValue(name: string): void {
  values[name] = baseline[name]
}
function setSlot(name: string, content: string): void {
  slotContent[name] = content
}

const changed = computed(() => fields.some(prop => !sameValue(values[prop.name], baseline[prop.name]))
  || component.slots.some(slot => slotContent[slot.name] !== slotBaseline[slot.name]))

/** What differs from the start, as a link carries it. A choice is carried by its label. */
function shareState(): SharedState {
  const changedProps: Record<string, unknown> = {}
  for (const prop of fields) {
    const value = values[prop.name]
    if (sameValue(value, baseline[prop.name]))
      continue
    if (prop.control.kind === 'choice') {
      const option = prop.control.options.find(item => sameValue(item.value, value))
      if (option)
        changedProps[prop.name] = { $choice: option.label }
    }
    else if (typeof value !== 'function') {
      changedProps[prop.name] = value === undefined
        ? null
        : value
    }
  }
  const changedSlots = Object.fromEntries(component!.slots
    .filter(slot => slotContent[slot.name] !== slotBaseline[slot.name])
    .map(slot => [slot.name, slotContent[slot.name] ?? '']))
  return {
    c: component!.name,
    ...Object.keys(changedProps).length && { p: changedProps },
    ...Object.keys(changedSlots).length && { s: changedSlots },
  }
}

function applyState(state: SharedState): void {
  if (state.c !== component!.name)
    return
  for (const [name, value] of Object.entries(state.p ?? {})) {
    const prop = fields.find(field => field.name === name)
    if (!prop)
      continue
    if (prop.control.kind === 'choice') {
      const label = (value as { $choice?: string } | null)?.$choice
      const option = prop.control.options.find(item => item.label === label)
      if (option)
        values[name] = option.value
    }
    else {
      values[name] = value === null
        ? undefined
        : value
    }
  }
  for (const [name, content] of Object.entries(state.s ?? {})) {
    if (name in slotContent && typeof content === 'string')
      slotContent[name] = content
  }
}

// A shared link is applied after hydration: a prerendered page has no query on the server.
const route = useRoute()
onMounted(() => {
  const state = decodeState(route.query.pg)
  if (state)
    applyState(state)
})

const { copy: copyText, copied: linkCopied } = useClipboard({ copiedDuring: 2000, legacy: true })
function copyLink(): void {
  const url = new URL(window.location.href)
  const state = shareState()
  if (state.p || state.s)
    url.searchParams.set('pg', encodeState(state))
  else
    url.searchParams.delete('pg')
  url.hash = 'playground'
  copyText(url.toString())
}
</script>

<template>
  <section id="playground" data-docs-ui class="my-6">
    <h2 class="sr-only">
      Playground
    </h2>
    <figure class="overflow-clip rounded-lg border border-outline-variant bg-surface">
      <div class="grid lg:h-[34rem] lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div class="flex min-h-0 min-w-0 flex-col">
          <div role="toolbar" aria-label="Stage" class="flex h-11 shrink-0 items-center gap-1 overflow-x-auto border-b border-outline-variant bg-surface-container-low px-2">
            <MSegmentedButton
              v-model="viewport"
              size="xs"
              required
              :checked-icon="false"
              aria-label="Width"
              class="shrink-0"
              :options="VIEWPORTS.map(item => ({ value: item.value, icon: item.icon, ariaLabel: item.label, ui: { segment: 'px-2' } }))"
            />
            <MSegmentedButton
              v-model="backdrop"
              size="xs"
              required
              :checked-icon="false"
              aria-label="Background"
              class="shrink-0"
              :options="BACKDROPS.map(item => ({ value: item.value, icon: item.icon, ariaLabel: item.label, ui: { segment: 'px-2' } }))"
            />
            <span class="grow" />
            <DocsViewToggles v-model:compare="compare" v-model:flip="flip" v-model:fullscreen="fullscreen" />
            <span class="mx-1 h-5 w-px shrink-0 bg-outline-variant" />
            <MButton
              size="sm"
              variant="text"
              color="secondary"
              :icon="linkCopied ? 'check' : 'link'"
              :aria-label="linkCopied ? 'Link copied' : 'Copy a link to this state'"
              :title="linkCopied ? 'Link copied' : 'Copy a link to this state'"
              @click="copyLink"
            />
            <MButton
              size="sm"
              variant="text"
              color="secondary"
              icon="restart_alt"
              :disabled="!changed"
              aria-label="Reset the playground"
              title="Reset the playground"
              @click="reset"
            />
          </div>

          <div class="flex min-h-64 grow flex-col overflow-auto" :class="viewport === 'full' ? '' : 'bg-surface-container p-4'">
            <div :class="VIEWPORT_WIDTH[viewport]" class="flex grow flex-col">
              <DocsPreview :compare="compare" :flip="flip" class="grow" :class="BACKDROP_CLASS[backdrop]">
                <!-- One instance at a time: in full screen the preview lives there. -->
                <Preview v-if="!fullscreen" />
                <MButton v-else variant="text" color="secondary" icon="open_in_full" @click="fullscreen = false">
                  Shown in full screen
                </MButton>
              </DocsPreview>
            </div>
          </div>
        </div>

        <DocsPlaygroundPanel
          v-model:tab="panelTab"
          class="max-h-[28rem] border-t border-outline-variant bg-surface-container-low lg:max-h-none lg:border-t-0 lg:border-l"
          :fields="fields"
          :values="values"
          :baseline="baseline"
          :slots="component.slots"
          :slot-values="slotContent"
          :slot-baseline="slotBaseline"
          :events="component.events"
          :log="log"
          :error="fullscreen ? undefined : error"
          @update="setValue"
          @reset="resetValue"
          @update-slot="setSlot"
          @clear-log="log = []"
        />
      </div>

      <DocsPlaygroundCode v-model:open="codeOpen" v-model:view="codeView" :template="code" :sfc="sfc" />
    </figure>

    <DocsWorkbench
      v-if="fullscreen"
      v-model:open="fullscreen"
      closable
      :title="component.name"
      :code="codeView === 'template' ? code : sfc"
      :code-lang="codeView === 'template' ? 'vue-html' : 'vue'"
      panel-title="Controls"
    >
      <template #toolbar>
        <DocsViewToggles v-model:compare="compare" v-model:flip="flip" />
        <MButton
          size="sm"
          variant="text"
          color="secondary"
          :icon="linkCopied ? 'check' : 'link'"
          :aria-label="linkCopied ? 'Link copied' : 'Copy a link to this state'"
          :title="linkCopied ? 'Link copied' : 'Copy a link to this state'"
          @click="copyLink"
        />
        <MButton size="sm" variant="text" color="secondary" icon="restart_alt" :disabled="!changed" aria-label="Reset the playground" title="Reset the playground" @click="reset" />
      </template>
      <DocsPreview :compare="compare" :flip="flip" class="min-h-full" :class="BACKDROP_CLASS[backdrop]">
        <Preview />
      </DocsPreview>
      <template #panel>
        <DocsPlaygroundPanel
          v-model:tab="panelTab"
          class="h-full"
          :fields="fields"
          :values="values"
          :baseline="baseline"
          :slots="component.slots"
          :slot-values="slotContent"
          :slot-baseline="slotBaseline"
          :events="component.events"
          :log="log"
          :error="error"
          @update="setValue"
          @reset="resetValue"
          @update-slot="setSlot"
          @clear-log="log = []"
        />
      </template>
    </DocsWorkbench>
  </section>
</template>
