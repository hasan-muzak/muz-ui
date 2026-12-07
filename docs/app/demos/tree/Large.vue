<script setup lang="ts">
import type { TreeEntry } from './files'

/** 100 folders of 100 files: 10,100 rows when all are open. */
const items: TreeEntry[] = Array.from({ length: 100 }, (_, folder) => ({
  value: `folder-${folder}`,
  label: `Folder ${folder + 1}`,
  icon: 'folder',
  children: Array.from({ length: 100 }, (_, file) => ({
    value: `folder-${folder}/${file}`,
    label: `File ${folder + 1}.${file + 1}`,
    icon: 'description',
  })),
}))
const expanded = items.map(item => item.value)
</script>

<template>
  <MTree virtual size="sm" :items="items" :expanded="expanded" aria-label="Large tree" class="h-80 max-w-sm rounded-md border border-outline-variant" />
</template>
