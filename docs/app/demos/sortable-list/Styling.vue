<script setup lang="ts">
import { ref } from 'vue'

const tracks = ref([
  { id: 1, title: 'Intro', length: '0:42' },
  {
    id: 2,
    title: 'Morning',
    length: '3:15',
    ui: { item: 'bg-primary-container text-on-primary-container' },
  },
  { id: 3, title: 'Long road', length: '5:01' },
  { id: 4, title: 'Outro', length: '1:20' },
])
</script>

<template>
  <!-- An item's own `ui` comes after the list's. -->
  <MSortableList
    v-model="tracks"
    handle
    handle-icon="drag_handle"
    label="Playlist"
    class="max-w-sm"
    :ui="{
      items: 'gap-0 divide-y divide-outline-variant rounded-md border border-outline-variant',
      item: 'rounded-none bg-transparent',
      handleIcon: 'text-primary',
      indicator: 'border-tertiary bg-tertiary/10',
      overlay: 'rounded-md ring-2 ring-primary',
    }"
  >
    <template #item="{ item }">
      <span class="flex justify-between gap-3">
        <span>{{ item.title }}</span>
        <span class="text-on-surface-variant tabular-nums">{{ item.length }}</span>
      </span>
    </template>
  </MSortableList>
</template>
