<script setup lang="ts">
import type { PricingPlansProps } from '@muz/ui'
import { plans } from '../pricing/data'

type Look = NonNullable<PricingPlansProps['look']>
const looks: Look[] = [
  'lined',
  'plain',
  'cards',
  'contrast',
  'soft',
]
/** What each look is meant to stand on. The frame of a page sets this; here a box does. */
const ground: Record<Look, string> = {
  lined: 'px-6',
  plain: 'px-6',
  cards: 'rounded-xl bg-surface-container-low p-6',
  contrast: 'px-6',
  soft: 'p-6',
}
</script>

<template>
  <div class="flex w-full flex-col gap-12">
    <section v-for="look in looks" :key="look" class="flex flex-col gap-4">
      <p class="text-xs font-medium text-on-surface-variant">
        <code>look="{{ look }}"</code>
      </p>
      <div :class="ground[look]">
        <MPricingPlans :look="look" :color="look === 'soft' ? 'tertiary' : 'primary'" :plans="plans" />
      </div>
    </section>
  </div>
</template>
