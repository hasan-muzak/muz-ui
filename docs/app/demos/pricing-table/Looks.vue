<script setup lang="ts">
import type { PricingTableProps } from '@muz/ui'
import { plans, sections } from '../pricing/data'

type Look = NonNullable<PricingTableProps['look']>
const looks: Look[] = [
  'lined',
  'plain',
  'cards',
  'contrast',
  'soft',
]
const ground: Record<Look, string> = {
  lined: 'px-6',
  plain: 'px-6',
  cards: 'rounded-xl bg-surface-container-low p-6 [--mz-card-bg:var(--mz-color-surface)]',
  contrast: 'px-6',
  soft: 'p-6',
}
// Two sections are enough to see a look.
const short = sections.slice(1, 3)
</script>

<template>
  <div class="flex w-full flex-col gap-12">
    <section v-for="look in looks" :key="look" class="flex flex-col gap-4">
      <p class="text-xs font-medium text-on-surface-variant">
        <code>look="{{ look }}"</code>
      </p>
      <div :class="ground[look]">
        <MPricingTable :look="look" :color="look === 'soft' ? 'tertiary' : 'primary'" :plans="plans" :sections="short" title="Compare plans" :sticky="false" />
      </div>
    </section>
  </div>
</template>
