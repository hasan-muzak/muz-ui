<script setup lang="ts">
import { ref } from 'vue'

const filter = ref('Ada')
const cleared = ref(0)
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField v-model="filter" clearable label="Filter by name" @clear="cleared++" />
    <p class="text-body-sm text-on-surface-variant">
      Cleared {{ cleared }} times
    </p>
  </div>
</template>
