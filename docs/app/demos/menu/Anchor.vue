<script setup>
import { ref } from 'vue'

const open = ref(false)
const anchor = ref()
</script>

<template>
  <MButton @click="open = true">
    Open over there
  </MButton>
  <MTag ref="anchor" label="Here" />
  <MMenu v-model:open="open" :anchor="anchor" aria-label="Tag" :items="[{ title: 'Rename' }, { title: 'Remove' }]" />
</template>
