<script setup lang="ts">
const browsers = [
  { name: 'Chrome', value: 6120 },
  { name: 'Safari', value: 2480 },
  { name: 'Firefox', value: 910 },
  { name: 'Edge', value: 640 },
]
const devices = [
  { name: 'Desktop', value: 5840 },
  { name: 'Phone', value: 3910 },
  { name: 'Tablet', value: 400 },
]
</script>

<template>
  <MCardGroup class="w-full" title-variant="label" :columns="2" :min-width="280">
    <MCard title="Browsers">
      <MDonutChart label="Browsers" :data="browsers" :size="132" />
    </MCard>
    <MCard title="Devices">
      <MDonutChart label="Devices" :data="devices" :size="132" />
    </MCard>
  </MCardGroup>
</template>
