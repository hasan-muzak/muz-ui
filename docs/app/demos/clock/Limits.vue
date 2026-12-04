<script setup lang="ts">
import { ref } from 'vue'

const time = ref<string | null>(null)

/** Lunch */
function isTaken(time: string) {
  return time >= '12:00' && time < '13:00'
}
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-8">
    <MClock v-model="time" bordered min="09:00" max="17:30" :step="15" :disabled-times="isTaken" />
    <MClock v-model="time" variant="dial" bordered min="09:00" max="17:30" :step="15" :disabled-times="isTaken" />
  </div>
</template>
