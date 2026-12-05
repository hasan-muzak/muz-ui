<script setup lang="ts">
import meta from 'virtual:muz-docs-meta'

/** Props, slots, events and `ui` parts of a component, read from its source. */
const props = defineProps<{
  component: string
  /** A further component on the same page: titled and linked by its own name. */
  secondary?: boolean
}>()

const component = meta[props.component]
if (!component)
  throw new Error(`No metadata for "${props.component}".`)

const id = props.secondary
  ? `api-${props.component.toLowerCase()}`
  : 'api'
const title = props.secondary
  ? `${props.component} API`
  : 'API'
useTocEntry({ id, title, level: 2 })

const table = 'w-full border-collapse text-left text-xs'
const th = 'border-b border-outline-variant px-3 py-2 text-label-md text-on-surface-variant'
const td = 'border-b border-outline-variant px-3 py-2 align-top'
</script>

<template>
  <section :id="id" class="mt-12">
    <h2 class="mb-2 text-title-lg">
      {{ title }}
    </h2>
    <p>
      Generated from <code>{{ component.file }}</code>. Native attributes and listeners (<code>class</code>, <code>@click</code>, <code>aria-*</code>) pass through to the root element.
    </p>

    <template v-if="component.props.length">
      <h3 class="mt-6 mb-2 text-title-md">
        Props
      </h3>
      <div class="overflow-x-auto rounded-lg border border-outline-variant bg-surface">
        <table :class="table">
          <thead>
            <tr>
              <th :class="th">
                Name
              </th>
              <th :class="th">
                Type
              </th>
              <th :class="th">
                Default
              </th>
              <th :class="th">
                Description
              </th>
            </tr>
          </thead>
          <tbody class="[&>tr:last-child>td]:border-b-0">
            <tr v-for="prop in component.props" :key="prop.name">
              <td :class="td" class="font-mono whitespace-nowrap text-primary">
                {{ prop.name }}<span v-if="prop.required" class="text-error" title="Required">*</span>
              </td>
              <td :class="td" class="font-mono text-tertiary">
                {{ prop.type }}
              </td>
              <td :class="td" class="font-mono whitespace-nowrap">
                {{ prop.default ?? '–' }}
              </td>
              <td :class="td" class="min-w-48 text-on-surface-variant">
                <DocsInline :text="prop.description || '–'" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <template v-if="component.slots.length">
      <h3 class="mt-6 mb-2 text-title-md">
        Slots
      </h3>
      <div class="overflow-x-auto rounded-lg border border-outline-variant bg-surface">
        <table :class="table">
          <thead>
            <tr>
              <th :class="th">
                Name
              </th>
              <th :class="th">
                Description
              </th>
            </tr>
          </thead>
          <tbody class="[&>tr:last-child>td]:border-b-0">
            <tr v-for="slot in component.slots" :key="slot.name">
              <td :class="td" class="font-mono whitespace-nowrap text-primary">
                #{{ slot.name }}
              </td>
              <td :class="td" class="w-full text-on-surface-variant">
                <DocsInline :text="slot.description || '–'" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <template v-if="component.events.length">
      <h3 class="mt-6 mb-2 text-title-md">
        Events
      </h3>
      <div class="overflow-x-auto rounded-lg border border-outline-variant bg-surface">
        <table :class="table">
          <thead>
            <tr>
              <th :class="th">
                Name
              </th>
              <th :class="th">
                Payload
              </th>
              <th :class="th">
                Description
              </th>
            </tr>
          </thead>
          <tbody class="[&>tr:last-child>td]:border-b-0">
            <tr v-for="event in component.events" :key="event.name">
              <td :class="td" class="font-mono whitespace-nowrap text-primary">
                @{{ event.name }}
              </td>
              <td :class="td" class="font-mono whitespace-nowrap text-tertiary">
                {{ event.type }}
              </td>
              <td :class="td" class="w-full text-on-surface-variant">
                <DocsInline :text="event.description || '–'" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <template v-if="component.parts.length">
      <h3 class="mt-6 mb-2 text-title-md">
        Parts
      </h3>
      <p>
        Each part accepts extra classes through <code>ui</code>. They are merged over the theme's classes, so a conflicting class wins.
      </p>
      <div class="flex flex-wrap gap-2">
        <code v-for="part in component.parts" :key="part">{{ part }}</code>
      </div>
    </template>

    <h3 class="mt-6 mb-2 text-title-md">
      Default props
    </h3>
    <p>
      Set defaults for every <code>{{ component.name }}</code> in the app config or on a provider: <code>defaults: { {{ component.name }}: { … } }</code>.
    </p>
  </section>
</template>
