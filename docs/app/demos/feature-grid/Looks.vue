<script setup lang="ts">
import type { LandingLook } from '@muz/ui'
import { features } from './features'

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
        <MFeatureGrid :look="look" color="tertiary" :items="features.slice(0, 3)" title="Everything a service needs" />
      </div>
    </div>
  </div>
</template>
