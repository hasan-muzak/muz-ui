<script setup lang="ts">
import { ref } from 'vue'

const unread = ref(true)
const starred = ref(false)
</script>

<template>
  <MChip v-model="unread" label="Unread" />
  <MChip v-model="starred" icon="star" label="Starred" />
</template>
