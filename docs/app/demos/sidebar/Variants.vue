<script setup lang="ts">
import { sections } from './app'
import Frame from './Frame.vue'

const variant = ref<'plain' | 'bordered' | 'filled'>('bordered')
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MChipGroup v-model="variant" required size="sm" aria-label="Variant">
      <MChip value="plain" label="Plain" />
      <MChip value="bordered" label="Bordered" />
      <MChip value="filled" label="Filled" />
    </MChipGroup>
    <Frame :inset="variant === 'plain'">
      <MSidebar :sections="sections" :variant="variant" model-value="dashboards" />
    </Frame>
  </div>
</template>
