<script setup lang="ts">
import { ref } from 'vue'

const backups = ref(true)
</script>

<template>
  <MSwitch v-model="backups" label="Daily backups" />
  <p class="text-xs text-on-surface-variant">
    {{ backups ? 'On' : 'Off' }}
  </p>
</template>
