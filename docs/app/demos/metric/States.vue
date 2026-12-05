<script setup lang="ts">
const loading = ref(true)
const trend = [
  12,
  15,
  14,
  19,
  17,
  23,
  20,
  26,
  22,
  28,
  25,
  31,
]
</script>

<template>
  <div class="grid w-full gap-3">
    <MSwitch v-model="loading" label="Loading" />
    <MCardGroup :columns="{ base: 1, sm: 2, lg: 4 }">
      <MMetric title="5xx error rate" :value="0" :format="{ style: 'percent', maximumFractionDigits: 2 }" :trend="[]" />
      <MMetric title="Revenue" :value="null" description="Not counted yet" :trend="[]" />
      <MMetric title="Skeleton" :value="1_012" :previous="1_681" :trend="trend" :loading="loading" />
      <MMetric title="Progress" :value="1_012" :previous="1_681" :trend="trend" :loading="loading" loader="progress" />
    </MCardGroup>
  </div>
</template>
