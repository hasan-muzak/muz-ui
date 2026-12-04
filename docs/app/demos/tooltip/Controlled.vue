<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <MTooltip v-model:open="open" text="Shown on request">
    <MButton variant="outlined" @click="open = true">
      {{ open ? 'Open' : 'Closed' }}
    </MButton>
  </MTooltip>
</template>
