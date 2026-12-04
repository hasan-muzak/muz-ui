<script setup lang="ts">
import { ref } from 'vue'

const time = ref<string | null>('15:30')
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-8">
    <MClock v-model="time" bordered />
    <MClock v-model="time" variant="dial" bordered />
    <p class="w-full text-center font-mono text-xs">
      {{ time }}
    </p>
  </div>
</template>
