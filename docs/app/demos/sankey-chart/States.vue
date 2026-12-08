<script setup lang="ts">
import { visitors } from './data'

const loading = ref(true)
</script>

<template>
  <div class="grid w-full gap-6">
    <MSwitch v-model="loading" label="Loading" />
    <MCard title="Visitor flow" class="w-full">
      <MSankeyChart :links="loading ? null : visitors" :loading="loading" :height="240" label="Visitors" />
    </MCard>
    <MCard title="Visitor flow" class="w-full">
      <MSankeyChart
        :links="[]"
        :height="240"
        label="Visitors"
        empty-text="Visitor journeys will appear here"
        empty-description="Once visitors move between pages, you'll see how their journeys connect."
      />
    </MCard>
  </div>
</template>
