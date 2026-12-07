<script setup lang="ts">
const countries = [
  { label: 'Germany', value: 1840 },
  { label: 'Türkiye', value: 1213 },
  { label: 'United States', value: 652 },
  { label: 'Japan', value: 211 },
]
const loading = ref(false)
</script>

<template>
  <div class="grid w-full max-w-sm gap-3">
    <MSwitch v-model="loading" label="Loading" />
    <MBarList
      :items="loading ? null : countries"
      :loading="loading"
      :ui="{
        track: 'h-2 bg-transparent',
        bar: 'rounded-xs',
        value: 'text-primary',
        skeletonBar: 'rounded-xs',
      }"
    />
  </div>
</template>
