<script setup lang="ts">
import { ref } from 'vue'

const time = ref<string | null>('15:30:12')
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-8">
    <MClock v-model="time" seconds bordered />
    <MClock v-model="time" seconds variant="dial" bordered />
  </div>
</template>
