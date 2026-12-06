<script setup lang="ts">
import type { PricingPeriod, PricingPlan } from '@muz/ui'

const periods: PricingPeriod[] = [
  { value: 'month', label: 'Monatlich', unit: '/Monat' },
  {
    value: 'quarter',
    label: 'Quartal',
    discount: 0.1,
    months: 3,
    unit: '/Monat',
    note: '{total} pro Quartal',
  },
  {
    value: 'year',
    label: 'Jährlich',
    months: 12,
    badge: '2 Monate gratis',
    unit: '/Monat',
    note: '{total} pro Jahr',
  },
]
// A price per period wins over a discount: here a year is ten months.
const plans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Für eine Website.',
    price: { month: 9, quarter: 8.1, year: 7.5 },
    cta: { label: 'Loslegen', to: '#starter' },
    features: ['1 Website', '10 GB Speicher'],
  },
  {
    id: 'business',
    name: 'Business',
    description: 'Für ein Team mit mehreren Projekten.',
    price: 29,
    highlight: true,
    badge: 'Beliebt',
    cta: { label: 'Testen', to: '#business' },
    features: ['10 Websites', '100 GB Speicher', 'Rollen und Rechte'],
  },
]
const period = ref('year')
</script>

<template>
  <MProvider locale="de">
    <MPricingPlans
      v-model:period="period"
      :plans="plans"
      :periods="periods"
      currency="EUR"
      look="cards"
      :messages="{ recommended: 'Empfohlen', save: '{percent} sparen' }"
      class="mx-auto w-full max-w-2xl"
    >
      <template #footer>
        <span>Gemeinnützige Vereine erhalten 30 % Rabatt.</span>
        <MButton variant="text" size="sm" trailing-icon="arrow_forward" href="#ngo">
          Rabatt beantragen
        </MButton>
      </template>
    </MPricingPlans>
  </MProvider>
</template>
