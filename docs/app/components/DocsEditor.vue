<script setup lang="ts">
import { highlight } from '@badelellc/ui/code'

/**
 * A code editor made of a transparent textarea over highlighted code.
 * Both layers share one grid cell and the same text metrics, so they line up.
 */
const props = withDefaults(defineProps<{ lang?: string, label?: string }>(), {
  lang: 'vue-html',
  label: 'Demo source',
})
const model = defineModel<string>({ required: true })

const html = computed(() => {
  // A trailing newline has no height in <pre>; pad it so the caret line shows.
  const code = model.value === '' || model.value.endsWith('\n')
    ? `${model.value} `
    : model.value
  return highlight(code, props.lang).replace(' tabindex="0"', '')
})
</script>

<template>
  <div class="overflow-x-auto bg-surface-container-low font-mono text-xs leading-relaxed -outline-offset-2 outline-primary has-focus-visible:outline-2">
    <div class="grid w-max min-w-full">
      <!-- eslint-disable-next-line vue/no-v-html -- output of the highlighter, which escapes the source -->
      <div aria-hidden="true" class="pointer-events-none [grid-area:1/1] [&_pre]:p-4" v-html="html" />
      <textarea
        v-model="model"
        rows="1"
        :aria-label="props.label"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        class="resize-none overflow-hidden bg-transparent p-4 whitespace-pre text-transparent caret-on-surface outline-none [grid-area:1/1] selection:bg-primary/25"
      />
    </div>
  </div>
</template>
