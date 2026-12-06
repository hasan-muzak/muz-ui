<script setup lang="ts">
import type { PricingCalculatorField, PricingEstimate, PricingValues } from '@muz/ui'
import { formatMoney } from '@muz/ui'
import { gpus } from '../pricing/data'

const money = (amount: number) => formatMoney(amount, { currency: 'USD', locale: 'en' })
const fields: PricingCalculatorField[] = [
  {
    key: 'gpu',
    label: 'GPU',
    options: gpus.map(gpu => ({ value: gpu.value, label: gpu.label, detail: `${money(gpu.rate)}/hr` })),
  },
  {
    key: 'count',
    label: 'Number of GPUs',
    min: 1,
    max: 8,
    default: 1,
  },
  {
    key: 'hours',
    label: 'Hours per day',
    min: 1,
    max: 24,
    default: 24,
    unit: 'h',
  },
  {
    key: 'days',
    label: 'Days per month',
    min: 1,
    max: 31,
    default: 30,
  },
]

// Not a sum of meters but a product, so the page works it out itself.
function estimate(values: PricingValues): PricingEstimate {
  const gpu = gpus.find(item => item.value === values.gpu) ?? gpus[0]!
  const hours = Number(values.count) * Number(values.hours) * Number(values.days)
  return {
    total: Math.round(gpu.rate * hours * 100) / 100,
    detail: `${values.count} × ${gpu.label} · ${values.hours}h a day · ${values.days} days · ${hours.toLocaleString('en')} GPU-hours`,
    lines: [
      { label: 'Per hour', amount: Math.round(gpu.rate * Number(values.count) * 100) / 100 },
      { label: 'Storage, 100 GB', amount: 0, detail: 'Included with every GPU' },
    ],
  }
}
</script>

<template>
  <MPricingCalculator :fields="fields" :estimate="estimate" look="contrast" yearly class="w-full">
    <template #actions="{ values }">
      <MButton block size="lg" :to="`#deploy-${values.gpu}`">
        Deploy now
      </MButton>
    </template>
  </MPricingCalculator>
</template>
