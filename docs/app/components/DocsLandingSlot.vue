<script setup lang="ts">
// Holds the place of a block that is built elsewhere (site header, pricing, footer …) in the landing examples.
defineProps<{ label: string }>()
</script>

<template>
  <div class="flex min-h-24 items-center justify-center rounded-md border border-dashed border-outline-variant p-6 font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase">
    {{ label }}
  </div>
</template>
