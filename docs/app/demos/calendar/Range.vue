<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { ref } from 'vue'

const stay = ref<DateRange | null>(['2026-12-21', '2027-01-06'])
</script>

<template>
  <MCalendar v-model="stay" selection="range" bordered :months="2" />
</template>
