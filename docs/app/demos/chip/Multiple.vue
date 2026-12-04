<script setup lang="ts">
import { ref } from 'vue'

const topics = ref(['design', 'data'])
</script>

<template>
  <MChipGroup
    v-model="topics"
    multiple
    label="Topics"
    :options="[
      { value: 'design', label: 'Design' },
      { value: 'engineering', label: 'Engineering' },
      { value: 'data', label: 'Data' },
      { value: 'marketing', label: 'Marketing' },
      { value: 'legal', label: 'Legal', disabled: true },
    ]"
  />
</template>
