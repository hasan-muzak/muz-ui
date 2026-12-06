<script setup lang="ts">
import { usagePlans } from '../pricing/data'

const usage = ref(50_000)
const steps = [
  10_000,
  50_000,
  100_000,
  250_000,
  500_000,
  1_000_000,
]
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MPricingPlans
      v-model:usage="usage"
      :plans="usagePlans"
      :meter="{ label: 'Requests per month', steps, custom: true }"
    />
    <p class="text-xs text-on-surface-variant">
      <code>usage</code> is {{ usage === Infinity ? 'Infinity (custom)' : usage.toLocaleString('en') }}.
    </p>
  </div>
</template>
