<script setup lang="ts">
const options = [
  { value: 'month', label: 'Monthly' },
  { value: 'year', label: 'Yearly', badge: '-20%' },
]
</script>

<template>
  <MRadioGroup label="Billing" orientation="horizontal" model-value="year" :options="options" />
</template>
