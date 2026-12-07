<script setup lang="ts">
const isMenuOpen = ref(false)
const route = useRoute()
watch(() => route.path, () => {
  isMenuOpen.value = false
})
</script>

<template>
  <!-- A page with `bare` in its meta is a whole page of an example, without the docs around it. -->
  <NuxtPage v-if="route.meta.bare" />
  <div v-else class="min-h-dvh bg-background text-on-surface">
    <header class="sticky top-0 z-10 flex h-14 items-center gap-2 border-b border-outline-variant bg-app/90 px-4 backdrop-blur">
      <MDrawer v-model:open="isMenuOpen" side="left" size="sm" title="@badelellc/ui">
        <template #trigger>
          <MButton class="xl:hidden" variant="text" color="secondary" icon="menu" aria-label="Menu" />
        </template>
        <DocsSettings class="mb-4 lg:hidden" />
        <DocsNav class="xl:hidden" />
      </MDrawer>
      <NuxtLink to="/" class="mr-auto rounded-xs px-2 font-mono text-sm font-semibold outline-primary focus-visible:outline-2">
        @badelellc/ui
      </NuxtLink>
      <DocsSettings class="hidden lg:flex" />
    </header>
    <div class="xl:grid xl:grid-cols-[13rem_minmax(0,1fr)]">
      <aside class="hidden border-r border-outline-variant bg-app xl:block">
        <DocsNav class="sticky top-14 max-h-[calc(100dvh-3.5rem)] overflow-y-auto p-1" />
      </aside>
      <NuxtPage />
    </div>
    <MSnackbarHost />
  </div>
</template>
