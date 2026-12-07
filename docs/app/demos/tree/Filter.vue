<script setup lang="ts">
import { ref } from 'vue'
import { files } from './files'

const query = ref('vue')
</script>

<template>
  <div class="grid max-w-sm gap-3">
    <MTextField v-model="query" type="search" label="Find a file" />
    <MTree :items="files" :filter="query" aria-label="Files" size="sm" />
  </div>
</template>
