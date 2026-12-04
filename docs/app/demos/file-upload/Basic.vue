<script setup lang="ts">
import { ref } from 'vue'

const files = ref<File[]>([])
</script>

<template>
  <MFileUpload
    v-model="files"
    multiple
    class="max-w-md"
    label="Attachments"
    hint="PNG, JPG or PDF, up to 5 MB"
    accept="image/png,image/jpeg,.pdf"
    :max-size="5 * 1024 * 1024"
    :max-files="4"
  />
</template>
