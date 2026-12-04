<script setup lang="ts">
import { ref } from 'vue'

const lines = ref(1)
</script>

<template>
  <MDialog position="top" title="Grows downwards">
    <template #trigger>
      <MButton variant="outlined">
        Open at the top
      </MButton>
    </template>
    <p v-for="n in lines" :key="n">
      Line {{ n }}
    </p>
    <MButton class="mt-3" variant="tonal" @click="lines++">
      Add a line
    </MButton>
  </MDialog>
</template>
