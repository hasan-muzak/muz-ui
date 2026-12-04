<script setup lang="ts">
import { useTemplateRef } from 'vue'

const card = useTemplateRef('card')
</script>

<template>
  <div ref="card" class="flex w-80 items-center justify-between rounded-md border border-outline-variant p-3 text-sm">
    The whole card is the anchor
    <MPopover :anchor="card" side="right" align="start" arrow>
      <template #trigger>
        <MButton size="sm" variant="text" icon="more_vert" aria-label="Details" />
      </template>
      Next to the card, not to the button.
    </MPopover>
  </div>
</template>
