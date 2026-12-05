<script setup lang="ts">
import { sections } from './app'
import Frame from './Frame.vue'

const size = ref('15')
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MChipGroup v-model="size" required size="sm" aria-label="Text size">
      <MChip value="13" label="13" />
      <MChip value="14" label="14" />
      <MChip value="15" label="15" />
      <MChip value="16" label="16" />
    </MChipGroup>
    <Frame inset>
      <MSidebar :sections="sections" model-value="reports" :font-size="Number(size)" :rail-font-size="Number(size) - 2" />
    </Frame>
  </div>
</template>
