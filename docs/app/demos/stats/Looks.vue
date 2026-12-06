<script setup lang="ts">
import type { LandingLook } from '@muz/ui'
import { figures } from './figures'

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
        <MStats :look="look" color="tertiary" :items="figures" />
      </div>
    </div>
  </div>
</template>
