<script setup lang="ts">
import type { FaqProps } from '@muz/ui'
import { faq } from '../pricing/data'

type Look = NonNullable<FaqProps['look']>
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
        <MFaq :look="look" :color="look === 'soft' ? 'tertiary' : 'primary'" title="Questions" :items="faq.slice(0, 3)" />
      </div>
    </section>
  </div>
</template>
