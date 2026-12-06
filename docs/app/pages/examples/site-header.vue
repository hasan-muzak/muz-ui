<script setup lang="ts">
import type { LandingLook, SiteHeaderLayout } from '@muz/ui'
import { items } from '../../demos/site-header/items'

// A whole page to try the site header on, without the docs around it. The header goes straight
// in the frame; `?look=` and `?layout=` change it.
definePageMeta({ bare: true })

const route = useRoute()
const LOOKS: LandingLook[] = [
  'lined',
  'plain',
  'cards',
  'contrast',
  'soft',
]
const LAYOUTS: SiteHeaderLayout[] = ['center', 'start', 'split', 'pill']
const look = computed(() => LOOKS.find(look => look === route.query.look) ?? 'lined')
const layout = computed(() => LAYOUTS.find(layout => layout === route.query.layout) ?? 'center')
</script>

<template>
  <MLandingFrame :look="look">
    <MSiteHeader
      :items="items"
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

    <MLandingSection pad="lg">
      <MSectionHeader
        :level="1"
        size="lg"
        title="The cloud for teams that ship every day"
        :description="`A page to try the header on: rest on its items, scroll down and back up, and make the window narrow. Look: ${look}, layout: ${layout}.`"
      >
        <template #actions>
          <div class="flex flex-col gap-2">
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
          </div>
        </template>
      </MSectionHeader>
    </MLandingSection>

    <!-- Something to scroll past. -->
    <MLandingSection v-for="row in 4" :key="row" :columns="3">
      <div v-for="cell in 3" :key="cell" class="flex flex-col gap-3">
        <div class="h-32 rounded-md bg-linear-to-br from-tone/12 to-info/8" />
        <span class="text-sm font-medium">Block {{ (row - 1) * 3 + cell }}</span>
        <span class="text-xs text-on-surface-variant">Scroll down and the bar slides away; scroll up and it comes back.</span>
      </div>
    </MLandingSection>
    <!-- Closes the last row with a line and room below it. -->
    <MLandingSection pad="sm" />
  </MLandingFrame>
</template>
