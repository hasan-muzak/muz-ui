<script setup lang="ts">
import type { UploadItem } from '@badelellc/ui'
import { ref } from 'vue'

const cv = ref<UploadItem | null>(null)
const documents = ref<UploadItem[]>([
  { name: 'Contract.pdf', size: 184_320 },
  { name: 'Minutes of the meeting in December.docx', size: 24_900 },
])
</script>

<template>
  <div class="grid w-full max-w-xl items-start gap-6 sm:grid-cols-2">
    <MFileField v-model="cv" label="CV" accept=".pdf,.docx" description="PDF or Word" />
    <MFileField v-model="documents" multiple label="Documents" />
  </div>
</template>
