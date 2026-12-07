<script setup lang="ts">
const route = useRoute()
const groupOf = (path: string) => PAGE_GROUPS.find(({ pages }) => pages.some(({ to }) => to === path.replace(/\/$/, '')))?.title

/** The group of the page is open, and what the reader opened stays open. */
const opened = ref<string[]>([groupOf(route.path) ?? []].flat())
watch(() => route.path, (path) => {
  const group = groupOf(path)
  if (group && !opened.value.includes(group))
    opened.value = [...opened.value, group]
})
const sections = GUIDE_SECTIONS.map(({ title, pages }) => ({
  title,
  items: pages.map(page => ({ title: page.title, to: page.to, icon: page.icon })),
}))
const groups = PAGE_GROUPS.map(({ title, icon, pages }) => ({
  title,
  icon,
  value: title,
  items: pages.map(page => ({ title: page.title, to: page.to })),
}))
</script>

<template>
  <nav aria-label="Documentation">
    <template v-for="section in sections" :key="section.title">
      <p class="px-3 pt-4 pb-1 text-xs font-medium text-on-surface-variant first:pt-2">
        {{ section.title }}
      </p>
      <MList navigation color="secondary" :items="section.items" />
    </template>
    <p class="px-3 pt-4 pb-1 text-xs font-medium text-on-surface-variant">
      Components
    </p>
    <MList v-model:opened="opened" guides navigation color="secondary" :items="groups" />
  </nav>
</template>
