<script setup lang="ts">
import type { BarListItem } from '@badelellc/ui'

const paths: BarListItem[] = [
  { label: '/', value: 9_120 },
  { label: '/pricing', value: 4_406 },
  { label: '/docs/getting-started', value: 2_871 },
  { label: '/blog/a-very-long-title-that-does-not-fit-in-the-card', value: 1_045 },
  { label: '/about', value: 380 },
]
const filter = ref<string>()
</script>

<template>
  <MCard title="Top paths" title-variant="label" class="w-full max-w-sm">
    <template #actions>
      <MTag v-if="filter" removable @remove="filter = undefined">
        {{ filter }}
      </MTag>
    </template>
    <MBarList :items="paths" color="tertiary" @select="item => filter = item.label" />
  </MCard>
</template>
