<script setup lang="ts">
import { plans } from '../pricing/data'

const period = ref('month')
</script>

<template>
  <MPricingPlans v-model:period="period" :plans="plans" class="w-full" />
</template>
