<script setup lang="ts">
import type { LandingLook } from '@muz/ui'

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
        <MCta
          :look="look"
          color="tertiary"
          title="Build without limits"
          description="Join the teams that ship on Acme. Start free, no card needed."
          :actions="[{ label: 'Start building', href: '#looks' }, { label: 'View docs', href: '#looks' }]"
        />
      </div>
    </div>
  </div>
</template>
