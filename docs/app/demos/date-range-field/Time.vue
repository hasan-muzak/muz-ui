<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { ref } from 'vue'

const event = ref<DateRange | null>(['2026-12-17T09:00', '2026-12-18T17:30'])
</script>

<template>
  <MDateRangeField v-model="event" time class="mx-auto w-full max-w-96" label="Event" />
</template>
