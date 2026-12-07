<script setup lang="ts">
import type { UploadContext, UploadItem } from '@badelellc/ui'
import { ref } from 'vue'

const files = ref<UploadItem[]>([
  { name: 'Contract.pdf', size: 184_320, url: '#contract' },
])
const uploading = ref(false)

/** Stands for a request. Every second time it fails, to show that. */
let count = 0
async function upload(file: File, { signal, onProgress }: UploadContext) {
  const fails = count++ % 2 === 1
  for (let done = 0; done < 1; done += 0.1) {
    await new Promise(resolve => setTimeout(resolve, 250))
    if (signal.aborted || (fails && done > 0.5))
      throw new Error('No connection')
    onProgress(done)
  }
  return { name: file.name, size: file.size, url: '#uploaded' }
}
</script>

<template>
  <div class="grid w-full max-w-md gap-4">
    <MFileUpload
      v-model="files"
      multiple
      label="Documents"
      :upload="upload"
      @uploading="uploading = $event"
    />
    <MButton class="justify-self-end" :disabled="uploading">
      Save
    </MButton>
  </div>
</template>
