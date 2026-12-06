<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="grid w-full max-w-3xl gap-8 sm:grid-cols-3">
    <MTimeline v-for="size in sizes" :key="size" :size="size">
      <MTimelineItem icon="add" :title="size" description="Created by Elif" time="09:30" />
      <MTimelineItem title="Reviewed" time="10:00" />
      <MTimelineItem icon="check" title="Published" time="11:45" />
    </MTimeline>
  </div>
</template>
