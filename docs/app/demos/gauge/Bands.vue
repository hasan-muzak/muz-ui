<script setup lang="ts">
const value = ref(72)
const bands = [
  { to: 60, color: 'success' as const, label: 'Fine' },
  { to: 85, color: 'warning' as const, label: 'High' },
  { to: 100, color: 'error' as const, label: 'Too high' },
]
</script>

<template>
  <div class="grid w-full max-w-md justify-items-center gap-6">
    <MGauge
      :value="value"
      :bands="bands"
      :target="80"
      label="Disk"
      :format="{ style: 'unit', unit: 'percent' }"
      size="lg"
      show-limits
    />
    <MSlider v-model="value" :max="100" label="Value" class="w-full" />
  </div>
</template>
