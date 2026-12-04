<script setup lang="ts">
import { ref } from 'vue'

const title = ref('Quarterly report')
const owner = ref('Ada Lovelace')
</script>

<template>
  <div class="w-full max-w-xs">
    <MTextField v-model.lazy.trim="title" variant="text" size="lg" aria-label="Title" :ui="{ input: 'font-semibold' }" />
    <MTextField v-model.lazy.trim="owner" variant="text" aria-label="Owner" icon="person" />
  </div>
</template>
