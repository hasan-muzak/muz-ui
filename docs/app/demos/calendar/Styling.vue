<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { ref } from 'vue'

const stay = ref<DateRange | null>(['2026-12-09', '2026-12-13'])
</script>

<template>
  <!-- `nav*` reaches the buttons to the months before and after, `confirm*` the line below with Cancel and Apply. -->
  <MCalendar
    v-model="stay"
    selection="range"
    confirm
    bordered
    :ui="{
      weekday: 'font-semibold text-primary',
      day: 'text-[0.9375rem]',
      navIcon: 'text-primary',
      confirmSummary: 'font-medium text-on-surface',
      confirmApplyLabel: 'font-semibold',
    }"
  />
</template>
