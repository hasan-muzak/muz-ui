<script setup lang="ts">
import { meters } from '../pricing/data'

const values = ref({})
</script>

<template>
  <MPricingCalculator
    v-model="values"
    title="Estimate your bill"
    :fields="meters"
    :base="24"
    yearly
    class="w-full"
  >
    <template #actions>
      <MButton block to="#pro">
        Start with Pro
      </MButton>
    </template>
  </MPricingCalculator>
</template>
