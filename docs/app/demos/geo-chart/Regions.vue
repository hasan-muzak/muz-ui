<script setup lang="ts">
import { orders, regions } from './regions'
</script>

<template>
  <MCard title="Orders by region" title-variant="label" class="w-full max-w-md">
    <MGeoChart
      :geo="regions"
      :data="orders"
      data-key="region"
      value="orders"
      feature-key="code"
      name="Orders"
      color="tertiary"
      :steps="4"
      :height="240"
      label="Orders by region"
    />
  </MCard>
</template>
