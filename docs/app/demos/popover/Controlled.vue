<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <MPopover v-model:open="open">
    <template #trigger="{ open: isOpen }">
      <MButton variant="outlined" :trailing-icon="isOpen ? 'expand_less' : 'expand_more'">
        Options
      </MButton>
    </template>
    The popover is {{ open ? 'open' : 'closed' }}.
  </MPopover>
</template>
