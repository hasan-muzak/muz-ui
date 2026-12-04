<script setup lang="ts">
import { ref } from 'vue'

const scopes = ref(['read'])
const options = [
  { value: 'read', label: 'Read' },
  { value: 'write', label: 'Write' },
  { value: 'delete', label: 'Delete' },
]
</script>

<template>
  <MCheckboxGroup v-model="scopes" label="Permissions" select-all="All permissions" :options="options" />
</template>
