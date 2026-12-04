<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextarea v-model="text" label="Message" placeholder="What happened?" />
  </div>
</template>
