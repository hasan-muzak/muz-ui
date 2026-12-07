<script setup lang="ts">
import { ref } from 'vue'

const rules = ref([
  { id: 1, title: 'Default: allow everything', disabled: true },
  { id: 2, title: 'Block countries on the list' },
  { id: 3, title: 'Challenge bots' },
  { id: 4, title: 'Rate limit the login page' },
])
</script>

<template>
  <MSortableList v-model="rules" label="Rules" class="max-w-sm" />
</template>
