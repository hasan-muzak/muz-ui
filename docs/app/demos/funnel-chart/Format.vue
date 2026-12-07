<script setup lang="ts">
const steps = [
  { label: 'Trials', value: 182000 },
  { label: 'Checkout', value: 64000 },
  { label: 'Paid', value: 41500 },
]
const compact = new Intl.NumberFormat('en', { notation: 'compact' })
const exact = new Intl.NumberFormat('en', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
</script>

<template>
  <!-- Short in the steps, exact in the tooltip. -->
  <MFunnelChart
    :steps="steps"
    :format="(value, place) => place === 'axis' ? compact.format(value) : exact.format(value)"
    label="Revenue"
    class="w-full max-w-xl"
  />
</template>
