<script setup lang="ts">
const items = [
  {
    title: 'Version 3',
    description: 'Dark mode, and everything is twice as fast.',
    time: '5 December',
    icon: 'rocket_launch',
    color: 'primary' as const,
    action: 'What is new',
  },
  {
    title: 'Version 2.4',
    description: 'Exports to a spreadsheet.',
    time: '12 October',
    icon: 'table_view',
    color: 'success' as const,
    action: 'Read more',
  },
  {
    title: 'Version 2.3',
    description: 'Fixes for Safari.',
    time: '1 September',
    icon: 'bug_report',
    color: 'warning' as const,
    action: 'Read more',
  },
]
</script>

<template>
  <MTimeline class="max-w-2xl" variant="card" side="alternate" :items="items">
    <template #content="{ item }">
      <MButton size="sm" variant="tonal">
        {{ item.action }}
      </MButton>
    </template>
  </MTimeline>
</template>
