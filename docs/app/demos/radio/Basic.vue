<script setup lang="ts">
import { ref } from 'vue'

const role = ref('editor')
const options = [
  { value: 'viewer', label: 'Viewer' },
  { value: 'editor', label: 'Editor' },
  { value: 'admin', label: 'Admin' },
]
</script>

<template>
  <MRadioGroup v-model="role" label="Role" :options="options" />
  <p class="text-xs text-on-surface-variant">
    {{ role }}
  </p>
</template>
