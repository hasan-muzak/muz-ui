<script setup lang="ts">
import type { SiteHeaderLayout } from '@muz/ui'
import { items } from '../../demos/site-header/items'

// A whole page, without the docs around it.
definePageMeta({ bare: true })

const route = useRoute()
const LOOKS = [
  'lined',
  'plain',
  'cards',
  'contrast',
  'soft',
] as const
const LAYOUTS: SiteHeaderLayout[] = ['center', 'start', 'split', 'pill']
const look = computed(() => LOOKS.find(look => look === route.query.look) ?? 'lined')
const layout = computed(() => LAYOUTS.find(layout => layout === route.query.layout) ?? 'center')
const PAGE = {
  lined: 'bg-background',
  plain: 'bg-background',
  cards: 'bg-surface-container-low',
  contrast: 'bg-background',
  soft: 'bg-linear-to-b from-tertiary/8 to-background to-40%',
}
</script>

<template>
  <div class="min-h-dvh" :class="[PAGE[look]]">
    <MSiteHeader
      :items="items"
      :look="look"
      :layout="layout"
      brand="Acme"
      logo="deployed_code"
      hide-on-scroll
      announcement="Acme Cloud 3.0 is out: faster builds and regional storage."
    >
      <template #actions>
        <MButton variant="text" size="sm" icon="arrow_back" to="/components/site-header">
          Docs
        </MButton>
        <MButton size="sm" href="#start">
          Get started
        </MButton>
      </template>
      <template #narrow-actions>
        <MButton size="sm" href="#start">
          Start
        </MButton>
      </template>
    </MSiteHeader>
    <main class="mx-auto flex max-w-[var(--mz-page-width,75rem)] flex-col gap-6 px-(--mz-page-gutter,1.5rem) pt-24 pb-16">
      <h1 class="max-w-3xl text-display-md text-balance">
        The cloud for teams that ship every day
      </h1>
      <p class="max-w-prose text-body-lg text-on-surface-variant">
        A page to try the header on: rest on its items, scroll down and back up, and make the window narrow. Look: {{ look }}, layout: {{ layout }}.
      </p>
      <div class="flex flex-wrap gap-2">
        <MButton v-for="name in LOOKS" :key="name" :variant="name === look ? 'filled' : 'outlined'" size="sm" :to="{ query: { look: name, layout } }">
          {{ name }}
        </MButton>
      </div>
      <div class="flex flex-wrap gap-2">
        <MButton v-for="name in LAYOUTS" :key="name" :variant="name === layout ? 'tonal' : 'text'" size="sm" :to="{ query: { look, layout: name } }">
          {{ name }}
        </MButton>
      </div>
      <div v-for="row in 10" :key="row" class="grid gap-4 sm:grid-cols-3">
        <div v-for="cell in 3" :key="cell" class="h-40 rounded-lg bg-linear-to-br from-tertiary/12 to-info/8" />
      </div>
    </main>
  </div>
</template>
