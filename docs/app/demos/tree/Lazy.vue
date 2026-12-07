<script setup lang="ts">
import type { TreeEntry } from './files'

let calls = 0

/** Made up: a bucket that answers after a while, and fails every third time. */
async function load(item: TreeEntry): Promise<TreeEntry[]> {
  await new Promise(resolve => setTimeout(resolve, 800))
  if (++calls % 3 === 0)
    throw new Error('Timed out')
  return Array.from({ length: 3 }, (_, index) => index === 0
    ? {
        value: `${item.value}/${index}`,
        label: `folder-${index + 1}`,
        icon: 'folder',
        hasChildren: true,
      }
    : { value: `${item.value}/${index}`, label: `object-${index}.json`, icon: 'data_object' })
}

const items: TreeEntry[] = [
  {
    value: 'assets',
    label: 'assets',
    icon: 'cloud',
    hasChildren: true,
  },
  {
    value: 'backups',
    label: 'backups',
    icon: 'cloud',
    hasChildren: true,
  },
]
</script>

<template>
  <MTree :items="items" :load="load" aria-label="Buckets" class="max-w-sm" />
</template>
