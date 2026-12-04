<script setup lang="ts">
import { ref } from 'vue'

const labels = ref(['bug', 'regression'])
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MCombobox v-model="labels" multiple label="Labels" placeholder="Add a label" :options="['bug', 'feature', 'docs', 'question']" />
    <p class="text-body-sm text-on-surface-variant">
      {{ labels }}
    </p>
  </div>
</template>
