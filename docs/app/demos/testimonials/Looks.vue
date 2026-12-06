<script setup lang="ts">
import type { LandingLook } from '@muz/ui'
import { quotes } from './people'

const looks: LandingLook[] = [
  'lined',
  'plain',
  'cards',
  'contrast',
  'soft',
]
</script>

<template>
  <div class="flex w-full flex-col gap-12">
    <div v-for="look in looks" :key="look" class="flex flex-col gap-3">
      <code class="text-xs text-on-surface-variant">look="{{ look }}"</code>
      <div :class="look === 'cards' && 'rounded-xl bg-surface-container p-4'">
        <MTestimonials :look="look" color="tertiary" :items="quotes.slice(0, 3)" />
      </div>
    </div>
  </div>
</template>
