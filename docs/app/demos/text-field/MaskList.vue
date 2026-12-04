<script setup lang="ts">
import { ref } from 'vue'

const shown = ref('')
const unmasked = ref('')
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField v-model="shown" label="Tax number" :mask="['###.###.###-##', '##.###.###/####-##']" :description="`“${shown}”`" />
    <MTextField v-model="unmasked" label="With unmasked" unmasked :mask="['###.###.###-##', '##.###.###/####-##']" :description="`“${unmasked}”`" />
  </div>
</template>
