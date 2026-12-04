<script setup lang="ts">
const modes = [
  { label: 'Always', fullscreen: true },
  { label: 'On mobile', fullscreen: 'mobile' },
] as const
</script>

<template>
  <MDialog v-for="mode in modes" :key="mode.label" :fullscreen="mode.fullscreen" :title="mode.label" closable>
    <template #trigger>
      <MButton variant="outlined">
        {{ mode.label }}
      </MButton>
    </template>
    The actions stay at the bottom.
    <template #actions="{ close }">
      <MButton variant="filled" @click="close">
        Save
      </MButton>
    </template>
  </MDialog>
</template>
