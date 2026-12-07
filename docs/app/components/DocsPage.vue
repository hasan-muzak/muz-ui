<script setup lang="ts">
import meta from 'virtual:muz-docs-meta'

/** Shell of a documentation page: title, lead, content, and "On this page". */
const props = defineProps<{
  title: string
  description: string
  /** Tag name of the documented component; adds the import line and source path. */
  component?: string
  /** Link to the design guidance this component follows. */
  reference?: string
}>()

provide(TOC, reactive([]))
useHead({ title: `${props.title} · @badelellc/ui` })

const component = props.component ? meta[props.component] : undefined
</script>

<template>
  <div class="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_11rem]">
    <article
      class="min-w-0 text-body-md
        [&_p:not([data-docs-preview]_p)]:my-3 [&_p:not([data-docs-preview]_p)]:max-w-prose [&_p:not([data-docs-preview]_p)]:text-on-surface-variant
        [&_:not(pre)>code]:rounded-xs [&_:not(pre)>code]:bg-surface-container-high [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.8125em] [&_:not(pre)>code]:text-on-surface"
    >
      <header>
        <div class="flex flex-wrap items-start justify-between gap-3">
          <h1 class="text-headline-lg">
            {{ props.title }}
          </h1>
          <DocsPageActions class="mt-1" />
        </div>
        <p class="text-body-lg">
          {{ props.description }}
        </p>
        <div v-if="component || props.reference" class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-on-surface-variant">
          <span v-if="component" class="flex items-center gap-1.5"><MIcon name="package_2" /><code>import { {{ component.name }} } from '{{ component.from }}'</code></span>
          <span v-if="component" class="flex items-center gap-1.5"><MIcon name="draft" /><code>{{ component.file }}</code></span>
          <a v-if="props.reference" :href="props.reference" target="_blank" rel="noopener" class="flex items-center gap-1.5 rounded-xs text-primary outline-primary hover:underline focus-visible:outline-2">
            <MIcon name="open_in_new" />Material Web guidance
          </a>
        </div>
      </header>
      <slot />
    </article>
    <aside>
      <DocsToc />
    </aside>
  </div>
</template>
