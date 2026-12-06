<script setup lang="ts">
import type { PricingPlan } from '@muz/ui'

// One plan for everyone: its list beside the price, in two columns.
const plan: PricingPlan = {
  id: 'team',
  name: 'Acme for teams',
  description: 'One plan with everything, priced per seat. Add and remove people any time.',
  price: 12,
  unit: '/seat/month',
  icon: 'groups',
  cta: { label: 'Start a 14-day trial', to: '#trial', trailingIcon: 'arrow_forward' },
  featuresTitle: 'Every seat includes',
  features: [
    'Unlimited projects',
    'Preview deployments',
    'Custom domains',
    'Team roles',
    'Audit log',
    { label: 'Single sign-on', info: 'SAML and OIDC, with any identity provider.' },
    'Email support',
    { label: 'Edge regions', badge: 'Beta' },
  ],
}
</script>

<template>
  <MPricingPlans layout="spotlight" look="cards" :plans="[plan]" class="w-full" />
</template>
