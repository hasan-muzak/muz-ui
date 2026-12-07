<script setup lang="ts">
import { ref } from 'vue'
import { sprint } from './tasks'

// "In progress" may hold two. Move a third in: its count turns to a warning, nothing stops the drop.
const columns = ref(sprint().map(column => column.key === 'review'
  ? { ...column, limit: 1 }
  : column))
</script>

<template>
  <MKanban v-model="columns" label="Sprint" size="sm" />
</template>
