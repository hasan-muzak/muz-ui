<script setup lang="ts">
import { ref } from 'vue'

/** 2 to the power of it, in megabytes. */
const power = ref(10)
function size(value: number) {
  return value < 10
    ? `${2 ** value} MB`
    : `${2 ** (value - 10)} GB`
}
</script>

<template>
  <MSlider v-model="power" class="max-w-sm" label="Storage" show-value :max="20" :format="size" />
</template>
