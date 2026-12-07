<script setup lang="ts">
import { ref } from 'vue'

const status = ref('open')
const options = [
  { value: 'open', label: 'Open' },
  { value: 'closed', label: 'Closed' },
  { value: 'all', label: 'All' },
]
</script>

<template>
  <div class="grid justify-items-start gap-3">
    <MSegmentedButton v-model="status" aria-label="Status" :options="options" />
    <MSegmentedButton v-model="status" color="primary" aria-label="Status" :options="options" />
    <MSegmentedButton v-model="status" color="tertiary" aria-label="Status" :options="options" />
  </div>
</template>
