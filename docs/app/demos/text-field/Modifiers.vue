<script setup lang="ts">
import { ref } from 'vue'

const trimmed = ref('')
const lazy = ref('')
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField v-model.trim="trimmed" label="trim" :description="`“${trimmed}”`" />
    <MTextField v-model.lazy="lazy" label="lazy" :description="`“${lazy}”`" />
  </div>
</template>
