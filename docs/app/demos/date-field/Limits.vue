<script setup lang="ts">
import { ref } from 'vue'

const date = ref<string | null>(null)

/** No deliveries on Sundays */
function isSunday(date: string) {
  return new Date(date).getUTCDay() === 0
}
</script>

<template>
  <MDateField
    v-model="date"
    class="mx-auto w-full max-w-64"
    label="Delivery"
    description="From 7 December, not on Sundays"
    min="2026-12-07"
    max="2027-01-31"
    :disabled-dates="isSunday"
    :messages="{ taken: 'We do not deliver on Sundays', min: 'We need until {date}' }"
  />
</template>
