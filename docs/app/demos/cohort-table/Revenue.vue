<script setup lang="ts">
import type { CohortRow } from '@badelellc/ui'

/** Revenue per user so far, by month after the first purchase: it only grows. */
const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
]
const rows: CohortRow[] = months.map((month, index) => {
  const noise = (seed: number) => Math.abs(Math.sin((index + 1) * seed) * 43758.5453) % 1
  let sum = 0
  return {
    label: `${month} 2026`,
    size: Math.round(800 + noise(2.1) * 700),
    values: Array.from({ length: months.length - index }, (_, age) => (sum += (4 + noise(age + 3.3) * 3) / (age + 1) ** 0.4)),
  }
})
const dollars = { style: 'currency', currency: 'USD', maximumFractionDigits: 2 } as const
</script>

<template>
  <MCohortTable
    :rows="rows"
    :periods="months.map((_, index) => `Month ${index}`)"
    :format="dollars"
    scale="period"
    color="success"
    size-label="Buyers"
    summary-label="Average"
    label="Revenue per user by month of first purchase"
    class="w-full"
  />
</template>
