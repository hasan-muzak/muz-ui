<script setup lang="ts">
import { ref } from 'vue'
import { files } from './files'

const one = ref<string | number>()
const many = ref<Array<string | number>>(['api'])
</script>

<template>
  <div class="grid gap-6 sm:grid-cols-2">
    <div class="grid gap-2">
      <MTree v-model="one" selection="single" :items="files" :expanded="['app']" aria-label="Files" />
      <p class="text-body-sm text-on-surface-variant">
        Selected: {{ one ?? 'none' }}
      </p>
    </div>
    <div class="grid gap-2">
      <MTree v-model="many" selection="multiple" :items="files" :expanded="['server']" aria-label="Files" />
      <p class="text-body-sm text-on-surface-variant">
        Selected: {{ many.join(', ') || 'none' }}
      </p>
    </div>
  </div>
</template>
