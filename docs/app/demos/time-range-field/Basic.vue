<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { ref } from 'vue'

const hours = ref<DateRange | null>(['09:00', '17:30'])
const shift = ref<DateRange | null>(['22:00', '06:00'])
</script>

<template>
  <div class="mx-auto w-full flex max-w-lg flex-col gap-6">
    <MTimeRangeField v-model="hours" label="Opening hours" :step="15" />
    <MTimeRangeField v-model="shift" overnight split start-label="Shift starts" end-label="Shift ends" :hour12="false" />
    <p class="font-mono text-xs">
      {{ hours }} · {{ shift }}
    </p>
  </div>
</template>
