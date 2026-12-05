<script setup lang="ts">
import { ref } from 'vue'

const time = ref<string | null>('14:30')
const alarm = ref<string | null>(null)
</script>

<template>
  <div class="mx-auto w-full grid max-w-xl gap-6 sm:grid-cols-2">
    <MTimeField v-model="time" label="Meeting" />
    <MTimeField v-model="alarm" clock="dial" label="Alarm" clearable />
    <p class="font-mono text-xs sm:col-span-2">
      {{ time }} · {{ alarm }}
    </p>
  </div>
</template>
