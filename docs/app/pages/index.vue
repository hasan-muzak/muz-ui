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
    <p class="mt-2 max-w-prose text-body-md text-on-surface-variant">
      Building a marketing site? The <NuxtLink to="/examples/landing-studio" class="rounded-xs text-primary outline-primary hover:underline focus-visible:outline-2">landing studio</NuxtLink> is a whole landing page made of the landing blocks, with every prop in a panel beside it.
    </p>
    <section v-for="group in PAGE_GROUPS" :key="group.title" class="mt-10">
      <h2 class="text-title-lg">
        {{ group.title }}
      </h2>
      <ul class="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="page in group.pages" :key="page.to">
          <NuxtLink :to="page.to" class="flex h-full flex-col gap-1 rounded-lg border border-outline-variant p-4 outline-primary hover:bg-row-hover focus-visible:outline-2">
            <MIcon :name="page.icon" :size="24" class="text-primary" />
            <span class="mt-2 text-title-md">{{ page.title }}</span>
            <span class="text-xs text-on-surface-variant">{{ page.description }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </main>
</template>
