<script setup lang="ts">
import { shortItems } from './items'
</script>

<template>
  <!-- The box scrolls, so the header follows it instead of the window. -->
  <div class="isolate h-[30rem] w-full overflow-y-auto rounded-xl border border-outline-variant bg-background">
    <MSiteHeader
      :items="shortItems"
      look="plain"
      brand="Acme"
      logo="deployed_code"
      collapse="sm"
      hide-on-scroll
      announcement="Acme Cloud 3.0 is out: faster builds and regional storage."
    >
      <template #actions>
        <MButton size="sm" href="#start">
          Get started
        </MButton>
      </template>
    </MSiteHeader>
    <div class="mx-auto flex max-w-[var(--mz-page-width,75rem)] flex-col gap-4 px-6 pt-16 pb-8">
      <h2 class="text-display-sm">
        Scroll this box
      </h2>
      <p class="max-w-prose text-on-surface-variant">
        The announcement leaves with the page and the bar stays. At the top the bar has no background; once the page moves it gets one, blurred. Going down it slides away, going up it comes back, and it stays while one of its menus is open or something in it has focus.
      </p>
      <div v-for="row in 8" :key="row" class="grid grid-cols-3 gap-4">
        <div v-for="cell in 3" :key="cell" class="h-28 rounded-lg bg-linear-to-br from-tertiary/15 to-info/10" />
      </div>
    </div>
  </div>
</template>
