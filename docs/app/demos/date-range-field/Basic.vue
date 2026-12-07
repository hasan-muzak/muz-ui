<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { ref } from 'vue'

const stay = ref<DateRange | null>(null)
const flight = ref<DateRange | null>(['2026-12-17', '2026-12-21'])
</script>

<template>
  <div class="mx-auto w-full flex max-w-lg flex-col gap-6">
    <MDateRangeField v-model="stay" label="Stay" clearable />
    <MDateRangeField v-model="flight" split start-label="Outbound" end-label="Inbound" />
    <p class="font-mono text-xs">
      {{ stay }} · {{ flight }}
    </p>
  </div>
</template>
