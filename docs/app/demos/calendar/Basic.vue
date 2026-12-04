<script setup lang="ts">
import { ref } from 'vue'

const date = ref<string | null>('2026-12-17')
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <MCalendar v-model="date" bordered />
    <p class="font-mono text-xs">
      {{ date }}
    </p>
  </div>
</template>
