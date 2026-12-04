<script setup lang="ts">
import { ref } from 'vue'

const date = ref<string | null>('2026-12-09')
const prices: Record<number, number> = { 0: 119, 5: 139, 6: 149 }

function price(day: string) {
  return prices[new Date(day).getUTCDay()] ?? 89
}
</script>

<template>
  <MCalendar v-model="date" size="lg" bordered :ui="{ root: '[--mz-cell:3rem]', day: 'flex-col rounded-md' }">
    <template #day="{ date: day, label, disabled }">
      {{ label }}
      <span v-if="!disabled" class="text-[0.625rem]/3 opacity-70">€{{ price(day) }}</span>
    </template>
  </MCalendar>
</template>
