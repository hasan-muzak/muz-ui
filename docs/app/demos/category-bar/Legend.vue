<script setup lang="ts">
const items = [
  { label: 'Salaries', value: 52000 },
  { label: 'Infrastructure', value: 18500 },
  { label: 'Marketing', value: 9200 },
  { label: 'Tools', value: 4100 },
  { label: 'Travel', value: 0 },
]
const active = ref<string | number | null>(null)
</script>

<template>
  <div class="grid w-full max-w-md gap-6">
    <MCategoryBar v-model:active="active" :items="items" label="Spending" legend />
    <MCategoryBar :items="items" label="Spending" legend legend-value="both" :format="{ style: 'currency', currency: 'EUR', notation: 'compact' }" />
    <p class="text-sm text-on-surface-variant">
      Pointed at: {{ active ?? 'nothing' }}
    </p>
  </div>
</template>
