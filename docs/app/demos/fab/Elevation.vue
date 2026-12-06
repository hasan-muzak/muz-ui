<script setup lang="ts">
const levels = [0, 1, 2, 3, 4, 5] as const
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-wrap items-center gap-4">
      <MFab v-for="level in levels" :key="level" icon="add" :label="String(level)" :elevation="level" />
    </div>
    <div class="flex flex-wrap items-center gap-4 rounded-xl bg-surface-container p-6">
      <MFab icon="add" label="Raised" variant="surface" />
      <MFab icon="add" label="Lowered" variant="surface" lowered />
    </div>
  </div>
</template>
