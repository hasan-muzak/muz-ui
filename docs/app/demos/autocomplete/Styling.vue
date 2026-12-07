<script setup lang="ts">
import { ref } from 'vue'

const city = ref<string | null>(null)
</script>

<template>
  <!-- Type to see the marks: highlightMark is the mark of the highlight in every row. -->
  <MAutocomplete
    v-model="city"
    label="City"
    class="w-full max-w-xs"
    :options="[{ value: 'ist', label: 'Istanbul', description: 'Türkiye' }, { value: 'lis', label: 'Lisbon', description: 'Portugal' }, { value: 'lon', label: 'London', description: 'United Kingdom' }]"
    :ui="{ highlightMark: 'bg-primary/15 text-primary', optionDescription: 'italic', optionCheckIcon: 'text-primary' }"
  />
</template>
