<script setup lang="ts">
import { ref } from 'vue'
import { files } from './files'

const checked = ref<Array<string | number>>(['header', 'sidebar'])
const expanded = ref<Array<string | number>>(['app', 'components'])
</script>

<template>
  <div class="grid max-w-sm gap-2">
    <MTree v-model:checked="checked" v-model:expanded="expanded" checkable :items="files" aria-label="Files to deploy" />
    <p class="text-body-sm text-on-surface-variant">
      {{ checked.length }} checked
    </p>
  </div>
</template>
