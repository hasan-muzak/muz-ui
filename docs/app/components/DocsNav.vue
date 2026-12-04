<script setup lang="ts">
const PAGES = [
  ...COMPONENT_PAGES,
  { title: 'Foundations', to: '/showcase' },
]
</script>

<template>
  <nav aria-label="Components" class="flex flex-col gap-0.5 text-xs">
    <NuxtLink
      v-for="page in PAGES"
      :key="page.to"
      :to="page.to"
      class="rounded-pill px-3 py-1.5 text-on-surface-variant outline-primary hover:bg-on-surface/8 hover:text-on-surface focus-visible:outline-2"
      active-class="bg-secondary-container text-on-secondary-container hover:bg-secondary-container"
    >
      {{ page.title }}
    </NuxtLink>
  </nav>
</template>
