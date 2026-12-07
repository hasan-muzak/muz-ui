<script setup lang="ts">
/** Where the page is in the sidebar: its heading, then the page. */
const route = useRoute()
const items = computed(() => {
  const { page } = pageNeighbours(route.path)
  if (!page)
    return []
  return [
    { label: 'Docs', to: '/' },
    { label: page.section },
    { label: page.title },
  ]
})
</script>

<template>
  <MBreadcrumb v-if="items.length" :items="items" size="sm" />
</template>
