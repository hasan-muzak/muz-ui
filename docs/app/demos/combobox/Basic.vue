<script setup lang="ts">
import { ref } from 'vue'

const titles = [
  'Designer',
  'Developer',
  'Founder',
  'Product manager',
]
const title = ref<string | null>('Chief of staff')
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MCombobox v-model="title" label="Job title" :options="titles" />
    <p class="text-body-sm text-on-surface-variant">
      {{ title ?? 'null' }}
    </p>
  </div>
</template>
