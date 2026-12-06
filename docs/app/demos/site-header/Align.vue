<script setup lang="ts">
import { shortItems } from './items'

const align = ref<'center' | 'trigger'>('center')
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <div class="flex gap-2">
      <MButton v-for="option in (['center', 'trigger'] as const)" :key="option" size="sm" :variant="align === option ? 'tonal' : 'outlined'" :aria-pressed="align === option" @click="align = option">
        {{ option }}
      </MButton>
    </div>
    <div class="isolate h-[30rem] w-full overflow-hidden rounded-xl border border-outline-variant bg-background">
      <MSiteHeader :items="shortItems" :menu-align="align" brand="Acme" logo="deployed_code" collapse="sm" :sticky="false" />
    </div>
  </div>
</template>
