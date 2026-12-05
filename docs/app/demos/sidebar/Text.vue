<script setup lang="ts">
import { sections } from './app'
import Frame from './Frame.vue'

const text = ref('14')
const icons = ref('20')
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <div class="flex flex-wrap gap-4">
      <MChipGroup v-model="text" required size="sm" aria-label="Text size">
        <MChip value="12" label="Text 12" />
        <MChip value="14" label="14" />
        <MChip value="16" label="16" />
      </MChipGroup>
      <MChipGroup v-model="icons" required size="sm" aria-label="Icon size">
        <MChip value="16" label="Icons 16" />
        <MChip value="20" label="20" />
        <MChip value="24" label="24" />
      </MChipGroup>
    </div>
    <Frame inset>
      <MSidebar
        :sections="sections"
        model-value="reports"
        :font-size="Number(text)"
        :rail-font-size="Number(text)"
        :icon-size="Number(icons)"
        :rail-icon-size="Number(icons)"
      />
    </Frame>
  </div>
</template>
