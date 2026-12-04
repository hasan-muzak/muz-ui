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
  <MProgressCircle aria-label="Importing" :value="value" />
  <MProgressCircle aria-label="Importing" />
</template>
