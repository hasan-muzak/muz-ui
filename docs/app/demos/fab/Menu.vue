<script setup lang="ts">
import type { FabMenuItem } from '@badelellc/ui'
import { ref } from 'vue'

const items: FabMenuItem[] = [
  { label: 'Invoice', icon: 'receipt_long' },
  { label: 'Customer', icon: 'person_add' },
  { label: 'Product', icon: 'inventory_2' },
  { label: 'Import a file', icon: 'upload_file' },
]
const last = ref('Nothing yet')
</script>

<template>
  <div class="relative h-80 w-full overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest p-4 text-sm text-on-surface-variant">
    Chosen: {{ last }}
    <MFabMenu
      :items="items"
      label="New"
      aria-label="New"
      position="bottom-end"
      absolute
      @select="item => last = item.label"
    />
  </div>
</template>
