<script setup lang="ts">
// Rendered after the sections, so they have all registered by the time this runs (on the server too).
const toc = inject(TOC, [])
</script>

<template>
  <nav v-if="toc.length" aria-label="On this page" class="sticky top-20 hidden max-h-[calc(100dvh-6rem)] flex-col gap-1 overflow-y-auto text-xs lg:flex">
    <span class="mb-1 text-label-md text-on-surface">On this page</span>
    <a
      v-for="item in toc"
      :key="item.id"
      :href="`#${item.id}`"
      class="rounded-xs py-0.5 text-on-surface-variant outline-primary hover:text-on-surface focus-visible:outline-2"
      :class="item.level === 3 ? 'pl-3' : ''"
    >
      {{ item.title }}
    </a>
  </nav>
</template>
