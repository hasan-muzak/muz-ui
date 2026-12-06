<script setup lang="ts">
import type { PricingPlan, ResolvedPrice } from '../components/pricing/pricing'
import type { MoneyOptions } from '../utils/pricing'
import { computed } from 'vue'
import { formatMoney, moneyParts } from '../utils/pricing'

/**
 * A plan's price: the sign small and the number large, in the order of the language, or the
 * plan's own text. Screen readers get the whole price as one text.
 */
const props = defineProps<{
  plan: PricingPlan
  price: ResolvedPrice
  money: MoneyOptions
  unit?: string
  from: string
  classes: { price: string, from: string, currency: string, amount: string, unit: string, priceText: string }
}>()

const parts = computed(() => props.price.amount === undefined
  ? undefined
  : moneyParts(props.price.amount, props.money))
const spoken = computed(() => props.price.amount === undefined
  ? ''
  : [
      props.plan.from && props.from,
      formatMoney(props.price.amount, props.money),
      props.unit,
    ].filter(Boolean).join(' '))
</script>

<template>
  <p v-if="props.plan.priceText || !parts" :class="props.classes.price">
    <span :class="props.classes.priceText">{{ props.plan.priceText }}</span>
  </p>
  <p v-else :class="props.classes.price">
    <span class="sr-only">{{ spoken }}</span>
    <span v-if="props.plan.from" aria-hidden="true" :class="props.classes.from">{{ props.from }}</span>
    <span v-if="parts.before" aria-hidden="true" :class="props.classes.currency">{{ parts.before }}</span>
    <span aria-hidden="true" :class="props.classes.amount">{{ parts.number }}</span>
    <span v-if="parts.after" aria-hidden="true" :class="props.classes.currency">{{ parts.after }}</span>
    <span v-if="props.unit" aria-hidden="true" :class="props.classes.unit">{{ props.unit }}</span>
  </p>
</template>
