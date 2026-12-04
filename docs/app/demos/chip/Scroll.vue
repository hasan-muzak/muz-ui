<script setup lang="ts">
import { ref } from 'vue'

const genre = ref('all')
const options = [
  'All',
  'Music',
  'Podcasts',
  'News',
  'Live',
  'Gaming',
  'Cooking',
  'Comedy',
  'Nature',
  'Recently uploaded',
].map(label => ({
  value: label.toLowerCase(),
  label,
}))
</script>

<template>
  <div class="w-full max-w-sm">
    <MChipGroup v-model="genre" required layout="scroll" variant="tonal" :checked-icon="false" aria-label="Genre" :options="options" />
  </div>
</template>
