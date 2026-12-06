<script setup lang="ts">
import { plans, sections } from '../pricing/data'

const period = ref('month')
</script>

<template>
  <div class="flex w-full flex-col gap-6">
    <MPricingPlans v-model:period="period" :plans="plans" layout="list" :ui="{ body: 'hidden' }" />
    <MPricingTable :period="period" :plans="plans" :sections="sections" title="Compare plans" />
  </div>
</template>
