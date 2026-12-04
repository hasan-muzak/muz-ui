<script setup lang="ts">
import { ref } from 'vue'

const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
const people = ref(['ada'])
</script>

<template>
  <MChipGroup
    v-model="people"
    multiple
    aria-label="Assigned to"
    size="lg"
    radius="full"
    :options="[
      { value: 'ada', label: 'Ada', avatar: face('#6750a4') },
      { value: 'grace', label: 'Grace', avatar: face('#0b7a75') },
      { value: 'alan', label: 'Alan', avatar: face('#b3541e') },
    ]"
  />
</template>
