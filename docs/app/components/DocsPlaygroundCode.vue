<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

/**
 * The code of the playground's state: the template alone, or a whole component with a ref for
 * every `v-model`. It folds away; copying copies the view that is shown.
 */
const props = defineProps<{
  template: string
  sfc: string
}>()

const open = defineModel<boolean>('open', { default: true })
const view = defineModel<'template' | 'sfc'>('view', { default: 'template' })
// Picking a view shows the code.
watch(view, () => {
  open.value = true
})

const code = computed(() => view.value === 'template'
  ? props.template
  : props.sfc)
const lines = computed(() => code.value.split('\n').length)

const { copy, copied } = useClipboard({ copiedDuring: 1500, legacy: true })
const id = useId()

const VIEWS = [
  { value: 'template', label: 'Template', icon: 'code' },
  { value: 'sfc', label: 'Script setup', icon: 'description' },
] as const
</script>

<template>
  <div class="border-t border-outline-variant bg-surface-container-low">
    <div class="flex h-10 items-center gap-1 px-2">
      <MTabs v-model="view" size="sm" aria-label="Code view" :ui="{ list: 'border-0' }">
        <MTab v-for="item in VIEWS" :key="item.value" :value="item.value" :icon="item.icon" :label="item.label" />
      </MTabs>
      <span class="ms-2 hidden text-[0.6875rem] text-on-surface-variant tabular-nums sm:inline">{{ lines }} {{ lines === 1 ? 'line' : 'lines' }}</span>
      <span class="grow" />
      <MButton
        size="sm"
        variant="text"
        color="secondary"
        :icon="copied ? 'check' : 'content_copy'"
        @click="copy(code)"
      >
        {{ copied ? 'Copied' : 'Copy' }}
      </MButton>
      <MButton
        size="sm"
        variant="text"
        color="secondary"
        :icon="open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'"
        :aria-expanded="open"
        :aria-controls="id"
        :aria-label="open ? 'Hide the code' : 'Show the code'"
        :title="open ? 'Hide the code' : 'Show the code'"
        @click="open = !open"
      />
    </div>
    <div v-show="open" :id="id" class="max-h-[28rem] overflow-auto border-t border-outline-variant">
      <MCodeBlock :code="code" :lang="view === 'template' ? 'vue-html' : 'vue'" :copyable="false" :ui="{ root: 'rounded-none border-0 bg-transparent' }" />
    </div>
  </div>
</template>
