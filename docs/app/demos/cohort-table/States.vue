<script setup lang="ts">
import { periods } from './cohorts'
</script>

<template>
  <MCardGroup :columns="{ base: 1, lg: 2 }" class="w-full">
    <MCard title="Loading" title-variant="label">
      <MCohortTable loading :periods="periods.slice(0, 3)" :placeholder-rows="5" label="Loading retention" />
    </MCard>
    <MCard title="Empty" title-variant="label">
      <MCohortTable :rows="[]" :periods="periods.slice(0, 3)" empty-text="No installs in this range" label="Empty retention" />
    </MCard>
  </MCardGroup>
</template>
