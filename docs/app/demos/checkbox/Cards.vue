<script setup lang="ts">
import { ref } from 'vue'

const addons = ref(['cdn'])
const options = [
  {
    value: 'cdn',
    icon: 'public',
    label: 'CDN',
    badge: 'Popular',
    description: 'Serve files from 300 cities.',
  },
  {
    value: 'logs',
    icon: 'receipt_long',
    label: 'Log storage',
    description: 'Search the last 30 days.',
  },
]
</script>

<template>
  <MCheckboxGroup
    v-model="addons"
    class="w-full"
    label="Add-ons"
    variant="card"
    control-position="end"
    :columns="2"
    :options="options"
  >
    <template #optionActions="{ option }">
      <a href="#cards">About {{ option.label }}</a>
    </template>
  </MCheckboxGroup>
</template>
