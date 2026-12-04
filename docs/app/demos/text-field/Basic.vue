<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField v-model="name" label="Project name" placeholder="My project" />
    <p class="text-body-sm text-on-surface-variant">
      {{ name || 'Nothing yet' }}
    </p>
  </div>
</template>
