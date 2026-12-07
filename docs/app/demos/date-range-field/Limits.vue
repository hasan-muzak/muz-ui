<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { ref } from 'vue'

const stay = ref<DateRange | null>(null)
const booked = ['2026-12-24', '2026-12-25', '2026-12-26']
</script>

<template>
  <MDateRangeField
    v-model="stay"
    class="mx-auto w-full max-w-72"
    label="Stay"
    description="3 to 14 nights"
    min="2026-12-05"
    :min-days="4"
    :max-days="15"
    :disabled-dates="booked"
  />
</template>
