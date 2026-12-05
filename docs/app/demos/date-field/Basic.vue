<script setup lang="ts">
import { ref } from 'vue'

const birthday = ref<string | null>(null)
const due = ref<string | null>('2026-12-17')
</script>

<template>
  <div class="mx-auto w-full grid max-w-xl gap-6 sm:grid-cols-2">
    <MDateField v-model="birthday" label="Birthday" autocomplete="bday" max="2026-12-05" clearable />
    <MDateField v-model="due" label="Due date" variant="filled" />
    <p class="font-mono text-xs sm:col-span-2">
      {{ birthday }} · {{ due }}
    </p>
  </div>
</template>
