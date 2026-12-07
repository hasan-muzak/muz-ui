<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <MJsonEditor v-for="size in sizes" :key="size" :size="size" :label="size" :toolbar="false" :min-height="0" model-value="{ &quot;size&quot;: true }" />
  </div>
</template>
