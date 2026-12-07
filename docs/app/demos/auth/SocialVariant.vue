<script setup lang="ts">
import type { ButtonVariant } from '@badelellc/ui'
import { fakeServer } from './api'

const variants: ButtonVariant[] = [
  'outlined',
  'tonal',
  'filled',
  'elevated',
  'text',
]
const variant = ref<ButtonVariant>('outlined')
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MTabs
      v-model="variant"
      :items="variants.map(value => ({ value, label: value }))"
      variant="segmented"
      size="sm"
      class="self-start"
    />
    <div class="h-[34rem] w-full overflow-hidden rounded-xl border border-outline-variant">
      <MAuth
        app-name="Acme"
        :providers="['google', 'github', 'apple']"
        :social-variant="variant"
        class="h-full min-h-0"
        @submit="fakeServer"
      />
    </div>
  </div>
</template>
