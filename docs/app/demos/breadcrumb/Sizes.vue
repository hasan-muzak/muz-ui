<script setup lang="ts">
const items = [
  { label: 'Home', icon: 'home', href: '#' },
  { label: 'Projects', href: '#' },
  { label: 'muz-ui' },
]
</script>

<template>
  <div class="grid gap-4">
    <MBreadcrumb size="xs" :items="items" />
    <MBreadcrumb size="sm" :items="items" />
    <MBreadcrumb size="md" :items="items" />
    <MBreadcrumb size="lg" :items="items" />
    <MBreadcrumb size="xl" :items="items" />
  </div>
</template>
