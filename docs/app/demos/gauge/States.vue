<script setup lang="ts">
const loading = ref(true)
</script>

<template>
  <div class="grid gap-6">
    <MSwitch v-model="loading" label="Loading" />
    <div class="flex flex-wrap items-end gap-8">
      <MGauge :value="loading ? null : 58" :loading="loading" label="CPU" />
      <MGauge :value="null" label="No data" />
    </div>
  </div>
</template>
