<script setup lang="ts">
import type { UploadContext } from '@badelellc/ui'
import { ref } from 'vue'

const picture = ref<File | null>(null)

/** Stands for a request. */
async function upload(file: File, { signal, onProgress }: UploadContext) {
  for (let done = 0; done < 1 && !signal.aborted; done += 0.1) {
    onProgress(done)
    await new Promise(resolve => setTimeout(resolve, 200))
  }
}
</script>

<template>
  <div class="flex items-center gap-4">
    <MFileUpload v-model="picture" hide-files accept="image/*" aria-label="Your picture" radius="full" :upload="upload">
      <template #default="{ preview, dragging, status, progress }">
        <MProgressCircle
          :size="84"
          :thickness="3"
          :hide-track="status !== 'uploading'"
          :value="status === 'uploading' ? (progress ?? 0) * 100 : 0"
          aria-label="Uploading"
        >
          <MAvatar :size="72" :src="preview" name="Ada Lovelace" color="primary" :variant="dragging ? 'filled' : 'tonal'" />
        </MProgressCircle>
      </template>
    </MFileUpload>
    <div class="text-xs">
      <p>Press the picture, or drop one on it.</p>
      <MButton v-if="picture" size="sm" variant="text" class="-ms-3" @click="picture = null">
        Remove
      </MButton>
    </div>
  </div>
</template>
