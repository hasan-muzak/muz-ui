<script setup lang="ts">
import { ref } from 'vue'

const seats = ref<number | null>(5)
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MNumberField v-model="seats" label="Seats" :min="1" />
    <p class="text-body-sm text-on-surface-variant">
      {{ seats ?? 'null' }}
    </p>
  </div>
</template>
