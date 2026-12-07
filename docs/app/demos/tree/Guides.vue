<script setup lang="ts">
import { files } from './files'
</script>

<template>
  <MTree guides :items="files" :expanded="['app', 'components', 'pages', 'server']" aria-label="Files" class="max-w-sm" size="sm" />
</template>
