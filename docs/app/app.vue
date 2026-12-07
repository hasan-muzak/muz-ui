<template>
  <!-- A page with `bare` in its meta is a whole page of an example, without the docs around it. -->
  <NuxtPage v-if="$route.meta.bare" />
  <div v-else class="flex min-h-dvh flex-col bg-background text-on-surface">
    <DocsHeader />
    <div class="grow lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside class="hidden border-r border-outline-variant bg-app lg:block">
        <DocsNav class="sticky top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-app" />
      </aside>
      <div class="flex min-w-0 flex-col">
        <div class="grow">
          <NuxtPage />
        </div>
        <DocsFooter />
      </div>
    </div>
    <MSnackbarHost />
  </div>
</template>
