<script setup lang="ts">
import type { UploadContext, UploadItem } from '@badelellc/ui'
import { ref } from 'vue'

const files = ref<UploadItem[]>([])

/** Stands for a request. */
async function upload(file: File, { signal, onProgress }: UploadContext) {
  for (let done = 0; done < 1 && !signal.aborted; done += 0.05) {
    onProgress(done)
    await new Promise(resolve => setTimeout(resolve, 200))
  }
  return { name: file.name, size: file.size }
}
</script>

<template>
  <MFileUpload v-model="files" multiple variant="row" progress="circle" class="max-w-md" label="Documents" :upload="upload" />
</template>
