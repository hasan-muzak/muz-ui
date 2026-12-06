<script setup lang="ts">
import type { LandingLook } from '@muz/ui'
import { acmeLogo, columns, legal, social } from './site'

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
        <MSiteFooter
          :look="look"
          color="tertiary"
          brand="Acme"
          :logo="acmeLogo"
          description="The platform for teams that ship."
          :columns="columns"
          :social="social"
          :status="{}"
          copyright="© 2026 Acme, Inc."
          :legal="legal"
        />
      </div>
    </div>
  </div>
</template>
