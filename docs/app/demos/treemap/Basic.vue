<script setup lang="ts">
import { bundle } from './data'
</script>

<template>
  <MTreemap
    :data="bundle"
    label="Bundle size"
    :format="{ style: 'unit', unit: 'kilobyte', unitDisplay: 'short' }"
    class="w-full"
  />
</template>
