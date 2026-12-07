<script setup lang="ts">
import { ref } from 'vue'

const tools = ref(['vue', 'vite'])
</script>

<template>
  <!-- tagLabel reaches the label of each tag, optionTitle each row of the menu. -->
  <MSelect
    v-model="tools"
    label="Tools"
    multiple
    tags
    class="w-full max-w-sm"
    :options="[{ value: 'vue', label: 'Vue' }, { value: 'vite', label: 'Vite' }, { value: 'nuxt', label: 'Nuxt' }, { value: 'vitest', label: 'Vitest' }]"
    :ui="{ tag: 'rounded-full', tagLabel: 'font-semibold', arrow: 'text-primary', menu: 'w-72', optionTitle: 'font-medium' }"
  />
</template>
