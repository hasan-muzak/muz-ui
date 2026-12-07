<script setup lang="ts">
import { ref } from 'vue'
import { sprint } from './tasks'

const columns = ref(sprint().map(column => column.key === 'done'
  ? {
      ...column,
      ui: { column: 'bg-success-container/40', title: 'text-on-success-container' },
    }
  : column))
</script>

<template>
  <!-- A column's own `ui` comes after the board's, a card's after its column's. -->
  <MKanban
    v-model="columns"
    label="Sprint"
    :ui="{
      column: 'bg-transparent border border-dashed border-outline-variant',
      title: 'uppercase tracking-wide text-xs',
      count: 'bg-transparent',
      card: 'rounded-lg shadow-none border border-outline-variant',
      cardTitle: 'font-semibold',
      tag: 'rounded-pill',
      avatar: 'ring-2 ring-surface',
      indicator: 'border-tertiary bg-tertiary/10',
    }"
  />
</template>
