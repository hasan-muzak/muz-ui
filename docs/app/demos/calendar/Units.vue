<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { ref } from 'vue'

const month = ref<string | null>('2026-11')
const quarter = ref<DateRange | null>(['2026-04', '2026-06'])
const year = ref<string | null>('2026')
</script>

<template>
  <div class="flex flex-wrap justify-center gap-6">
    <MCalendar v-model="month" unit="month" bordered />
    <MCalendar v-model="quarter" unit="month" selection="range" bordered />
    <MCalendar v-model="year" unit="year" bordered />
  </div>
</template>
