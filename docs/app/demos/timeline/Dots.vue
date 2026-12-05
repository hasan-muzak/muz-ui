<script setup lang="ts">
const variants = ['tonal', 'filled', 'outlined'] as const
</script>

<template>
  <div class="grid w-full max-w-2xl gap-8 sm:grid-cols-3">
    <MTimeline v-for="variant in variants" :key="variant" :dot-variant="variant">
      <MTimelineItem :title="variant" />
      <MTimelineItem title="Primary" color="primary" />
      <MTimelineItem title="Success" color="success" icon="check" />
      <MTimelineItem title="Error" color="error" icon="close" />
      <MTimelineItem title="Neutral" icon="settings" />
    </MTimeline>
  </div>
</template>
