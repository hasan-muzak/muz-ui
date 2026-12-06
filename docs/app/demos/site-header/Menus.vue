<script setup lang="ts">
import { gridItems } from './items'

// Products as a grid of tiles, Solutions in columns, and Resources from a slot.
const items = gridItems.filter(item => item.label !== 'Enterprise')
const posts = [
  { title: 'Moving a queue without downtime', date: 'Dec 2, 2026', href: '#post-1' },
  { title: 'What we learned from a year of edge functions', date: 'Nov 18, 2026', href: '#post-2' },
  { title: 'Search, now with vectors', date: 'Nov 4, 2026', href: '#post-3' },
]
</script>

<template>
  <div class="isolate h-[36rem] w-full overflow-hidden rounded-xl border border-outline-variant bg-background">
    <MSiteHeader :items="items" look="cards" brand="Acme" logo="deployed_code" collapse="sm" :sticky="false">
      <template #panel-resources="{ close }">
        <div class="flex w-[34rem] gap-2 p-2">
          <div class="flex w-40 shrink-0 flex-col gap-0.5 p-1">
            <a v-for="link in items[2]!.links" :key="link.label" :href="link.href" class="rounded-md px-2.5 py-2 text-xs font-medium hover:bg-row-hover focus-ring" @click="close">
              {{ link.label }}
            </a>
          </div>
          <div class="flex grow flex-col gap-1 rounded-lg bg-surface-container p-3">
            <span class="px-1 pb-1 text-[0.6875rem] font-medium text-muted">From the blog</span>
            <a v-for="post in posts" :key="post.href" :href="post.href" class="flex flex-col gap-0.5 rounded-md px-1 py-1.5 hover:bg-row-hover focus-ring" @click="close">
              <span class="text-xs font-medium">{{ post.title }}</span>
              <span class="text-[0.6875rem] text-on-surface-variant">{{ post.date }}</span>
            </a>
          </div>
        </div>
      </template>
      <template #actions>
        <MButton size="sm" href="#start">
          Get started
        </MButton>
      </template>
    </MSiteHeader>
  </div>
</template>
