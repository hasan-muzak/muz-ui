<script setup lang="ts">
import { visitors } from './data'

const loading = ref(true)
</script>

<template>
  <div class="grid w-full gap-6">
    <MSwitch v-model="loading" label="Loading" />
    <MSankeyChart :links="loading ? null : visitors" :loading="loading" :height="200" label="Visitors" />
    <MSankeyChart :links="[]" :height="200" label="No visitors" empty-text="No visitors yet" />
  </div>
</template>
