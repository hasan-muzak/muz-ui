<template>
  <div class="min-h-dvh bg-surface text-on-surface">
    <header class="sticky top-0 z-10 border-b border-outline-variant bg-surface/90 backdrop-blur">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-2">
        <NuxtLink to="/" class="rounded-xs font-mono text-sm font-semibold outline-primary focus-visible:outline-2">
          @muz/ui
        </NuxtLink>
        <nav aria-label="Components" class="flex flex-wrap items-center gap-1 text-xs">
          <NuxtLink
            v-for="page in COMPONENT_PAGES"
            :key="page.to"
            :to="page.to"
            class="rounded-pill px-2.5 py-1 text-on-surface-variant outline-primary hover:bg-on-surface/8 hover:text-on-surface focus-visible:outline-2"
            active-class="bg-secondary-container text-on-secondary-container hover:bg-secondary-container"
          >
            {{ page.title }}
          </NuxtLink>
          <NuxtLink
            to="/showcase"
            class="rounded-pill px-2.5 py-1 text-on-surface-variant outline-primary hover:bg-on-surface/8 hover:text-on-surface focus-visible:outline-2"
            active-class="bg-secondary-container text-on-secondary-container hover:bg-secondary-container"
          >
            Foundations
          </NuxtLink>
        </nav>
        <DocsSettings class="ml-auto" />
      </div>
    </header>
    <NuxtPage />
    <MSnackbarHost />
  </div>
</template>
