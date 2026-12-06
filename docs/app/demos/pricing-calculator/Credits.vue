<script setup lang="ts">
import type { PricingCalculatorField, PricingEstimate, PricingTier, PricingValues } from '@muz/ui'
import { tieredCost } from '@muz/ui'

// One balance of credits for every action. Credits are bought in packs of 1K, cheaper in bulk.
const CREDITS = { pages: 1, searches: 2, extractions: 5 }
const packs: PricingTier[] = [
  { upTo: 100_000, rate: 3 },
  { upTo: 1_000_000, rate: 2 },
  { upTo: null, rate: 1.5 },
]
const fields: PricingCalculatorField[] = [
  {
    key: 'pages',
    label: 'Pages read',
    min: 0,
    max: 500_000,
    step: 5000,
    default: 40_000,
    format: { notation: 'compact' },
    description: '1 credit each',
  },
  {
    key: 'searches',
    label: 'Searches',
    min: 0,
    max: 200_000,
    step: 1000,
    default: 10_000,
    format: { notation: 'compact' },
    description: '2 credits each',
  },
  {
    key: 'extractions',
    label: 'Structured extractions',
    min: 0,
    max: 100_000,
    step: 1000,
    default: 4000,
    format: { notation: 'compact' },
    description: '5 credits each',
  },
]

function estimate(values: PricingValues): PricingEstimate {
  const credits = (Object.keys(CREDITS) as (keyof typeof CREDITS)[])
    .reduce((sum, key) => sum + Number(values[key]) * CREDITS[key], 0)
  const { cost, tier } = tieredCost(credits, packs, { mode: 'volume', per: 1000 })
  return {
    total: cost,
    detail: `${credits.toLocaleString('en')} credits at $${packs[tier]!.rate.toFixed(2)} per 1K`,
  }
}
</script>

<template>
  <MPricingCalculator :fields="fields" :estimate="estimate" layout="inline" look="soft" color="tertiary" class="w-full">
    <template #actions>
      <MButton color="tertiary" to="#top-up">
        Buy credits
      </MButton>
    </template>
  </MPricingCalculator>
</template>
