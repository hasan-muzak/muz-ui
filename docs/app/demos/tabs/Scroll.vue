<script setup>
const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
const items = months.map(label => ({ value: label, label }))
</script>

<template>
  <MTabs :items="items" model-value="June" class="w-full max-w-sm" aria-label="Month" />
</template>
