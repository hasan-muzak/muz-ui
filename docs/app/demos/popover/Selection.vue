<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const range = ref<Range>()

function onSelect() {
  const selection = getSelection()
  if (!selection || selection.isCollapsed)
    return
  range.value = selection.getRangeAt(0)
  open.value = true
}
</script>

<template>
  <p class="max-w-96 text-sm" @pointerup="onSelect">
    Select some of this text with the mouse. The popover appears above what you selected.
  </p>
  <MPopover
    v-model:open="open"
    :anchor="range"
    side="top"
    aria-label="Format"
    :ui="{ body: 'flex p-1' }"
    @open-auto-focus.prevent
  >
    <MButton size="sm" variant="text" icon="format_bold" aria-label="Bold" />
    <MButton size="sm" variant="text" icon="format_italic" aria-label="Italic" />
    <MButton size="sm" variant="text" icon="link" aria-label="Link" />
  </MPopover>
</template>
