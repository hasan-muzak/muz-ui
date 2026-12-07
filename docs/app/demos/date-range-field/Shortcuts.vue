<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { addToDate, endOfDate, startOfDate, todayDate } from '@badelellc/ui'
import { ref } from 'vue'

const range = ref<DateRange | null>(null)
const shortcuts = [
  {
    label: 'Last 7 days',
    value: () => [
      addToDate(todayDate(), { days: -6 }),
      todayDate(),
    ],
  },
  {
    label: 'Last 30 days',
    value: () => [
      addToDate(todayDate(), { days: -29 }),
      todayDate(),
    ],
  },
  {
    label: 'This month',
    value: () => [
      startOfDate(todayDate(), 'month'),
      endOfDate(todayDate(), 'month'),
    ],
  },
  {
    label: 'This year',
    value: () => [
      startOfDate(todayDate(), 'year'),
      endOfDate(todayDate(), 'year'),
    ],
  },
]
</script>

<template>
  <MDateRangeField v-model="range" class="mx-auto w-full max-w-72" label="Period" :shortcuts="shortcuts" confirm />
</template>
