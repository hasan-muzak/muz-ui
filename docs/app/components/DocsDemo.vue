<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

/**
 * A live example with its source. Template-only demos are editable: typing in the code
 * re-renders the preview. Demos with a script show their full source. Long code starts folded.
 */
const props = defineProps<{
  /** File under `app/demos`, without extension: `button/Variants`. */
  name: string
}>()

const demo = getDemo(props.name)
const code = ref(demo.template)
const edited = computed(() => code.value !== demo.template)
const error = ref<string>()
const shown = computed(() => demo.editable
  ? code.value
  : demo.source)

const compare = ref(false)
const flip = ref(false)
const fullscreen = ref(false)

/** Code longer than this many lines starts folded. */
const FOLDED_LINES = 12
const foldable = computed(() => shown.value.split('\n').length > FOLDED_LINES)
const expanded = ref(false)
const folded = computed(() => foldable.value && !expanded.value)

function reset(): void {
  code.value = demo.template
  error.value = undefined
}

const { copy, copied } = useClipboard({ copiedDuring: 1500 })

const tool = 'size-8'
</script>

<template>
  <figure data-docs-ui class="my-6">
    <div class="overflow-clip rounded-xl border border-outline-variant">
      <DocsPreview :compare="compare" :flip="flip">
        <MButton v-if="fullscreen" variant="text" color="secondary" icon="open_in_full" @click="fullscreen = false">
          Shown in full screen
        </MButton>
        <DocsLive v-else-if="edited" :template="code" @error="error = $event" />
        <component :is="demo.component" v-else />
      </DocsPreview>
      <p v-if="error" role="alert" class="border-t border-outline-variant bg-error-container px-4 py-2 font-mono text-xs text-on-error-container">
        {{ error }}
      </p>
    </div>

    <div role="toolbar" :aria-label="`Example ${props.name}`" class="flex flex-wrap items-center gap-1 py-1.5">
      <span v-if="edited" class="me-1 inline-flex items-center gap-1 rounded-full bg-tertiary-container px-2 py-0.5 text-label-sm text-on-tertiary-container">
        <MIcon name="edit" :size="14" />Edited
      </span>
      <MButton v-if="edited" size="xs" variant="text" color="secondary" icon="restart_alt" @click="reset">
        Reset
      </MButton>
      <span v-if="!edited" class="truncate text-label-sm text-on-surface-variant">
        {{ demo.editable ? 'Edit the code to change the preview' : 'This example has a script' }}
      </span>
      <span class="me-auto" />
      <MTooltip text="Material and Normal side by side">
        <MButton size="xs" color="secondary" icon="compare" :class="tool" :variant="compare ? 'tonal' : 'text'" :aria-pressed="compare" aria-label="Compare themes" @click="compare = !compare" />
      </MTooltip>
      <MTooltip text="Opposite colour scheme">
        <MButton size="xs" color="secondary" icon="contrast" :class="tool" :variant="flip ? 'tonal' : 'text'" :aria-pressed="flip" aria-label="Opposite colour scheme" @click="flip = !flip" />
      </MTooltip>
      <MTooltip text="Full screen, with the code beside it">
        <MButton size="xs" color="secondary" variant="text" icon="open_in_full" :class="tool" aria-label="Full screen" @click="fullscreen = true" />
      </MTooltip>
      <MTooltip :text="copied ? 'Copied' : 'Copy the code'">
        <MButton size="xs" color="secondary" variant="text" :icon="copied ? 'check' : 'content_copy'" :class="tool" :aria-label="copied ? 'Copied' : 'Copy the code'" @click="copy(shown)" />
      </MTooltip>
      <MButton v-if="foldable" size="xs" color="secondary" variant="text" :icon="expanded ? 'unfold_less' : 'unfold_more'" :aria-expanded="expanded" @click="expanded = !expanded">
        {{ expanded ? 'Collapse code' : 'Expand code' }}
      </MButton>
    </div>

    <div class="relative overflow-clip rounded-xl border border-outline-variant bg-surface-container-low" :class="folded ? 'max-h-72' : ''" @focusin="expanded = true">
      <DocsEditor v-if="demo.editable" v-model="code" :label="`Source of the ${props.name} example`" />
      <MCodeBlock v-else :code="demo.source" lang="vue" :copyable="false" :ui="{ root: 'rounded-none border-0 bg-transparent' }" />
      <button
        v-if="folded"
        type="button"
        tabindex="-1"
        aria-hidden="true"
        class="absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-linear-to-t from-surface-container-low from-30% to-transparent pb-3 text-label-md text-primary"
        @click="expanded = true"
      >
        <span class="inline-flex items-center gap-1 rounded-full border border-outline-variant bg-surface px-3 py-1 shadow-elevation-1"><MIcon name="unfold_more" :size="16" />Expand code</span>
      </button>
    </div>

    <DocsWorkbench v-if="fullscreen" v-model:open="fullscreen" closable :title="props.name" panel-title="Code">
      <DocsPreview :compare="compare" :flip="flip" class="min-h-full">
        <DocsLive v-if="edited" :template="code" @error="error = $event" />
        <component :is="demo.component" v-else />
      </DocsPreview>
      <template #panel-actions>
        <MButton v-if="edited" size="sm" variant="text" color="secondary" icon="restart_alt" aria-label="Reset the code" title="Reset the code" @click="reset" />
        <MButton size="sm" variant="text" color="secondary" :icon="copied ? 'check' : 'content_copy'" aria-label="Copy the code" title="Copy the code" @click="copy(shown)" />
      </template>
      <template #panel>
        <p v-if="error" role="alert" class="bg-error-container px-3 py-2 font-mono text-on-error-container">
          {{ error }}
        </p>
        <DocsEditor v-if="demo.editable" v-model="code" :label="`Source of the ${props.name} example`" />
        <MCodeBlock v-else :code="demo.source" lang="vue" :copyable="false" :ui="{ root: 'rounded-none border-0 bg-transparent' }" />
      </template>
    </DocsWorkbench>
  </figure>
</template>
