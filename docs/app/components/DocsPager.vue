<script setup lang="ts">
/** The pages before and after this one, in the order of the sidebar. */
const route = useRoute()
const neighbours = computed(() => pageNeighbours(route.path))
const links = computed(() => [
  neighbours.value.previous && {
    page: neighbours.value.previous,
    label: 'Previous',
    icon: 'arrow_back',
    end: false,
  },
  neighbours.value.next && {
    page: neighbours.value.next,
    label: 'Next',
    icon: 'arrow_forward',
    end: true,
  },
].filter(link => !!link))
</script>

<template>
  <nav v-if="links.length" aria-label="Pages" class="grid gap-4 sm:grid-cols-2">
    <NuxtLink
      v-for="link in links"
      :key="link.label"
      :to="link.page.to"
      class="group flex flex-col gap-1 rounded-xl border border-outline-variant p-4 outline-primary hover:border-primary hover:bg-row-hover focus-visible:outline-2"
      :class="link.end ? 'items-end text-end sm:col-start-2' : ''"
    >
      <span class="flex items-center gap-1 text-label-md text-on-surface-variant" :class="link.end ? 'flex-row-reverse' : ''">
        <MIcon :name="link.icon" :size="16" />{{ link.label }}
      </span>
      <span class="text-title-md text-primary">{{ link.page.title }}</span>
      <span class="text-xs text-on-surface-variant">{{ link.page.section }}</span>
    </NuxtLink>
  </nav>
</template>
