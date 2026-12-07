<script setup lang="ts">
import type { CalendarShortcut, DateRange } from '@badelellc/ui'
import { addToDate, endOfDate, startOfDate, todayDate } from '@badelellc/ui'
import { ref } from 'vue'

const range = ref<DateRange | null>(null)
const shortcuts: CalendarShortcut<DateRange | null>[] = [
  {
    label: 'This week',
    value: () => [
      startOfDate(todayDate(), 'week'),
      endOfDate(todayDate(), 'week'),
    ],
  },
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
  { label: 'Reset', value: null },
]
</script>

<template>
  <MCalendar v-model="range" selection="range" bordered :shortcuts="shortcuts" />
</template>
