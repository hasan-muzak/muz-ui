<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <MButton variant="outlined" @click="open = true">
    Show order
  </MButton>
  <MDrawer v-model:open="open" title="Order 1042">
    Three items, paid on 4 December.
  </MDrawer>
</template>
