<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

/**
 * A live example with its source. Template-only demos are editable: typing in
 * the code re-renders the preview. Demos with a script show their full source.
 */
const props = defineProps<{
  /** File under `app/demos`, without extension: `button/Variants`. */
  name: string
}>()

const demo = getDemo(props.name)
const code = ref(demo.template)
const edited = computed(() => code.value !== demo.template)
const error = ref<string>()

const compare = ref(false)
const flip = ref(false)
const showCode = ref(true)

function reset(): void {
  code.value = demo.template
  error.value = undefined
}

const { copy, copied } = useClipboard({ copiedDuring: 1500 })
</script>

<template>
  <figure class="my-4 overflow-hidden rounded-lg border border-outline-variant bg-surface">
    <DocsPreview :compare="compare" :flip="flip">
      <DocsLive v-if="edited" :template="code" @error="error = $event" />
      <component :is="demo.component" v-else />
    </DocsPreview>

    <div class="flex items-center gap-1 border-t border-outline-variant bg-surface-container-low px-2 py-1">
      <span class="mr-auto truncate px-2 text-label-sm text-on-surface-variant">
        {{ demo.editable ? (edited ? 'Edited: the preview renders your code' : 'Edit the code to change the preview') : 'Read-only: this demo has a script' }}
      </span>
      <MButton v-if="edited" size="sm" variant="text" color="secondary" icon="restart_alt" @click="reset">
        Reset
      </MButton>
      <DocsViewToggles v-model:compare="compare" v-model:flip="flip" />
      <MButton
        size="sm"
        variant="text"
        color="secondary"
        :icon="copied ? 'check' : 'content_copy'"
        :aria-label="copied ? 'Copied' : 'Copy the code'"
        title="Copy the code"
        @click="copy(demo.editable ? code : demo.source)"
      />
      <MButton
        size="sm"
        color="secondary"
        icon="code"
        :variant="showCode ? 'tonal' : 'text'"
        :aria-pressed="showCode"
        aria-label="Show the code"
        title="Show the code"
        @click="showCode = !showCode"
      />
    </div>

    <p v-if="error" role="alert" class="border-t border-outline-variant bg-error-container px-4 py-2 font-mono text-xs text-on-error-container">
      {{ error }}
    </p>

    <div v-show="showCode" class="border-t border-outline-variant">
      <DocsEditor v-if="demo.editable" v-model="code" :label="`Source of the ${props.name} demo`" />
      <MCodeBlock v-else :code="demo.source" lang="vue" :copyable="false" :ui="{ root: 'rounded-none border-0 bg-surface-container-low' }" />
    </div>
  </figure>
</template>
