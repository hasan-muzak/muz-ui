<script setup lang="ts">
/** A snippet from `docs/snippets`, with the name of the file it belongs in. */
const props = defineProps<{
  /** Path under `docs/snippets`: `installation/nuxt.config.ts`. */
  file: string
  /** Shown above the code: where it goes in an app. */
  title?: string
}>()
const snippet = computed(() => getSnippet(props.file))
</script>

<template>
  <MCodeBlock :code="snippet.code" :lang="snippet.lang" :filename="props.title" class="my-4" />
</template>
