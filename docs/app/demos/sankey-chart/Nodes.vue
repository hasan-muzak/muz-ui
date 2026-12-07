<script setup lang="ts">
import { budget } from './data'
</script>

<template>
  <MSankeyChart
    :links="budget.links"
    :nodes="budget.nodes"
    label="Money this month"
    :format="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"
    link-color="target"
    :height="280"
    class="w-full"
  />
</template>
