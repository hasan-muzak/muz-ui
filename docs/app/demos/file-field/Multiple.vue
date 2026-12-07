<script setup lang="ts">
import type { UploadItem } from '@badelellc/ui'
import { ref } from 'vue'

const files = ref<UploadItem[]>([
  { name: 'Contract.pdf', size: 184_320 },
  { name: 'Budget 2027.xlsx', size: 48_200 },
  { name: 'Logo.svg', size: 3_100 },
  { name: 'Slides for the board.pptx', size: 2_516_582 },
])
</script>

<template>
  <div class="grid w-full max-w-xl items-start gap-6 sm:grid-cols-2">
    <MFileField v-model="files" multiple counter :max-files="6" label="Tags" />
    <MFileField v-model="files" multiple :max-tags="2" :show-size="false" label="Two tags at most" />
    <MFileField v-model="files" multiple :tags="false" counter label="Text" />
    <MFileField v-model="files" multiple label="Your own">
      <template #selection="{ files: chosen }">
        <span class="py-0.5">{{ chosen.length }} files, the first is {{ chosen[0]?.name }}</span>
      </template>
    </MFileField>
  </div>
</template>
