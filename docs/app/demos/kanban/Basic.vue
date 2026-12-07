<script setup lang="ts">
import type { KanbanMove } from '@badelellc/ui'
import { ref } from 'vue'
import { sprint } from './tasks'

const columns = ref(sprint())
const last = ref('')

function moved(move: KanbanMove): void {
  last.value = `${move.card.title}: ${move.from.column} → ${move.to.column}, at ${move.to.index + 1}`
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <MKanban v-model="columns" label="Sprint" @move="moved" />
    <p class="text-sm text-on-surface-variant">
      {{ last || 'Drag a card, or focus one and press Space.' }}
    </p>
  </div>
</template>
