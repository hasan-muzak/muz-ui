<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <MButton variant="outlined" @click="open = true">
    Show details
  </MButton>
  <MDialog v-model:open="open" title="Invoice 1042" description="Paid on 4 December." />
</template>
