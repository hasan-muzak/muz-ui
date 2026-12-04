<script setup lang="ts">
// VueUse opens the native file picker; no hidden input needed.
const { files, open, reset } = useFileDialog({ accept: 'image/*', multiple: true })
</script>

<template>
  <MButton icon="cloud_upload" @click="open()">
    Upload images
  </MButton>
  <MButton v-if="files?.length" variant="text" color="secondary" icon="close" @click="reset()">
    {{ files.length }} selected
  </MButton>
</template>
