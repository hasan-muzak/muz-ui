<script setup lang="ts">
import { ref } from 'vue'

const date = ref<string | null>('2026-12-17T14:30')
const locales = [
  'en',
  'en-GB',
  'tr',
  'de',
  'ja',
  'ar-EG',
]
</script>

<template>
  <div class="mx-auto w-full grid max-w-2xl gap-6 sm:grid-cols-2">
    <MDateField v-for="locale in locales" :key="locale" v-model="date" time :locale="locale" :label="locale" />
    <MDateField v-model="date" time format="YYYY-MM-DD HH:mm" label="Own format" />
  </div>
</template>
