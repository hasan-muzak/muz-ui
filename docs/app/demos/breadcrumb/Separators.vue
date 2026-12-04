<script setup lang="ts">
const items = [
  { label: 'Workers', href: '#' },
  { label: 'api', href: '#' },
  { label: 'Logs' },
]
</script>

<template>
  <div class="grid gap-4">
    <MBreadcrumb :items="items" />
    <MBreadcrumb :items="items" separator="slash" />
    <MBreadcrumb :items="items" separator="dot" />
    <MBreadcrumb :items="items">
      <template #separator>
        <MIcon name="arrow_forward" size="0.75rem" />
      </template>
    </MBreadcrumb>
  </div>
</template>
