<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { ref } from 'vue'

const day = ref<string | null>(null)
const stay = ref<DateRange | null>(null)
const booked = [
  '2026-12-12',
  '2026-12-13',
  '2026-12-24',
  '2026-12-25',
]

function isWeekend(date: string) {
  return [0, 6].includes(new Date(date).getUTCDay())
}
</script>

<template>
  <div class="flex flex-wrap justify-center gap-6">
    <MCalendar v-model="day" bordered month="2026-12" min="2026-12-03" max="2027-02-12" :disabled-dates="isWeekend" />
    <MCalendar v-model="stay" selection="range" bordered month="2026-12" :min-days="3" :max-days="10" :disabled-dates="booked" />
  </div>
</template>
