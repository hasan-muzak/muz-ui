<script setup lang="ts">
import { useIntervalFn } from '@vueuse/core'
import { ref } from 'vue'

const value = ref(20)
useIntervalFn(() => {
  value.value = value.value >= 100
    ? 0
    : Math.min(100, value.value + 10)
}, 800)
</script>

<template>
  <div class="grid w-full max-w-sm gap-8">
    <MProgressBar aria-label="Importing" :value="value" />
    <MProgressBar aria-label="Importing" />
  </div>
</template>
