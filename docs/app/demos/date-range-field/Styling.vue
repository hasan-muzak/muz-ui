<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { ref } from 'vue'

const stay = ref<DateRange | null>(['2026-12-17', '2026-12-21'])
</script>

<template>
  <MDateRangeField
    v-model="stay"
    label="Stay"
    class="mx-auto w-full max-w-sm"
    :ui="{ dash: 'text-primary', calendarDay: 'rounded-md', confirmSummary: 'font-medium text-on-surface' }"
  />
</template>
