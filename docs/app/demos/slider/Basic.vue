<script setup lang="ts">
import { ref } from 'vue'

const value = ref(40)
</script>

<template>
  <MSlider v-model="value" class="max-w-sm" label="Volume" show-value />
</template>
