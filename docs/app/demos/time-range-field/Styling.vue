<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { ref } from 'vue'

const shift = ref<DateRange | null>(['09:00', '17:30'])
</script>

<template>
  <!-- On a dial, endLabel reaches the label of the buttons that choose the end. -->
  <MTimeRangeField
    v-model="shift"
    label="Shift"
    clock="dial"
    class="mx-auto w-full max-w-sm"
    :ui="{ heading: 'text-primary', endLabel: 'font-semibold', clockHand: 'bg-tertiary' }"
  />
</template>
