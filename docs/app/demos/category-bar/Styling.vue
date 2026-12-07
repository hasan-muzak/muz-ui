<script setup lang="ts">
const items = [
  { label: 'Desktop', value: 58 },
  {
    label: 'Mobile',
    value: 34,
    ui: { part: 'bg-[repeating-linear-gradient(45deg,var(--mz-series)_0_0.25rem,transparent_0.25rem_0.5rem)]' },
  },
  { label: 'Tablet', value: 8 },
]
const loading = ref(false)
</script>

<template>
  <div class="grid w-full max-w-sm gap-3">
    <MSwitch v-model="loading" label="Loading" />
    <MCategoryBar
      :items="loading ? null : items"
      :loading="loading"
      :marker="{ value: 50, label: 'Half' }"
      label="Devices"
      legend
      radius="xs"
      :ui="{
        bar: 'h-5 gap-1',
        marker: 'text-primary',
        legend: 'justify-between',
        legendName: 'text-on-surface',
        swatch: 'rounded-xs',
        tipValue: 'text-primary-container',
        tooltip: 'px-3 py-2',
        skeletonBar: 'rounded-xs',
      }"
    />
  </div>
</template>
