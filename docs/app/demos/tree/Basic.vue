<script setup lang="ts">
import { files } from './files'
</script>

<template>
  <MTree :items="files" :expanded="['app']" aria-label="Files" class="max-w-sm" />
</template>
