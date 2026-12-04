<script setup lang="ts">
useHead({ title: '@muz/ui' })
</script>

<template>
  <main class="mx-auto max-w-6xl px-6 py-10">
    <h1 class="text-headline-lg">
      @muz/ui
    </h1>
    <p class="mt-2 max-w-prose text-body-lg text-on-surface-variant">
      Every page has a playground for props and slots, live examples whose code you can edit, and an API table generated from the source. The switches in the header change theme, colour scheme, shape and ripple for the whole site.
    </p>
    <ul class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="page in COMPONENT_PAGES" :key="page.to">
        <NuxtLink :to="page.to" class="flex h-full flex-col gap-1 rounded-lg border border-outline-variant p-4 outline-primary hover:bg-on-surface/4 focus-visible:outline-2">
          <MIcon :name="page.icon" :size="24" class="text-primary" />
          <span class="mt-2 text-title-md">{{ page.title }}</span>
          <span class="text-xs text-on-surface-variant">{{ page.description }}</span>
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/showcase" class="flex h-full flex-col gap-1 rounded-lg border border-outline-variant p-4 outline-primary hover:bg-on-surface/4 focus-visible:outline-2">
          <MIcon name="palette" :size="24" class="text-primary" />
          <span class="mt-2 text-title-md">Foundations</span>
          <span class="text-xs text-on-surface-variant">Colour roles, type, icons and nested providers on one page.</span>
        </NuxtLink>
      </li>
    </ul>
  </main>
</template>
