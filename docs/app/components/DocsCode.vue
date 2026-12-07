<script setup lang="ts">
/** A snippet from `docs/snippets`, with the name of the file it belongs in and its language. */
const props = defineProps<{
  /** Path under `docs/snippets`: `installation/nuxt.config.ts`. */
  file: string
  /** Shown above the code: where it goes in an app. */
  title?: string
}>()
const snippet = computed(() => getSnippet(props.file))
const LANGUAGE_NAMES: Record<string, string> = {
  ts: 'TypeScript',
  js: 'JavaScript',
  vue: 'Vue',
  css: 'CSS',
  sh: 'Terminal',
  json: 'JSON',
  html: 'HTML',
}
const icon = computed(() => snippet.value.lang === 'sh'
  ? 'terminal'
  : 'draft')
</script>

<template>
  <figure data-docs-ui class="my-5 overflow-clip rounded-xl border border-outline-variant bg-surface-container-low">
    <figcaption class="flex h-10 items-center gap-2 border-b border-outline-variant px-4 text-xs">
      <MIcon :name="icon" :size="16" class="text-on-surface-variant" />
      <span class="truncate font-mono text-on-surface">{{ props.title ?? props.file.split('/').pop() }}</span>
      <span class="ms-auto rounded-full bg-surface-container-high px-2 py-0.5 text-label-sm text-on-surface-variant">{{ LANGUAGE_NAMES[snippet.lang] ?? snippet.lang }}</span>
      <MCopyButton :value="snippet.code" size="xs" :aria-label="`Copy ${props.title ?? props.file}`" />
    </figcaption>
    <MCodeBlock :code="snippet.code" :lang="snippet.lang" :copyable="false" :ui="{ root: 'rounded-none bg-transparent' }" />
  </figure>
</template>
