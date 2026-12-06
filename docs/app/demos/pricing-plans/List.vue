<script setup lang="ts">
import { plans } from '../pricing/data'

// Short lists suit a row each; the first two lines of every plan are enough here.
const compact = plans.map(plan => ({
  ...plan,
  featuresTitle: undefined,
  features: plan.features?.slice(0, 2),
}))
</script>

<template>
  <MPricingPlans layout="list" :plans="compact" class="w-full" />
</template>
