<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="flex flex-wrap items-end gap-6">
    <MGauge
      v-for="size in sizes"
      :key="size"
      :value="64"
      :size="size"
      :label="size"
    />
    <MGauge :value="64" :size="200" :thickness="8" label="200, 8" />
  </div>
</template>
