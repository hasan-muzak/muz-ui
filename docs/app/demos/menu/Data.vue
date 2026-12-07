<script setup lang="ts">
import type { ListEntry } from '@badelellc/ui'
import { ref } from 'vue'

const chosen = ref('Nothing yet')
const items: ListEntry[] = [
  { title: 'Duplicate', icon: 'content_copy' },
  {
    title: 'Move to',
    icon: 'drive_file_move',
    items: [
      { title: 'Archive' },
      { title: 'Drafts' },
    ],
  },
  { type: 'divider' },
  { title: 'Delete', icon: 'delete', color: 'error' },
]
</script>

<template>
  <MMenu :items="items" @select="item => chosen = item.title ?? ''">
    <template #trigger>
      <MButton variant="outlined" trailing-icon="arrow_drop_down">
        Actions
      </MButton>
    </template>
  </MMenu>
  <span class="text-xs">{{ chosen }}</span>
</template>
