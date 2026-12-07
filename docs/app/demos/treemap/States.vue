<script setup lang="ts">
import { regions } from './data'

const loading = ref(true)
</script>

<template>
  <div class="grid w-full gap-6">
    <MSwitch v-model="loading" label="Loading" />
    <MTreemap :data="loading ? null : regions" :loading="loading" :height="200" label="Revenue" />
    <MTreemap :data="[]" :height="200" label="No revenue" empty-text="No sales yet" />
  </div>
</template>
