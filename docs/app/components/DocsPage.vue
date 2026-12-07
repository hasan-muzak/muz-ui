<script setup lang="ts">
import meta from 'virtual:muz-docs-meta'

/**
 * Shell of a documentation page: where it is, its title and lead, links to its source and to
 * the Markdown, the content, the pages before and after, and the contents beside it.
 */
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
useSeoMeta({ description: props.description })

const route = useRoute()
const component = props.component
  ? meta[props.component]
  : undefined
const importLine = component && `import { ${component.name} } from '${component.from}'`
const pageFile = computed(() => pageSourceFile(route.path))
const markdown = computed(() => `${route.path.replace(/\/$/, '') || '/index'}.md`)

const chip = 'inline-flex h-7 items-center gap-1.5 rounded-full border border-outline-variant px-3 text-label-md text-on-surface outline-primary hover:bg-row-hover focus-visible:outline-2'
</script>

<template>
  <div class="mx-auto grid w-full max-w-[82rem] gap-12 px-6 pt-8 pb-16 sm:px-10 xl:grid-cols-[minmax(0,1fr)_14rem]">
    <article
      class="mx-auto w-full max-w-[52rem] min-w-0 text-body-md
        [&_p:not([data-docs-ui]_p)]:my-3 [&_p:not([data-docs-ui]_p)]:leading-7 [&_p:not([data-docs-ui]_p)]:text-on-surface-variant
        [&_li:not([data-docs-ui]_li)]:leading-7 [&_li:not([data-docs-ui]_li)]:text-on-surface-variant
        [&_:not(pre)>code]:rounded-xs [&_:not(pre)>code]:border [&_:not(pre)>code]:border-outline-variant [&_:not(pre)>code]:bg-surface-container-low [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-px [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.8125em] [&_:not(pre)>code]:text-on-surface"
    >
      <header class="flex flex-col gap-3">
        <DocsBreadcrumb />
        <div class="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <h1 class="text-display-sm font-semibold tracking-tight">
            {{ props.title }}
          </h1>
          <DocsPageActions class="mt-2" />
        </div>
        <p class="max-w-[46rem] text-body-lg leading-8 text-on-surface-variant">
          {{ props.description }}
        </p>

        <ul aria-label="About this page" class="mt-1 flex flex-wrap gap-2">
          <li>
            <a :href="markdown" target="_blank" :class="chip"><MIcon name="markdown" :size="16" />View as Markdown</a>
          </li>
          <li v-if="component">
            <a :href="repositoryUrl(`packages/ui/src/runtime/${component.file}`)" target="_blank" rel="noopener" :class="chip"><MIcon name="code" :size="16" />Source</a>
          </li>
          <li v-if="props.reference">
            <a :href="props.reference" target="_blank" rel="noopener" :class="chip"><MIcon name="design_services" :size="16" />Material guidance</a>
          </li>
          <li>
            <a :href="issueUrl(props.title)" target="_blank" rel="noopener" :class="chip"><MIcon name="bug_report" :size="16" />Report a bug</a>
          </li>
          <li v-if="pageFile">
            <a :href="repositoryUrl(pageFile, 'edit')" target="_blank" rel="noopener" :class="chip"><MIcon name="edit" :size="16" />Edit this page</a>
          </li>
        </ul>

        <MCodeBlock v-if="importLine" :code="importLine" lang="ts" class="mt-2" />
      </header>

      <slot />

      <footer class="mt-16 flex flex-col gap-8 border-t border-outline-variant pt-8">
        <div class="flex flex-wrap items-center justify-between gap-3 text-xs text-on-surface-variant">
          <a v-if="pageFile" :href="repositoryUrl(pageFile, 'edit')" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-xs outline-primary hover:text-primary focus-visible:outline-2">
            <MIcon name="edit" :size="16" />Edit this page on GitHub
          </a>
          <a :href="issueUrl(props.title)" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-xs outline-primary hover:text-primary focus-visible:outline-2">
            <MIcon name="feedback" :size="16" />Something wrong or missing? Open an issue
          </a>
        </div>
        <DocsPager />
      </footer>
    </article>
    <aside class="hidden xl:block">
      <DocsToc />
    </aside>
  </div>
</template>
