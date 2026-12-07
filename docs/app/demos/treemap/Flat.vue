<script setup lang="ts">
import { regions } from './data'
</script>

<template>
  <MTreemap
    :data="regions"
    label="Revenue by region"
    :format="(value, place) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: place === 'axis' ? 'compact' : 'standard', maximumFractionDigits: place === 'axis' ? 1 : 0 }).format(value)"
    :height="240"
    class="w-full"
  />
</template>
