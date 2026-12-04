<script setup lang="ts">
import { ref } from 'vue'

const picture = ref<File | null>(null)
</script>

<template>
  <div class="flex items-center gap-4">
    <MFileUpload v-model="picture" hide-files accept="image/*" aria-label="Your picture" radius="full">
      <template #default="{ preview, dragging }">
        <MAvatar :size="72" :src="preview" name="Ada Lovelace" color="primary" :variant="dragging ? 'filled' : 'tonal'" />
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
