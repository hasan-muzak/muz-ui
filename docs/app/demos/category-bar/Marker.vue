<script setup lang="ts">
const bands = [
  { label: 'Poor', value: 50, color: 'error' as const },
  { label: 'Fair', value: 25, color: 'warning' as const },
  { label: 'Good', value: 25, color: 'success' as const },
]
</script>

<template>
  <div class="grid w-full max-w-sm gap-6">
    <MCategoryBar :items="bands" :marker="{ value: 68, label: 'Score' }" label="Health score" ticks />
    <MCategoryBar
      :items="[{ label: 'Used', value: 7400 }]"
      :max="10000"
      :marker="{ value: 8000, label: 'Alert at' }"
      rest-label="Left"
      label="API requests this month"
      legend
      legend-value="both"
    />
  </div>
</template>
