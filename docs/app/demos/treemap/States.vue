<script setup lang="ts">
import { regions } from './data'

const loading = ref(true)
</script>

<template>
  <div class="grid w-full gap-6">
    <MSwitch v-model="loading" label="Loading" />
    <MCard title="Revenue by region" class="w-full">
      <MTreemap :data="loading ? null : regions" :loading="loading" :height="240" label="Revenue" />
    </MCard>
    <MCard title="Revenue by region" class="w-full">
      <MTreemap
        :data="[]"
        :height="240"
        label="Revenue"
        empty-text="Revenue will appear here"
        empty-description="Once your first sales come in, you'll see which regions they come from."
      />
    </MCard>
  </div>
</template>
