<script setup lang="ts">
import type { KanbanColumn } from '@badelellc/ui'
import { ref } from 'vue'

interface Deal { id: number, company: string, value: number, days: number }

const columns = ref<KanbanColumn<Deal>[]>([
  {
    key: 'lead',
    title: 'Lead',
    items: [
      {
        id: 1,
        company: 'Northwind',
        value: 12000,
        days: 3,
      },
      {
        id: 2,
        company: 'Globex',
        value: 4500,
        days: 12,
      },
    ],
  },
  {
    key: 'proposal',
    title: 'Proposal',
    items: [
      {
        id: 3,
        company: 'Initech',
        value: 28000,
        days: 6,
      },
    ],
  },
  {
    key: 'won',
    title: 'Won',
    color: 'success',
    items: [
      {
        id: 4,
        company: 'Umbrella',
        value: 9000,
        days: 1,
      },
    ],
  },
])
const money = new Intl.NumberFormat('en', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const opened = ref('')
</script>

<template>
  <div class="flex flex-col gap-3">
    <MKanban v-model="columns" card-label="company" card-clickable label="Pipeline" @card-click="card => opened = card.company">
      <template #card="{ card }">
        <span class="flex items-baseline justify-between gap-2">
          <span class="font-medium">{{ card.company }}</span>
          <span class="tabular-nums">{{ money.format(card.value) }}</span>
        </span>
        <span class="text-xs text-on-surface-variant">{{ card.days }} days in this stage</span>
      </template>
      <template #column-header="{ column }">
        <span class="flex-1 font-medium">{{ column.title }}</span>
        <span class="text-xs text-on-surface-variant tabular-nums">
          {{ money.format(column.items.reduce((sum, deal) => sum + deal.value, 0)) }}
        </span>
      </template>
    </MKanban>
    <p class="text-sm text-on-surface-variant">
      {{ opened ? `Opened ${opened}` : 'Click a deal, or press Enter on it.' }}
    </p>
  </div>
</template>
